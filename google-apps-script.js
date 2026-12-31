
/**
 * Daily Hub — Google Apps Script backend
 *
 * Каждый пользователь разворачивает собственную копию скрипта.
 * SECRET_TOKEN хранится в Project Settings → Script properties.
 *
 * Требуемый Advanced Google Service:
 * Services → + → Google Tasks API (Tasks), version v1
 */

/**
 * Обрабатывает запросы от плагина Daily Hub.
 * Каждый запрос должен содержать token и action.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ error: "Empty request" });
    }

    let data;

    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseError) {
      return jsonResponse({ error: "Invalid JSON" });
    }

    const savedToken = PropertiesService
      .getScriptProperties()
      .getProperty("SECRET_TOKEN");

    if (!savedToken) {
      return jsonResponse({
        error: "SECRET_TOKEN is missing from Script Properties"
      });
    }

    if (!data || data.token !== savedToken) {
      return jsonResponse({ error: "Access denied" });
    }

    switch (data.action) {
      case "getCalendars":
        return jsonResponse({ calendars: getCalendarList() });

      case "getMonthData":
        return jsonResponse(
          getMonthData(
            data.year,
            data.month,
            data.monthCalendarIds,
            data.scheduleCalendarIds
          )
        );

      case "saveEvent":
        return jsonResponse(saveEvent(data.event));

      case "deleteEvent":
        return jsonResponse(
          deleteEvent(data.eventId, data.calendarId, data.calendarName)
        );

      case "toggleTask":
        return jsonResponse(
          toggleTask(
            data.taskListId,
            data.taskId,
            data.completed
          )
        );

      case "createTask":
        return jsonResponse(
          createTask(data.title, data.dueDate)
        );

      default:
        return jsonResponse({
          error: "Unknown action"
        });
    }

  } catch (error) {
    console.error(error && error.stack ? error.stack : error);

    return jsonResponse({
      error: error && error.message
        ? error.message
        : "Internal script error"
    });
  }
}


/**
 * Возвращает список доступных календарей с устойчивыми ID.
 */
function getCalendarList() {
  return CalendarApp.getAllCalendars().map(function (cal) {
    return {
      id: cal.getId(),
      name: cal.getName(),
      color: cal.getColor()
    };
  });
}


/**
 * Получает события календарей, выбранных отдельно для месяца и расписания.
 */
function getMonthData(year, month, monthCalendarIds, scheduleCalendarIds) {
  year = Number(year);
  month = Number(month);

  if (!Number.isInteger(year) || year < 1900 || year > 9999) {
    throw new Error("Invalid year");
  }

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("Invalid month");
  }

  const startDate = new Date(year, month - 1, 1, 0, 0, 0, 0);
  const endDate = new Date(year, month, 1, 0, 0, 0, 0);
  const calendars = CalendarApp.getAllCalendars();
  const calendarList = calendars.map(function (cal) {
    return {
      id: cal.getId(),
      name: cal.getName(),
      color: cal.getColor()
    };
  });

  // Null means the client has not configured its selections yet (legacy compatibility).
  // Empty arrays mean that the user intentionally selected no calendars.
  let selectedIds = null;
  if (Array.isArray(monthCalendarIds) && Array.isArray(scheduleCalendarIds)) {
    selectedIds = new Set(monthCalendarIds.concat(scheduleCalendarIds).map(String));
  }

  const allEvents = [];
  calendars.forEach(function (cal) {
    const calendarId = cal.getId();
    if (selectedIds && !selectedIds.has(calendarId)) return;

    const name = cal.getName();
    const color = cal.getColor();
    cal.getEvents(startDate, endDate).forEach(function (ev) {
      allEvents.push({
        id: ev.getId(),
        calendarId: calendarId,
        calendarName: name,
        color: color,
        title: ev.getTitle(),
        description: ev.getDescription() || "",
        start: ev.getStartTime().toISOString(),
        end: ev.getEndTime().toISOString(),
        isAllDay: ev.isAllDayEvent()
      });
    });
  });

  const tasks = [];
  getAllTaskLists().forEach(function (list) {
    getAllTasks(list.id).forEach(function (task) {
      tasks.push({
        id: task.id,
        taskListId: list.id,
        listTitle: list.title,
        title: task.title || "",
        notes: task.notes || "",
        due: task.due || null,
        completed: task.status === "completed"
      });
    });
  });

  return {
    calendars: calendarList,
    events: allEvents,
    tasks: tasks
  };
}

/**
 * Получает все списки Google Tasks с учётом пагинации.
 */
function getAllTaskLists() {
  const result = [];
  let pageToken;

  do {
    const options = {
      maxResults: 100
    };

    if (pageToken) {
      options.pageToken = pageToken;
    }

    const response = Tasks.Tasklists.list(options);
    const items = response.items || [];

    items.forEach(function (item) {
      result.push(item);
    });

    pageToken = response.nextPageToken;

  } while (pageToken);

  return result;
}


/**
 * Получает все задачи конкретного списка.
 */
function getAllTasks(taskListId) {
  const result = [];
  let pageToken;

  do {
    const options = {
      maxResults: 100,
      showCompleted: true,
      showHidden: false
    };

    if (pageToken) {
      options.pageToken = pageToken;
    }

    const response = Tasks.Tasks.list(taskListId, options);
    const items = response.items || [];

    items.forEach(function (item) {
      result.push(item);
    });

    pageToken = response.nextPageToken;

  } while (pageToken);

  return result;
}


/**
 * Создаёт новое событие или обновляет существующее.
 */
function saveEvent(evData) {
  if (!evData || typeof evData !== "object") {
    throw new Error("Missing event data");
  }

  const calendarId = String(evData.calendarId || "").trim();
  const calendarName = String(evData.calendarName || "").trim();

  const title = String(
    evData.title || ""
  ).trim();

  if (!calendarId && !calendarName) {
    throw new Error("Calendar is required");
  }

  if (!title) {
    throw new Error("Event title is required");
  }

  let calendar = calendarId ? CalendarApp.getCalendarById(calendarId) : null;
  if (!calendar && calendarName) {
    const matches = CalendarApp.getCalendarsByName(calendarName);
    if (matches.length > 1) {
      throw new Error("Multiple calendars have this name. Refresh the calendar list in Daily Hub.");
    }
    calendar = matches[0] || null;
  }
  if (!calendar) throw new Error("Calendar not found. Refresh the calendar list in Daily Hub.");

  const start = new Date(evData.start);
  const end = new Date(evData.end);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error("Invalid event date or time");
  }

  if (end.getTime() <= start.getTime()) {
    throw new Error(
      "Event end must be after start"
    );
  }

  const description = String(evData.description || "");

  if (evData.id) {
    const existing = calendar.getEventById(
      String(evData.id)
    );

    if (!existing) {
      throw new Error(
        "Event to update not found in calendar"
      );
    }

    existing.setTitle(title);
    existing.setDescription(description);
    existing.setTime(start, end);

    return {
      status: "updated"
    };
  }

  calendar.createEvent(title, start, end, {
    description: description
  });

  return {
    status: "created"
  };
}


/**
 * Удаляет событие из указанного календаря.
 */
function deleteEvent(eventId, calendarId, calendarName) {
  if (!eventId) throw new Error("Event ID is required");

  let calendar = calendarId ? CalendarApp.getCalendarById(String(calendarId)) : null;
  if (!calendar && calendarName) {
    const matches = CalendarApp.getCalendarsByName(String(calendarName));
    if (matches.length > 1) {
      throw new Error("Multiple calendars have this name. Refresh the calendar list in Daily Hub.");
    }
    calendar = matches[0] || null;
  }
  if (!calendar) throw new Error("Calendar not found. Refresh the calendar list in Daily Hub.");

  const event = calendar.getEventById(String(eventId));
  if (!event) throw new Error("Event not found");

  event.deleteEvent();
  return { status: "deleted" };
}

/**
 * Отмечает задачу выполненной или возвращает её в работу.
 */
function toggleTask(taskListId, taskId, completed) {
  if (!taskListId || !taskId) {
    throw new Error("Task list or task ID is missing");
  }

  const task = Tasks.Tasks.get(
    String(taskListId),
    String(taskId)
  );

  task.status = completed
    ? "completed"
    : "needsAction";

  if (!completed) {
    delete task.completed;
  }

  Tasks.Tasks.update(
    task,
    String(taskListId),
    String(taskId)
  );

  return {
    status: "ok"
  };
}


/**
 * Создаёт задачу в первом доступном списке Google Tasks.
 */
function createTask(title, dueDate) {
  title = String(title || "").trim();

  if (!title) {
    throw new Error("Task title is required");
  }

  const taskLists = getAllTaskLists();

  if (!taskLists.length) {
    throw new Error(
      "No Google Tasks lists available"
    );
  }

  const newTask = {
    title: title
  };

  if (dueDate) {
    const due = new Date(dueDate);

    if (isNaN(due.getTime())) {
      throw new Error(
        "Invalid task due date"
      );
    }

    newTask.due = due.toISOString();
  }

  Tasks.Tasks.insert(
    newTask,
    taskLists[0].id
  );

  return {
    status: "created"
  };
}


/**
 * Формирует JSON-ответ для плагина.
 */
function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
