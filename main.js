const {
  Plugin,
  PluginSettingTab,
  Setting,
  Modal,
  Notice,
  TFile,
  TFolder,
  AbstractInputSuggest,
  MarkdownRenderChild,
  normalizePath,
  requestUrl,
  SecretComponent,
  moment,
} = require("obsidian");

let language = "system";
function locale() { return (language === "system" ? moment.locale() : language).startsWith("ru") ? "ru" : "en"; }
const EN = {
"Пустой запрос": "Empty request",
"Некорректный JSON": "Invalid JSON",
"Не настроен SECRET_TOKEN в Script Properties": "SECRET_TOKEN is missing from Script Properties",
"Неизвестное действие": "Unknown action",
"Внутренняя ошибка скрипта": "Internal script error",
"Некорректный год": "Invalid year",
"Некорректный месяц": "Invalid month",
"Не переданы данные события": "Missing event data",
"Не указан календарь": "Calendar is required",
"У события должно быть название": "Event title is required",
"Найдено несколько календарей с таким названием. Обновите список календарей в Daily Hub.": "Multiple calendars have this name. Refresh the calendar list in Daily Hub.",
"Календарь не найден. Обновите список календарей в Daily Hub.": "Calendar not found. Refresh the calendar list in Daily Hub.",
"Некорректная дата или время события": "Invalid event date or time",
"Окончание события должно быть позже начала": "Event end must be after start",
"Событие для обновления не найдено в календаре": "Event to update not found in calendar",
"Не указан ID события": "Event ID is required",
"Событие не найдено": "Event not found",
"Не передан ID списка или задачи": "Task list or task ID is missing",
"У задачи должно быть название": "Task title is required",
"В Google Tasks нет ни одного списка задач": "No Google Tasks lists available",
"Некорректная дата выполнения задачи": "Invalid task due date",
  "Новая задача": "New task",
  "Редактировать задачу": "Edit task",
  "Название задачи": "Task title",
  "Например: Подготовить [[Презентация]]...": "Example: Prepare [[Presentation]]...",
  "Описание": "Description",
  "Заметки, [[ссылки]], [текст](https://...), детали...": "Notes, [[links]], [text](https://...), details...",
  "Приоритет": "Priority",
  "Важно": "Important",
  "Неважно": "Not important",
  "Срочно": "Urgent",
  "Несрочно": "Not urgent",
  "Статус": "Status",
  "Дедлайн": "Due date",
  "Сбросить дату": "Clear date",
  "Удалить": "Delete",
  "Отмена": "Cancel",
  "Сохранить": "Save",
  "Введите название задачи": "Enter a task title",
  "Новое событие": "New event",
  "Редактировать событие": "Edit event",
  "Название события": "Event title",
  "Например: Встреча с командой...": "Example: Team meeting...",
  "Календарь": "Calendar",
  "Дата": "Date",
  "Начало": "Start",
  "Окончание": "End",
  "Детали встречи, ссылка на созвон...": "Meeting details, call link...",
  "Введите название события": "Enter an event title",
  "Исходный текст": "Source text",
  "Задачи": "Tasks",
  "Итоги дня": "Daily reflection",
  "Нет событий": "No events",
  "Весь день": "All day",
  "Подключите Google Календарь и Google Tasks": "Connect Google Calendar and Google Tasks",
  "Укажите URL веб-приложения Google Apps Script и секретный токен в настройках плагина.": "Enter the Google Apps Script web app URL and secret token in plugin settings.",
  "Открыть настройки плагина": "Open plugin settings",
  "Событий на весь день нет": "No all-day events",
  "Загрузка задач...": "Loading tasks...",
  "На этот день задач нет": "No tasks for this day",
  "Новая задача на этот день...": "New task for this day...",
  "Добавляю задачу в Google...": "Adding Google task...",
  "Расписание": "Schedule",
  "Обновить из Google": "Refresh from Google",
  "+ Событие": "+ Event",
  "Сохраняю в Google Календарь...": "Saving to Google Calendar...",
  "Загружаю расписание...": "Loading schedule...",
  "Событий по времени нет": "No timed events",
  "Свернуть описание": "Collapse description",
  "Показать описание": "Show description",
  "Обновляю событие...": "Updating event...",
  "Удаляю событие...": "Deleting event...",
  "Здесь пока нет задач": "No tasks yet",
  "+ Добавить задачу": "+ Add task",
  "Перетащить задачу": "Drag task",
  "Задача удалена": "Task deleted",
  "✎ Изменить": "✎ Edit",
  "Нажмите, чтобы записать мысли...": "Click to write your thoughts...",
  "✓ Готово": "✓ Done",
  "Напишите заметку... Поддерживаются ссылки [[Заметка]] и [текст](https://...)": "Write a note... Supports [[Note]] and [text](https://...) links",
  "Сохранено": "Saved",
  "Общие настройки": "General",
  "Интеграции": "Integrations",
  "Внешний вид": "Appearance",
  "Папка ежедневных заметок": "Daily notes folder",
  "Начните вводить название папки, чтобы найти её в хранилище, или укажите путь вручную.": "Search for a folder in your vault or enter its path.",
  "Шаблон ежедневной заметки": "Daily note template",
  "Выберите Markdown-файл шаблона в хранилище или укажите путь вручную.": "Select a Markdown template in your vault or enter its path.",
  "URL веб-приложения Google Apps Script": "Google Apps Script web app URL",
  "Разрешён только HTTPS URL вида script.google.com/macros/s/.../exec.": "Only HTTPS URLs of the form script.google.com/macros/s/.../exec are allowed.",
  "Секретный токен (SECRET_TOKEN)": "Secret token (SECRET_TOKEN)",
  "Токен хранится в Obsidian SecretStorage; настройте его отдельно на каждом устройстве.": "The token is stored in Obsidian SecretStorage. Configure it on each device.",
  "Календари Google": "Google calendars",
  "Обновите список после добавления или удаления календарей в Google Calendar.": "Refresh the list after adding or removing Google calendars.",
  "Обновить список календарей": "Refresh calendar list",
  "Список календарей пока не загружен. Укажите URL и токен, затем нажмите «Обновить список календарей».": "Enter the URL and token, then refresh the calendar list.",
  "Месячное представление": "Month",
  "Выберите календари, события которых будут отмечаться в сетке месяца.": "Choose calendars to display in the month grid.",
  "Выберите календари, события которых будут отображаться в подробном расписании дня.": "Choose calendars to display in the daily schedule.",
  "Новые задачи создаются в первом списке, который возвращает Google Tasks API. Выбрать другой список в текущей версии нельзя.": "New tasks are created in the first list returned by Google Tasks API. Selecting another list is not supported yet.",
  "Сначала загрузите список календарей во вкладке «Интеграции».": "Refresh the calendar list under Integrations first.",
  "Цвет применяется к точкам месяца, карточкам событий и меткам календаря. По умолчанию используется цвет Google Calendar.": "Colors apply to month markers, event cards and calendar badges. Google Calendar colors are used by default.",
  "Сбросить": "Reset",
  "Открыть сегодняшнюю заметку (Daily Notes)": "Open today's daily note",
  "Не удалось перенести старый токен в хранилище ключей Obsidian. Введите его заново в настройках.": "Could not migrate the old token to SecretStorage. Enter it again in settings.",
  "В этой версии Obsidian недоступно хранилище ключей. Обновите Obsidian до 1.11.4 или новее и введите токен заново.": "SecretStorage is unavailable. Update Obsidian to 1.11.4 or later and enter the token again.",
  "Не заданы настройки Google Apps Script": "Google Apps Script is not configured",
  "Небезопасный URL. Используйте HTTPS URL Google Apps Script вида script.google.com/macros/s/.../exec.": "Unsafe URL. Use an HTTPS Google Apps Script web app URL.",
  "Секретный токен имеет недопустимую длину.": "Invalid secret token length.",
  "Google Apps Script вернул некорректный JSON.": "Google Apps Script returned invalid JSON.",
  "Ответ Google Apps Script имеет неожиданный формат.": "Unexpected Google Apps Script response format.",
  "По пути ежедневной заметки находится не файл.": "The daily note path is not a file.",
  "Сначала выберите шаблон ежедневной заметки в настройках Daily Hub.": "Select a daily note template in Daily Hub settings first.",
  "Без названия": "Untitled",
  "Просрочено": "Overdue",
  "to do": "To do",
  "in progress": "In progress",
  "in review": "In review",
  "done": "Done"
};
function t(text) { return locale() === "ru" ? text : (EN[text] || text); }
const RU_STATUS = {"to do":"К выполнению", "in progress":"В работе", "in review":"На проверке", done:"Готово"};
function statusLabel(status) { return locale() === "ru" ? RU_STATUS[status] : t(status); }
function priorityLabel(info) { return info[locale()]; }

const DEFAULT_SETTINGS = {
  language: "system",
  googleScriptUrl: "",
  googleScriptToken: "",
  calendarCache: {},
  dailyNotesFolder: "Daily Notes",
  dailyNoteTemplate: "",
  availableCalendars: [],
  monthCalendarIds: null,
  scheduleCalendarIds: null,
  calendarColors: {},
  accentColor: "#9caf88",
  overdueColor: "#d47a73",
};


const WEEKDAYS_SHORT_RU = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const BASE_DAILY_FOLDER = "Daily Notes";

function getDailyFolderPath(value) {
  const cleaned = String(value || "")
    .trim()
    .replace(/^\/+|\/+$/g, "");

  return normalizePath(cleaned || BASE_DAILY_FOLDER);
}

const PRIORITIES = [
  {
    id: "q1",
    rank: 1,
    label: "Важно и срочно",
    en: "Urgent & Important",
    ru: "Срочно и Важно",
    aliases: ["Важно и срочно", "Urgent & Important", "Срочно и Важно"],
    icon: "✦",
    badgeClass: "dnw-prio-q1",
    important: true,
    urgent: true,
  },
  {
    id: "q2",
    rank: 2,
    label: "Важно и несрочно",
    en: "Not Urgent & Important",
    ru: "Не срочно и Важно",
    aliases: ["Важно и несрочно", "Not Urgent & Important", "Не срочно и Важно", "Важно"],
    icon: "◇",
    badgeClass: "dnw-prio-q2",
    important: true,
    urgent: false,
  },
  {
    id: "q3",
    rank: 3,
    label: "Неважно и срочно",
    en: "Urgent & Not Important",
    ru: "Срочно и Не важно",
    aliases: ["Неважно и срочно", "Urgent & Not Important", "Срочно и Не важно", "Срочно"],
    icon: "◔",
    badgeClass: "dnw-prio-q3",
    important: false,
    urgent: true,
  },
  {
    id: "q4",
    rank: 4,
    label: "Неважно и несрочно",
    en: "Not Urgent & Not Important",
    ru: "Не срочно и Не важно",
    aliases: ["Неважно и несрочно", "Not Urgent & Not Important", "Не срочно и Не важно"],
    icon: "○",
    badgeClass: "dnw-prio-q4",
    important: false,
    urgent: false,
  },
];

const STATUSES = ["to do", "in progress", "in review", "done"];

function isDailyNoteFile(file, baseFolder = BASE_DAILY_FOLDER) {
  if (!file || !(file instanceof TFile)) return false;

  const folder = getDailyFolderPath(baseFolder);

  return (
    file.path.startsWith(`${folder}/`) &&
    /^\d{4}-\d{2}-\d{2}\.md$/.test(file.name)
  );
}

function getSeasonEmoji(dateStr) {
  const match = (dateStr || "").match(/^\d{4}-(\d{2})-\d{2}$/);
  const month = match ? parseInt(match[1], 10) : new Date().getMonth() + 1;
  if (month === 12 || month === 1 || month === 2) return "❄️";
  if (month >= 3 && month <= 5) return "🌱";
  if (month >= 6 && month <= 8) return "☀️";
  return "🍁";
}

function getTodayInfo(baseFolder = "Daily Notes") {
  const now = new Date();
  const yyyy = String(now.getFullYear());
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const dateStr = `${yyyy}-${mm}-${dd}`;

  const folderPath = getDailyFolderPath(baseFolder);
  const filePath = normalizePath(`${folderPath}/${dateStr}.md`);

  return { dateStr, folderPath, filePath };
}

function toLocalDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toLocalTimeStr(dateObj) {
  const h = String(dateObj.getHours()).padStart(2, "0");
  const min = String(dateObj.getMinutes()).padStart(2, "0");
  return `${h}:${min}`;
}

function formatTooltipDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`);
  return Number.isNaN(date.getTime()) ? dateStr : new Intl.DateTimeFormat(locale(), {day: "numeric", month: "long"}).format(date);
}

function isCalendarSelected(calendarId, selectedIds) {
  return !Array.isArray(selectedIds) || selectedIds.includes(calendarId);
}

function isTaskOverdue(task, todayDateStr) {
  if (!task.deadline || task.deadline.trim() === "") return false;
  if (task.status === "done") return false;
  return task.deadline.trim() < todayDateStr;
}

function getPriorityInfo(priorityLabel) {
  const clean = (priorityLabel || "").trim();
  return PRIORITIES.find((p) => p.aliases.includes(clean)) || PRIORITIES[0];
}

function getPriorityLabelFromFlags(isImportant, isUrgent) {
  if (isImportant && isUrgent) return "Важно и срочно";
  if (isImportant && !isUrgent) return "Важно и несрочно";
  if (!isImportant && isUrgent) return "Неважно и срочно";
  return "Неважно и несрочно";
}

function sortTasksForDisplay(tasks) {
  const withDeadline = [];
  const withoutDeadline = [];

  for (const t of tasks) {
    if (t.deadline && t.deadline.trim() !== "") {
      withDeadline.push(t);
    } else {
      withoutDeadline.push(t);
    }
  }

  withDeadline.sort((a, b) => {
    const dateCmp = a.deadline.localeCompare(b.deadline);
    if (dateCmp !== 0) return dateCmp;
    return getPriorityInfo(a.priority).rank - getPriorityInfo(b.priority).rank;
  });

  return [...withDeadline, ...withoutDeadline];
}

function splitTaskSegmentsRespectingLinks(str) {
  const segments = [];
  let current = "";
  let inWikiLink = false;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === "[" && str[i + 1] === "[") {
      inWikiLink = true;
      current += "[[";
      i++;
      continue;
    }
    if (str[i] === "]" && str[i + 1] === "]") {
      inWikiLink = false;
      current += "]]";
      i++;
      continue;
    }
    if (str[i] === "|" && !inWikiLink) {
      segments.push(current.trim());
      current = "";
      continue;
    }
    current += str[i];
  }
  segments.push(current.trim());
  return segments;
}

function renderTextWithRichLinks(container, text, app, sourcePath) {
  if (!text) return;
  const tokenRegex =
    /\[\[([^\]]+)\]\]|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<>"')]+)/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      container.appendText(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      const inner = match[1];
      const pipeIdx = inner.indexOf("|");
      const linkTarget =
        pipeIdx !== -1 ? inner.slice(0, pipeIdx).trim() : inner.trim();
      const displayText =
        pipeIdx !== -1 ? inner.slice(pipeIdx + 1).trim() : linkTarget;

      const linkEl = container.createEl("a", {
        text: displayText,
        cls: "internal-link dnw-wiki-link",
        href: linkTarget,
      });
      linkEl.setAttr("data-href", linkTarget);
      linkEl.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        app.workspace.openLinkText(linkTarget, sourcePath, false);
      });
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const url = match[3];
      const extEl = container.createEl("a", {
        text: label,
        cls: "external-link dnw-ext-link",
        href: url,
      });
      extEl.setAttr("target", "_blank");
      extEl.setAttr("rel", "noopener noreferrer");
      extEl.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    } else if (match[4] !== undefined) {
      let rawUrl = match[4];
      let trailing = "";
      while (/[.,!?;:]$/.test(rawUrl)) {
        trailing = rawUrl.slice(-1) + trailing;
        rawUrl = rawUrl.slice(0, -1);
      }
      const extEl = container.createEl("a", {
        text: rawUrl,
        cls: "external-link dnw-ext-link",
        href: rawUrl,
      });
      extEl.setAttr("target", "_blank");
      extEl.setAttr("rel", "noopener noreferrer");
      extEl.addEventListener("click", (e) => {
        e.stopPropagation();
      });
      if (trailing) {
        container.appendText(trailing);
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    container.appendText(text.slice(lastIndex));
  }
}

function parseNoteContent(content) {
  const lines = content.split("\n");
  let frontmatterEndIndex = -1;

  if (lines[0] && lines[0].trim() === "---") {
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "---") {
        frontmatterEndIndex = i;
        break;
      }
    }
  }

  const bodyLines =
    frontmatterEndIndex >= 0 ? lines.slice(frontmatterEndIndex + 1) : lines;
  const sections = [];
  let currentSection = { title: "", lines: [] };

  for (const line of bodyLines) {
    if (line.startsWith("## ")) {
      if (currentSection.title || currentSection.lines.length > 0) {
        sections.push(currentSection);
      }
      currentSection = { title: line.replace("## ", "").trim(), lines: [] };
    } else {
      currentSection.lines.push(line);
    }
  }
  if (currentSection.title || currentSection.lines.length > 0) {
    sections.push(currentSection);
  }

  const taskSectionNames = [
    "задачи дня",
    "tasks",
    "daily tasks",
    "today's tasks",
    "tasks for today",
  ];

  let tasksSection = sections.find((s) =>
    taskSectionNames.some((name) =>
      s.title
        .toLowerCase()
        .replace(/^📋\s*/, "")
        .trim()
        .includes(name),
    ),
  );
  if (!tasksSection) {
    tasksSection = { title: locale() === "ru" ? "📋 Задачи дня" : "📋 Daily tasks", lines: [] };
    sections.unshift(tasksSection);
  }

  const tasks = [];
  let currentTask = null;

  for (const line of tasksSection.lines) {
    const taskMatch = line.match(/^\s*- \[( |x|\/|>)\] (.+)$/);
    if (taskMatch) {
      if (currentTask) tasks.push(currentTask);
      const checkChar = taskMatch[1];
      let rawRest = taskMatch[2];
      let inlineDesc = "";

      const inlineQuoteIdx = rawRest.indexOf(" > ");
      if (inlineQuoteIdx !== -1) {
        inlineDesc = rawRest.slice(inlineQuoteIdx + 3).trim();
        rawRest = rawRest.slice(0, inlineQuoteIdx).trim();
      }

      const parts = splitTaskSegmentsRespectingLinks(rawRest);
      const title = parts[0] || t("Без названия");
      const prioInfo = getPriorityInfo(parts[1]);
      const priority = prioInfo.label;

      let rawStatus = parts[2] || "";
      if (rawStatus.includes(">")) {
        const subIdx = rawStatus.indexOf(">");
        const extraDesc = rawStatus.slice(subIdx + 1).trim();
        inlineDesc = inlineDesc ? `${inlineDesc}\n${extraDesc}` : extraDesc;
        rawStatus = rawStatus.slice(0, subIdx).trim();
      }

      let status = STATUSES.includes(rawStatus)
        ? rawStatus
        : checkChar === "x"
          ? "done"
          : "to do";
      if (checkChar === "x" && status !== "done") status = "done";

      let deadline = "";
      if (parts[3]) {
        const dateMatch = parts[3].match(/(\d{4}-\d{2}-\d{2})/);
        if (dateMatch) deadline = dateMatch[1];
      }

      currentTask = {
        index: tasks.length,
        checkChar: status === "done" ? "x" : status === "to do" ? " " : "/",
        title,
        priority,
        status,
        deadline,
        description: inlineDesc,
      };
    } else if (currentTask && line.trim().startsWith(">")) {
      const descLine = line.replace(/^\s*>\s?/, "");
      currentTask.description = currentTask.description
        ? currentTask.description + "\n" + descLine
        : descLine;
    }
  }
  if (currentTask) tasks.push(currentTask);

  const reflectionSections = sections.filter(
    (s) => s !== tasksSection && s.title !== "",
  );

  return {
    frontmatterLines:
      frontmatterEndIndex >= 0 ? lines.slice(0, frontmatterEndIndex + 1) : [],
    tasks,
    tasksSectionTitle: tasksSection.title,
    reflectionSections,
  };
}

function serializeNoteContent(parsed) {
  const taskLines = [];
  for (const t of parsed.tasks) {
    const check = t.status === "done" ? "x" : t.status === "to do" ? " " : "/";
    const info = getPriorityInfo(t.priority);
    const prioLabel = /задачи дня/i.test(parsed.tasksSectionTitle) ? info.ru : info.en;
    const deadlinePart =
      t.deadline && t.deadline.trim() !== ""
        ? ` | 📅 ${t.deadline.trim()}`
        : "";
    taskLines.push(
      `- [${check}] ${t.title} | ${prioLabel} | ${t.status}${deadlinePart}`,
    );

    if (t.description && t.description.trim() !== "") {
      const descLines = t.description.split("\n");
      for (const dl of descLines) {
        taskLines.push(`  > ${dl}`);
      }
    }
  }

  const outLines = [];
  if (parsed.frontmatterLines.length > 0) {
    outLines.push(...parsed.frontmatterLines);
  }
  outLines.push(`## ${parsed.tasksSectionTitle || "📋 Задачи дня"}`);
  outLines.push("");
  if (taskLines.length > 0) {
    outLines.push(...taskLines);
  }
  outLines.push("");

  for (const sec of parsed.reflectionSections) {
    outLines.push(`## ${sec.title}`);
    outLines.push(...sec.lines);
  }

  return outLines.join("\n").replace(/\n{3,}/g, "\n\n");
}

class TaskModal extends Modal {
  constructor(app, task, onSave, onDelete) {
    super(app);
    this.isNew = !task || typeof task.index !== "number";
    this.task = task
      ? { ...task }
      : {
          index: -1,
          checkChar: " ",
          title: "",
          description: "",
          priority: "Важно и срочно",
          status: "to do",
          deadline: "",
        };
    this.onSave = onSave;
    this.onDelete = onDelete;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dnw-modal");

    contentEl.createEl("h2", {
      text: this.isNew ? t("Новая задача") : t("Редактировать задачу"),
    });

    const titleGroup = contentEl.createDiv("dnw-form-group");
    titleGroup.createEl("label", { text: t("Название задачи") });
    const titleInput = titleGroup.createEl("input", {
      type: "text",
      value: this.task.title,
      placeholder: t("Например: Подготовить [[Презентация]]..."),
    });
    titleInput.focus();

    const descGroup = contentEl.createDiv("dnw-form-group");
    descGroup.createEl("label", { text: t("Описание") });
    const descInput = descGroup.createEl("textarea", {
      placeholder: t("Заметки, [[ссылки]], [текст](https://...), детали..."),
    });
    descInput.value = this.task.description || "";
    descInput.rows = 3;

    const initPrio = getPriorityInfo(this.task.priority);
    let isImportant = initPrio.important;
    let isUrgent = initPrio.urgent;

    const matrixGroup = contentEl.createDiv("dnw-form-group");
    matrixGroup.createEl("label", { text: t("Приоритет") });

    const togglesRow = matrixGroup.createDiv("dnw-prio-toggles-row");

    const impSwitch = togglesRow.createDiv("dnw-dual-toggle");
    const impYesBtn = impSwitch.createEl("button", {
      type: "button",
      text: t("Важно"),
      cls: `dnw-dual-btn ${isImportant ? "is-active" : ""}`,
    });
    const impNoBtn = impSwitch.createEl("button", {
      type: "button",
      text: t("Неважно"),
      cls: `dnw-dual-btn ${!isImportant ? "is-active" : ""}`,
    });

    const urgSwitch = togglesRow.createDiv("dnw-dual-toggle");
    const urgYesBtn = urgSwitch.createEl("button", {
      type: "button",
      text: t("Срочно"),
      cls: `dnw-dual-btn ${isUrgent ? "is-active" : ""}`,
    });
    const urgNoBtn = urgSwitch.createEl("button", {
      type: "button",
      text: t("Несрочно"),
      cls: `dnw-dual-btn ${!isUrgent ? "is-active" : ""}`,
    });

    const previewRow = matrixGroup.createDiv("dnw-prio-preview-row");
    const previewBadge = previewRow.createSpan();

    const updatePriorityPreview = () => {
      impYesBtn.toggleClass("is-active", isImportant);
      impNoBtn.toggleClass("is-active", !isImportant);
      urgYesBtn.toggleClass("is-active", isUrgent);
      urgNoBtn.toggleClass("is-active", !isUrgent);

      const label = getPriorityLabelFromFlags(isImportant, isUrgent);
      const info = getPriorityInfo(label);
      previewBadge.className = `dnw-prio-badge ${info.badgeClass}`;
      previewBadge.setText(`${info.icon} ${priorityLabel(info)}`);
    };

    impYesBtn.onclick = () => {
      isImportant = true;
      updatePriorityPreview();
    };
    impNoBtn.onclick = () => {
      isImportant = false;
      updatePriorityPreview();
    };
    urgYesBtn.onclick = () => {
      isUrgent = true;
      updatePriorityPreview();
    };
    urgNoBtn.onclick = () => {
      isUrgent = false;
      updatePriorityPreview();
    };

    updatePriorityPreview();

    const statusGroup = contentEl.createDiv("dnw-form-group");
    statusGroup.createEl("label", { text: t("Статус") });
    const statusSelect = statusGroup.createEl("select");
    STATUSES.forEach((st) => {
      const opt = statusSelect.createEl("option", { value: st, text: statusLabel(st) });
      if (st === this.task.status) opt.selected = true;
    });

    const deadlineGroup = contentEl.createDiv("dnw-form-group");
    deadlineGroup.createEl("label", { text: t("Дедлайн") });
    const deadlineRow = deadlineGroup.createDiv("dnw-deadline-input-row");
    const deadlineInput = deadlineRow.createEl("input", {
      type: "date",
      value: this.task.deadline || "",
    });
    const clearDateBtn = deadlineRow.createEl("button", {
      type: "button",
      text: t("Сбросить дату"),
      cls: "dnw-btn-secondary dnw-clear-date-btn",
    });
    clearDateBtn.onclick = () => {
      deadlineInput.value = "";
    };

    const btnRow = contentEl.createDiv("dnw-modal-buttons");

    if (!this.isNew && this.onDelete) {
      const delBtn = btnRow.createEl("button", {
        type: "button",
        text: t("Удалить"),
        cls: "dnw-btn-danger",
      });
      delBtn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await this.onDelete(this.task.index);
        this.close();
      };
    } else {
      btnRow.createDiv();
    }

    const rightBtns = btnRow.createDiv("dnw-modal-right-btns");
    const cancelBtn = rightBtns.createEl("button", {
      type: "button",
      text: t("Отмена"),
      cls: "dnw-btn-secondary",
    });
    cancelBtn.onclick = () => this.close();

    const saveBtn = rightBtns.createEl("button", {
      type: "button",
      text: t("Сохранить"),
      cls: "dnw-btn-primary",
    });
    saveBtn.onclick = async () => {
      const cleanTitle = titleInput.value.trim();
      if (!cleanTitle) {
        new Notice(t("Введите название задачи"));
        return;
      }
      this.task.title = cleanTitle;
      this.task.description = descInput.value.trim();
      this.task.priority = getPriorityLabelFromFlags(isImportant, isUrgent);
      this.task.status = statusSelect.value;
      this.task.deadline = deadlineInput.value
        ? deadlineInput.value.trim()
        : "";
      this.task.checkChar =
        this.task.status === "done"
          ? "x"
          : this.task.status === "to do"
            ? " "
            : "/";
      await this.onSave(this.task);
      this.close();
    };
  }

  onClose() {
    this.contentEl.empty();
  }
}

class CalendarEventModal extends Modal {
  constructor(app, eventData, calendars, defaultDateStr, onSave, onDelete) {
    super(app);

    this.isNew = !eventData || !eventData.id;
    this.calendars = calendars || [];

    if (this.calendars.length === 0) {
      new Notice(
        "No calendars available. Refresh the calendar list in settings.",
      );
      return;
    }

    const startObj = eventData?.start
      ? new Date(eventData.start)
      : new Date(`${defaultDateStr}T10:00:00`);
    const endObj = eventData?.end
      ? new Date(eventData.end)
      : new Date(`${defaultDateStr}T11:00:00`);

    this.eventData = {
      id: eventData?.id || "",
      title: eventData?.title || "",
      calendarId: eventData?.calendarId || this.calendars[0].id || "",
      calendarName: eventData?.calendarName || this.calendars[0].name,
      dateStr: toLocalDateStr(startObj),
      startTime: toLocalTimeStr(startObj),
      endTime: toLocalTimeStr(endObj),
      description: eventData?.description || "",
    };

    this.onSave = onSave;
    this.onDelete = onDelete;
  }

  onOpen() {
    if (!this.eventData) { this.close(); return; }
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("dnw-modal");

    contentEl.createEl("h2", {
      text: this.isNew ? t("Новое событие") : t("Редактировать событие"),
    });

    const titleGroup = contentEl.createDiv("dnw-form-group");
    titleGroup.createEl("label", { text: t("Название события") });
    const titleInput = titleGroup.createEl("input", {
      type: "text",
      value: this.eventData.title,
      placeholder: t("Например: Встреча с командой..."),
    });
    titleInput.focus();

    const calGroup = contentEl.createDiv("dnw-form-group");
    calGroup.createEl("label", { text: t("Календарь") });
    const calSelect = calGroup.createEl("select");
    this.calendars.forEach((cal) => {
      const opt = calSelect.createEl("option", {
        value: cal.id || cal.name,
        text: cal.name,
      });
      if (
        (cal.id && cal.id === this.eventData.calendarId) ||
        (!cal.id && cal.name === this.eventData.calendarName)
      )
        opt.selected = true;
    });
    if (!this.isNew) calSelect.disabled = true;

    const dateGroup = contentEl.createDiv("dnw-form-group");
    dateGroup.createEl("label", { text: t("Дата") });
    const dateInput = dateGroup.createEl("input", {
      type: "date",
      value: this.eventData.dateStr,
    });

    const timeRow = contentEl.createDiv("dnw-cal-time-row");
    const startGroup = timeRow.createDiv("dnw-form-group");
    startGroup.createEl("label", { text: t("Начало") });

    const startInput = startGroup.createEl("input", {
      type: "time",
      value: this.eventData.startTime,
    });

    startInput.step = "3600";

    const endGroup = timeRow.createDiv("dnw-form-group");
    endGroup.createEl("label", { text: t("Окончание") });
    const endInput = endGroup.createEl("input", {
      type: "time",
      value: this.eventData.endTime,
    });

    endInput.step = "3600";

    startInput.addEventListener("change", () => {
      if (!startInput.value) return;

      const [hours, minutes] = startInput.value.split(":").map(Number);

      const nextHour = (hours + 1) % 24;

      endInput.value =
        `${String(nextHour).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}`;
    });

    const descGroup = contentEl.createDiv("dnw-form-group");
    descGroup.createEl("label", { text: t("Описание") });
    const descInput = descGroup.createEl("textarea", {
      placeholder: t("Детали встречи, ссылка на созвон..."),
    });
    descInput.value = this.eventData.description;
    descInput.rows = 3;

    const btnRow = contentEl.createDiv("dnw-modal-buttons");

    if (!this.isNew && this.onDelete) {
      const delBtn = btnRow.createEl("button", {
        type: "button",
        text: t("Удалить"),
        cls: "dnw-btn-danger",
      });
      delBtn.onclick = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await this.onDelete(
          this.eventData.id,
          this.eventData.calendarId,
          this.eventData.calendarName,
        );
        this.close();
      };
    } else {
      btnRow.createDiv();
    }

    const rightBtns = btnRow.createDiv("dnw-modal-right-btns");
    const cancelBtn = rightBtns.createEl("button", {
      type: "button",
      text: t("Отмена"),
      cls: "dnw-btn-secondary",
    });
    cancelBtn.onclick = () => this.close();

    const saveBtn = rightBtns.createEl("button", {
      type: "button",
      text: t("Сохранить"),
      cls: "dnw-btn-primary",
    });
    saveBtn.onclick = async () => {
      const cleanTitle = titleInput.value.trim();
      if (!cleanTitle) {
        new Notice(t("Введите название события"));
        return;
      }
      const chosenDate = dateInput.value || this.eventData.dateStr;
      const startIso = new Date(
        `${chosenDate}T${startInput.value || "10:00"}:00`,
      ).toISOString();
      let endObj = new Date(`${chosenDate}T${endInput.value || "11:00"}:00`);
      if (endObj.getTime() <= new Date(startIso).getTime()) {
        endObj = new Date(new Date(startIso).getTime() + 60 * 60 * 1000);
      }

      await this.onSave({
        id: this.eventData.id,
        title: cleanTitle,
        calendarId: calSelect.value,
        calendarName:
          this.calendars.find((cal) => (cal.id || cal.name) === calSelect.value)
            ?.name || this.eventData.calendarName,
        start: startIso,
        end: endObj.toISOString(),
        description: descInput.value.trim(),
      });
      this.close();
    };
  }

  onClose() {
    this.contentEl.empty();
  }
}

class InlineDailyDashboard extends MarkdownRenderChild {
  constructor(app, file, hostContainer, plugin) {
    super(hostContainer);
    this.app = app;
    this.file = file;
    this.hostContainer = hostContainer;
    this.plugin = plugin;
    this.draggedTaskIndex = null;
    this.tooltipEl = null;
    this.registerEvent(
      this.app.workspace.on("daily-hub:settings-changed", (reloadData) => {
        if (this.state) {
          this.render();
          if (reloadData && this.state.mainSection === "calendar") void this.ensureCalendarDataLoaded(true);
        }
      }),
    );

    const [yStr, mStr] = file.basename.split("-");
    const initYear = parseInt(yStr, 10) || new Date().getFullYear();
    const initMonth = parseInt(mStr, 10) || new Date().getMonth() + 1;

    if (!plugin.uiStateByFile[file.path]) {
      plugin.uiStateByFile[file.path] = {
        mainSection: "calendar",
        expandedDescriptions: {},
        expandedEventIds: {},
        calYear: initYear,
        calMonth: initMonth,
        calLoading: false,
      };
    }
    if (!plugin.uiStateByFile[file.path].expandedDescriptions) {
      plugin.uiStateByFile[file.path].expandedDescriptions = {};
    }
    if (!plugin.uiStateByFile[file.path].expandedEventIds) {
      plugin.uiStateByFile[file.path].expandedEventIds = {};
    }
    this.state = plugin.uiStateByFile[file.path];
  }

  onload() {
    this.render();
    if (this.state.mainSection === "calendar") {
      this.ensureCalendarDataLoaded(false);
    }
  }

  onunload() {
    this.hideDayTooltip();
  }

  async render() {
    this.hideDayTooltip();
    const { dateStr: todayDateStr } = getTodayInfo(
      this.plugin.settings.dailyNotesFolder,
    );
    const content = await this.app.vault.read(this.file);
    const parsed = parseNoteContent(content);
    const cache = this.app.metadataCache.getFileCache(this.file);
    const fm = cache?.frontmatter || {};

    const frag = document.createDocumentFragment();

    const overdueCount = parsed.tasks.filter((t) =>
      isTaskOverdue(t, todayDateStr),
    ).length;
    const seasonEmoji = getSeasonEmoji(this.file.basename);

    const header = document.createElement("div");
    header.className = "dnw-header";
    frag.appendChild(header);

    const topBar = header.createDiv("dnw-top-bar");

    const brand = topBar.createDiv("dnw-brand");
    brand.createSpan({ text: seasonEmoji, cls: "dnw-season-icon" });
    brand.createSpan({ text: this.file.basename, cls: "dnw-brand-title" });

    const rightHeaderActions = topBar.createDiv("dnw-top-actions");
    if (overdueCount > 0) {
      rightHeaderActions.createSpan({
        text: `⚠️ ${t("Просрочено")}: ${overdueCount}`,
        cls: "dnw-header-overdue-pill",
      });
    }

    const editSourceBtn = rightHeaderActions.createEl("button", {
      text: t("Исходный текст"),
      cls: "dnw-sage-outline-btn",
    });
    editSourceBtn.onclick = () => {
      this.plugin.switchLeafToSourceMode();
    };

    const habitsBar = header.createDiv("dnw-habits-bar");

    Object.entries(fm)
      .filter(
        ([key, value]) =>
          key.startsWith("habit_") && typeof value === "boolean",
      )
      .forEach(([key, value]) => {
        const btn = habitsBar.createEl("button", {
          text: key.slice(6),
          cls: `dnw-habit-btn ${value ? "is-active" : ""}`,
        });

        btn.onclick = async () => {
          await this.app.fileManager.processFrontMatter(
            this.file,
            (frontmatter) => {
              frontmatter[key] = !frontmatter[key];
            },
          );
          btn.toggleClass("is-active", !value);
          await this.render();
        };
      });

    const navRow = header.createDiv("dnw-nav-row");
    const mainSwitch = navRow.createDiv("dnw-pill-switcher");

    const calTabBtn = mainSwitch.createEl("button", {
      text: t("Календарь"),
      cls: `dnw-pill-switch-btn ${this.state.mainSection === "calendar" ? "is-active" : ""}`,
    });
    calTabBtn.onclick = () => {
      this.state.mainSection = "calendar";
      this.render();
      this.ensureCalendarDataLoaded(false);
    };

    const tasksTabBtn = mainSwitch.createEl("button", {
      text: t("Задачи"),
      cls: `dnw-pill-switch-btn ${this.state.mainSection === "tasks" ? "is-active" : ""}`,
    });
    tasksTabBtn.onclick = () => {
      this.state.mainSection = "tasks";
      this.render();
    };

    const notesTabBtn = mainSwitch.createEl("button", {
      text: t("Итоги дня"),
      cls: `dnw-pill-switch-btn ${this.state.mainSection === "notes" ? "is-active" : ""}`,
    });
    notesTabBtn.onclick = () => {
      this.state.mainSection = "notes";
      this.render();
    };

    const body = document.createElement("div");
    body.className = "dnw-body";
    frag.appendChild(body);

    if (this.state.mainSection === "calendar") {
      this.renderCalendarTab(body);
    } else if (this.state.mainSection === "tasks") {
      this.renderKanban(body, parsed, todayDateStr);
    } else {
      this.renderNotes(body, parsed);
    }

    this.hostContainer.addClass("dnw-inline-root");
    this.hostContainer.style.setProperty("--dnw-accent", this.plugin.settings.accentColor);
    this.hostContainer.style.setProperty("--dnw-overdue", this.plugin.settings.overdueColor);
    this.hostContainer.replaceChildren(frag);
  }

  async ensureCalendarDataLoaded(forceRefresh = false) {
    const { googleScriptUrl } = this.plugin.settings;
    if (!googleScriptUrl || !this.plugin.getGoogleScriptToken()) return;

    const requestYear = this.state.calYear;
    const requestMonth = this.state.calMonth;
    const selectionKey = JSON.stringify([
      this.plugin.settings.monthCalendarIds,
      this.plugin.settings.scheduleCalendarIds,
    ]);
    const ymKey = `${requestYear}-${String(requestMonth).padStart(2, "0")}`;
    const hasCache = Boolean(this.plugin.settings.calendarCache[ymKey]);

    if (hasCache && !forceRefresh) {
      const cachedAt = this.plugin.settings.calendarCache[ymKey].fetchedAt || 0;
      if (Date.now() - cachedAt < 45000) return;
    }

    if (this.state.calLoading) return;
    this.state.calLoading = true;
    if (!hasCache) this.render();

    try {
      const res = await this.plugin.callGoogleApi({
        action: "getMonthData",
        year: requestYear,
        month: requestMonth,
        monthCalendarIds: this.plugin.settings.monthCalendarIds,
        scheduleCalendarIds: this.plugin.settings.scheduleCalendarIds,
      });

      const requestIsStale =
        requestYear !== this.state.calYear ||
        requestMonth !== this.state.calMonth ||
        selectionKey !==
          JSON.stringify([
            this.plugin.settings.monthCalendarIds,
            this.plugin.settings.scheduleCalendarIds,
          ]);
      if (requestIsStale) return;

      if (res && !res.error) {
        this.plugin.settings.calendarCache[ymKey] = {
          calendars: Array.isArray(res.calendars) ? res.calendars : [],
          events: Array.isArray(res.events) ? res.events : [],
          tasks: Array.isArray(res.tasks) ? res.tasks : [],
          fetchedAt: Date.now(),
        };
        if (Array.isArray(res.calendars)) {
          this.plugin.settings.availableCalendars = res.calendars;
          const allIds = res.calendars.map((cal) => cal.id).filter(Boolean);
          if (!Array.isArray(this.plugin.settings.monthCalendarIds))
            this.plugin.settings.monthCalendarIds = allIds;
          if (!Array.isArray(this.plugin.settings.scheduleCalendarIds))
            this.plugin.settings.scheduleCalendarIds = allIds;
          await this.plugin.saveSettings();
        }
        const cacheKeys = Object.keys(this.plugin.settings.calendarCache).sort(
          (a, b) =>
            (this.plugin.settings.calendarCache[b]?.fetchedAt || 0) -
            (this.plugin.settings.calendarCache[a]?.fetchedAt || 0),
        );
        for (const oldKey of cacheKeys.slice(6)) {
          delete this.plugin.settings.calendarCache[oldKey];
        }
        try {
          localStorage.setItem(
            "dnw-calendar-cache",
            JSON.stringify(this.plugin.settings.calendarCache),
          );
        } catch (e) {}
      } else if (res && res.error) {
        new Notice(`Google Calendar: ${res.error}`);
      }
    } catch (err) {
      console.error("Daily Hub Google Calendar sync error:", err);
    } finally {
      this.state.calLoading = false;
      if (this.state.mainSection === "calendar") {
        this.render();
        const needsReload =
          requestYear !== this.state.calYear ||
          requestMonth !== this.state.calMonth ||
          selectionKey !==
            JSON.stringify([
              this.plugin.settings.monthCalendarIds,
              this.plugin.settings.scheduleCalendarIds,
            ]);
        if (needsReload) void this.ensureCalendarDataLoaded(true);
      }
    }
  }

  showDayTooltip(anchorEl, dateStr, monthEvents) {
    this.hideDayTooltip();
    const tip = document.body.createDiv("dnw-cal-tooltip");
    this.tooltipEl = tip;
    tip.createDiv({
      text: formatTooltipDate(dateStr),
      cls: "dnw-cal-tooltip-date",
    });

    if (!monthEvents || monthEvents.length === 0) {
      tip.createDiv({ text: t("Нет событий"), cls: "dnw-cal-tooltip-empty" });
    } else {
      const list = tip.createDiv("dnw-cal-tooltip-list");
      monthEvents.forEach((ev) => {
        const row = list.createDiv("dnw-cal-tooltip-row");
        const dot = row.createSpan("dnw-cal-tooltip-dot");
        dot.style.backgroundColor = this.plugin.getCalendarColor(ev);
        const timeLabel = ev.isAllDay
          ? t("Весь день")
          : toLocalTimeStr(new Date(ev.start));
        row.createSpan({ text: timeLabel, cls: "dnw-cal-tooltip-time" });
        row.createSpan({ text: ev.title, cls: "dnw-cal-tooltip-title" });
      });
    }

    const rect = anchorEl.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    const left = Math.max(
      12,
      Math.min(
        window.innerWidth - tipRect.width - 12,
        rect.left + rect.width / 2 - tipRect.width / 2,
      ),
    );
    let top = rect.bottom + 8;
    if (top + tipRect.height > window.innerHeight - 12)
      top = rect.top - tipRect.height - 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  hideDayTooltip() {
    if (this.tooltipEl) {
      this.tooltipEl.remove();
      this.tooltipEl = null;
    }
  }

  renderCalendarTab(container) {
    const { googleScriptUrl } = this.plugin.settings;
    if (!googleScriptUrl || !this.plugin.getGoogleScriptToken()) {
      const setupCard = container.createDiv("dnw-note-card dnw-cal-setup-card");
      setupCard.createEl("h3", {
        text: t("Подключите Google Календарь и Google Tasks"),
      });
      setupCard.createEl("p", {
        text: t("Укажите URL веб-приложения Google Apps Script и секретный токен в настройках плагина."),
      });

      return;
    }

    const ymKey = `${this.state.calYear}-${String(this.state.calMonth).padStart(2, "0")}`;
    const cached = this.plugin.settings.calendarCache[ymKey] || {
      calendars: [],
      events: [],
      tasks: [],
    };

    const monthEventsByDate = {};
    for (const ev of cached.events) {
      if (
        !isCalendarSelected(
          ev.calendarId,
          this.plugin.settings.monthCalendarIds,
        )
      )
        continue;
      const dKey = toLocalDateStr(new Date(ev.start));
      if (!monthEventsByDate[dKey]) monthEventsByDate[dKey] = [];
      monthEventsByDate[dKey].push(ev);
    }
    Object.values(monthEventsByDate).forEach((arr) =>
      arr.sort((a, b) => new Date(a.start) - new Date(b.start)),
    );

    const noteDateStr = this.file.basename;
    const allTodayEvents = cached.events.filter((ev) => {
      if (
        !isCalendarSelected(
          ev.calendarId,
          this.plugin.settings.scheduleCalendarIds,
        )
      )
        return false;
      const startStr = toLocalDateStr(new Date(ev.start));
      const endObj = new Date(ev.end);
      const adjustedEnd = ev.isAllDay
        ? new Date(endObj.getTime() - 1000)
        : endObj;
      const endStr = toLocalDateStr(adjustedEnd);
      return noteDateStr >= startStr && noteDateStr <= endStr;
    });

    const allDayEvents = allTodayEvents.filter((ev) => ev.isAllDay);
    const timedEvents = allTodayEvents
      .filter((ev) => !ev.isAllDay)
      .sort((a, b) => new Date(a.start) - new Date(b.start));

    const grid = container.createDiv("dnw-cal-layout");
    const leftCol = grid.createDiv("dnw-cal-left-col");
    const rightCol = grid.createDiv("dnw-cal-right-col");

    const monthCard = leftCol.createDiv("dnw-note-card dnw-cal-month-card");
    const monthHeader = monthCard.createDiv("dnw-cal-month-header");

    const prevBtn = monthHeader.createEl("button", {
      text: "‹",
      cls: "dnw-cal-nav-btn",
    });
    prevBtn.onclick = () => {
      this.state.calMonth -= 1;
      if (this.state.calMonth < 1) {
        this.state.calMonth = 12;
        this.state.calYear -= 1;
      }
      this.render();
      this.ensureCalendarDataLoaded(false);
    };

    monthHeader.createSpan({
      text: `${new Intl.DateTimeFormat(locale(), { month: "long" }).format(new Date(this.state.calYear, this.state.calMonth - 1, 1))} ${this.state.calYear}`,
      cls: "dnw-cal-month-title",
    });

    const nextBtn = monthHeader.createEl("button", {
      text: "›",
      cls: "dnw-cal-nav-btn",
    });
    nextBtn.onclick = () => {
      this.state.calMonth += 1;
      if (this.state.calMonth > 12) {
        this.state.calMonth = 1;
        this.state.calYear += 1;
      }
      this.render();
      this.ensureCalendarDataLoaded(false);
    };

    const weekdaysRow = monthCard.createDiv("dnw-cal-weekdays");
    (locale() === "ru" ? WEEKDAYS_SHORT_RU : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]).forEach((wd) =>
      weekdaysRow.createSpan({ text: wd, cls: "dnw-cal-weekday" }),
    );
    const daysGrid = monthCard.createDiv("dnw-cal-days-grid");
    const firstDayObj = new Date(
      this.state.calYear,
      this.state.calMonth - 1,
      1,
    );
    const startOffset = (firstDayObj.getDay() + 6) % 7;
    const daysInMonth = new Date(
      this.state.calYear,
      this.state.calMonth,
      0,
    ).getDate();
    const { dateStr: todayStr } = getTodayInfo(
      this.plugin.settings.dailyNotesFolder,
    );
    for (let i = 0; i < startOffset; i++)
      daysGrid.createDiv("dnw-cal-day-cell is-empty");
    for (let day = 1; day <= daysInMonth; day++) {
      const cellDateStr = `${this.state.calYear}-${String(this.state.calMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayEvents = monthEventsByDate[cellDateStr] || [];
      const cell = daysGrid.createDiv("dnw-cal-day-cell");
      if (cellDateStr === noteDateStr) cell.addClass("is-note-date");
      if (cellDateStr === todayStr) cell.addClass("is-today");
      if (dayEvents.length > 0) cell.addClass("has-events");
      cell.createSpan({ text: String(day), cls: "dnw-cal-day-num" });
      const dotsWrap = cell.createDiv("dnw-cal-dots");
      const uniqueColors = [];
      dayEvents.forEach((ev) => {
        const c = this.plugin.getCalendarColor(ev);
        if (!uniqueColors.includes(c)) uniqueColors.push(c);
      });
      uniqueColors.slice(0, 4).forEach((color) => {
        const dot = dotsWrap.createSpan("dnw-cal-dot");
        dot.style.backgroundColor = color;
      });
      cell.addEventListener("mouseenter", () =>
        this.showDayTooltip(cell, cellDateStr, dayEvents),
      );
      cell.addEventListener("mouseleave", () => this.hideDayTooltip());
    }
    const allDayCard = leftCol.createDiv("dnw-note-card dnw-cal-allday-card");
    const allDayHeader = allDayCard.createDiv("dnw-note-card-header");
    allDayHeader.createDiv({ text: t("Весь день"), cls: "dnw-note-card-title" });
    if (allDayEvents.length === 0) {
      allDayCard.createDiv({
        text: t("Событий на весь день нет"),
        cls: "dnw-empty-text",
      });
    } else {
      const allDayList = allDayCard.createDiv("dnw-cal-allday-list");
      allDayEvents.forEach((ev) => {
        this.renderCalendarEventItem(
          allDayList,
          ev,
          cached.calendars,
          noteDateStr,
          false,
        );
      });
    }
    const tasksCard = leftCol.createDiv("dnw-note-card dnw-cal-tasks-card");
    const tasksHeader = tasksCard.createDiv("dnw-note-card-header");
    tasksHeader.createDiv({ text: t("Задачи"), cls: "dnw-note-card-title" });
    const relevantTasks = (cached.tasks || []).filter((t) => {
      if (!t.due) return !t.completed;
      const dueDateStr = t.due.slice(0, 10);
      return (
        dueDateStr === noteDateStr || (dueDateStr < noteDateStr && !t.completed)
      );
    });
    const tasksListEl = tasksCard.createDiv("dnw-cal-tasks-list");
    if (relevantTasks.length === 0) {
      tasksListEl.createDiv({
        text: this.state.calLoading
          ? t("Загрузка задач...")
          : t("На этот день задач нет"),
        cls: "dnw-empty-text",
      });
    } else {
      relevantTasks.forEach((gt) => {
        const dueStr = gt.due ? gt.due.slice(0, 10) : "";
        const isOverdue = dueStr && dueStr < noteDateStr && !gt.completed;
        const row = tasksListEl.createDiv(
          `dnw-cal-gtask-row ${gt.completed ? "is-done" : ""} ${isOverdue ? "is-overdue" : ""}`,
        );
        const cb = row.createEl("input", {
          type: "checkbox",
          cls: "dnw-task-checkbox",
        });
        cb.checked = Boolean(gt.completed);
        cb.onclick = async () => {
          const nextState = cb.checked;
          gt.completed = nextState;
          await this.plugin.saveSettings();
          this.render();
          await this.plugin.callGoogleApi({
            action: "toggleTask",
            taskListId: gt.taskListId,
            taskId: gt.id,
            completed: nextState,
          });
        };
        const info = row.createDiv("dnw-cal-gtask-info");
        info.createDiv({ text: gt.title, cls: "dnw-cal-gtask-title" });
        if (dueStr) {
          info.createSpan({
            text: isOverdue ? `⚠️ ${dueStr}` : `📅 ${dueStr}`,
            cls: isOverdue ? "dnw-overdue-badge" : "dnw-deadline-badge",
          });
        }
      });
    }
    const addTaskForm = tasksCard.createDiv("dnw-cal-add-gtask");
    const newTaskInput = addTaskForm.createEl("input", {
      type: "text",
      placeholder: t("Новая задача на этот день..."),
    });
    const addTaskBtn = addTaskForm.createEl("button", {
      type: "button",
      text: "+",
      cls: "dnw-btn-primary dnw-cal-add-gtask-btn",
    });
    const submitNewGoogleTask = async () => {
      const val = newTaskInput.value.trim();
      if (!val) return;
      newTaskInput.value = "";
      new Notice(t("Добавляю задачу в Google..."));
      await this.plugin.callGoogleApi({
        action: "createTask",
        title: val,
        dueDate: `${noteDateStr}T12:00:00.000Z`,
      });
      await this.ensureCalendarDataLoaded(true);
    };
    addTaskBtn.onclick = submitNewGoogleTask;
    newTaskInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitNewGoogleTask();
    });
    const timelineCard = rightCol.createDiv(
      "dnw-note-card dnw-cal-timeline-card",
    );
    const tlHeader = timelineCard.createDiv("dnw-note-card-header");
    tlHeader.createDiv({ text: t("Расписание"), cls: "dnw-note-card-title" });
    const tlActions = tlHeader.createDiv("dnw-cal-tl-actions");
    const syncBtn = tlActions.createEl("button", {
      type: "button",
      text: this.state.calLoading ? "↻..." : "↻",
      cls: "dnw-note-edit-btn",
    });
    syncBtn.title = t("Обновить из Google");
    syncBtn.onclick = () => this.ensureCalendarDataLoaded(true);
    const newEvBtn = tlActions.createEl("button", {
      type: "button",
      text: t("+ Событие"),
      cls: "dnw-note-edit-btn",
    });
    newEvBtn.onclick = () => {
      new CalendarEventModal(
        this.app,
        null,
        cached.calendars,
        noteDateStr,
        async (savedEv) => {
          new Notice(t("Сохраняю в Google Календарь..."));
          await this.plugin.callGoogleApi({
            action: "saveEvent",
            event: savedEv,
          });
          await this.ensureCalendarDataLoaded(true);
        },
      ).open();
    };
    const tlBody = timelineCard.createDiv("dnw-cal-tl-body");
    if (timedEvents.length === 0) {
      tlBody.createDiv({
        text: this.state.calLoading
          ? t("Загружаю расписание...")
          : t("Событий по времени нет"),
        cls: "dnw-empty-text",
      });
    } else {
      timedEvents.forEach((ev) => {
        this.renderCalendarEventItem(
          tlBody,
          ev,
          cached.calendars,
          noteDateStr,
          true,
        );
      });
    }
  }
  renderCalendarEventItem(parent, ev, calendars, noteDateStr, showTime) {
    const nowMs = Date.now();
    const isPast = !ev.isAllDay && new Date(ev.end).getTime() < nowMs;
    const hasDesc = Boolean(ev.description && ev.description.trim() !== "");
    const isExpanded = Boolean(this.state.expandedEventIds[ev.id]);
    const evCard = parent.createDiv(
      `dnw-cal-event-card ${isPast ? "is-past" : ""} ${hasDesc ? "has-desc" : ""}`,
    );
    const eventColor = this.plugin.getCalendarColor(ev);
    evCard.style.borderLeftColor = eventColor;
    if (showTime) {
      const timeCol = evCard.createDiv("dnw-cal-event-time");
      timeCol.setText(
        `${toLocalTimeStr(new Date(ev.start))} – ${toLocalTimeStr(new Date(ev.end))}`,
      );
    }
    const infoCol = evCard.createDiv("dnw-cal-event-info");
    const topLine = infoCol.createDiv("dnw-cal-event-top");
    const titleWrap = topLine.createDiv("dnw-cal-event-title-wrap");
    titleWrap.createSpan({ text: ev.title, cls: "dnw-cal-event-title" });
    if (hasDesc) {
      const chevron = titleWrap.createSpan({
        text: "⌄",
        cls: `dnw-desc-chevron ${isExpanded ? "is-expanded" : ""}`,
      });
      chevron.title = isExpanded ? t("Свернуть описание") : t("Показать описание");
    }
    const rightMeta = topLine.createDiv("dnw-cal-event-right-meta");
    const calBadge = rightMeta.createSpan({
      text: ev.calendarName,
      cls: "dnw-cal-badge",
    });
    calBadge.style.borderColor = eventColor;
    const editIconBtn = rightMeta.createEl("button", {
      type: "button",
      text: "✎",
      cls: "dnw-cal-ev-edit-btn",
    });
    editIconBtn.title = t("Редактировать событие");
    const openEditModal = () => {
      new CalendarEventModal(
        this.app,
        ev,
        calendars,
        noteDateStr,
        async (updatedEv) => {
          new Notice(t("Обновляю событие..."));
          await this.plugin.callGoogleApi({
            action: "saveEvent",
            event: updatedEv,
          });
          await this.ensureCalendarDataLoaded(true);
        },
        async (deleteId, calendarId, calName) => {
          new Notice(t("Удаляю событие..."));
          await this.plugin.callGoogleApi({
            action: "deleteEvent",
            eventId: deleteId,
            calendarId,
            calendarName: calName,
          });
          await this.ensureCalendarDataLoaded(true);
        },
      ).open();
    };
    editIconBtn.onclick = (e) => {
      e.stopPropagation();
      openEditModal();
    };
    if (hasDesc) {
      const descEl = infoCol.createDiv({
        text: ev.description,
        cls: `dnw-cal-event-desc ${isExpanded ? "is-expanded" : "is-collapsed"}`,
      });

      evCard.onclick = (e) => {
        if (e.target && e.target.closest("a, button")) return;
        const nextState = !Boolean(this.state.expandedEventIds[ev.id]);
        this.state.expandedEventIds[ev.id] = nextState;
        descEl.toggleClass("is-expanded", nextState);
        descEl.toggleClass("is-collapsed", !nextState);
        const chev = evCard.querySelector(".dnw-desc-chevron");
        if (chev) chev.toggleClass("is-expanded", nextState);
      };
    } else {
      evCard.onclick = (e) => {
        if (e.target && e.target.closest("a, button")) return;
        openEditModal();
      };
    }
  }

  attachDropZone(element, onDropTaskIndex) {
    element.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      element.addClass("dnw-drop-target");
    });

    element.addEventListener("dragleave", (e) => {
      if (!element.contains(e.relatedTarget)) {
        element.removeClass("dnw-drop-target");
      }
    });

    element.addEventListener("drop", async (e) => {
      e.preventDefault();
      element.removeClass("dnw-drop-target");
      const rawIdx = e.dataTransfer.getData("text/plain");
      const taskIndex = rawIdx !== "" ? Number(rawIdx) : this.draggedTaskIndex;
      if (taskIndex === null || Number.isNaN(taskIndex)) return;
      await onDropTaskIndex(taskIndex);
      this.draggedTaskIndex = null;
    });
  }

  renderKanban(container, parsed, todayDateStr) {
    const board = container.createDiv("dnw-kanban-board");

    STATUSES.forEach((status) => {
      const col = board.createDiv("dnw-kanban-col");
      const rawTasks = parsed.tasks.filter((t) => t.status === status);
      const colTasks = sortTasksForDisplay(rawTasks);

      this.attachDropZone(col, async (taskIndex) => {
        await this.mutateTasksInFile((freshParsed) => {
          const target = freshParsed.tasks[taskIndex];
          if (target && target.status !== status) {
            target.status = status;
            target.checkChar =
              status === "done" ? "x" : status === "to do" ? " " : "/";
          }
        });
      });

      const colHeader = col.createDiv("dnw-kanban-col-header");
      colHeader.createSpan({
        text: statusLabel(status),
        cls: "dnw-kanban-col-title",
      });
      colHeader.createSpan({
        text: String(colTasks.length),
        cls: "dnw-q-badge",
      });

      const colBody = col.createDiv("dnw-kanban-col-body");
      if (colTasks.length === 0) {
        colBody.createDiv({
          text: t("Здесь пока нет задач"),
          cls: "dnw-empty-text",
        });
      } else {
        colTasks.forEach((task) => {
          this.renderTaskRow(colBody, task, todayDateStr);
        });
      }

      const addBtn = col.createEl("button", {
        text: t("+ Добавить задачу"),
        cls: "dnw-add-task-btn dnw-sage-outline-btn",
      });
      addBtn.onclick = () => {
        new TaskModal(
          this.app,
          { priority: "Важно и срочно", status: status, deadline: "" },
          async (savedTask) => {
            await this.mutateTasksInFile((freshParsed) => {
              freshParsed.tasks.push(savedTask);
            });
          },
        ).open();
      };
    });
  }

  renderTaskRow(parent, task, todayDateStr) {
    const hasDeadline = Boolean(task.deadline && task.deadline.trim() !== "");
    const hasDescription = Boolean(
      task.description && task.description.trim() !== "",
    );
    const overdue = isTaskOverdue(task, todayDateStr);
    const prioInfo = getPriorityInfo(task.priority);

    let stateClass = "no-deadline";
    if (overdue) stateClass = "is-overdue";
    else if (hasDeadline) stateClass = "has-deadline";

    const row = parent.createDiv(
      `dnw-task-item ${stateClass} ${task.status === "done" ? "is-done" : ""}`,
    );
    row.setAttr("draggable", "true");

    row.addEventListener("dragstart", (e) => {
      this.draggedTaskIndex = task.index;
      row.addClass("is-dragging");
      e.dataTransfer.setData("text/plain", String(task.index));
      e.dataTransfer.effectAllowed = "move";
    });

    row.addEventListener("dragend", () => {
      this.draggedTaskIndex = null;
      row.removeClass("is-dragging");
      document
        .querySelectorAll(".dnw-drop-target")
        .forEach((el) => el.removeClass("dnw-drop-target"));
    });

    const dragHandle = row.createSpan({ text: "⋮⋮", cls: "dnw-drag-handle" });
    dragHandle.title = t("Перетащить задачу");

    const checkbox = row.createEl("input", {
      type: "checkbox",
      cls: "dnw-task-checkbox",
    });
    checkbox.checked = task.status === "done";
    checkbox.onclick = async (e) => {
      e.stopPropagation();
      const nextStatus = checkbox.checked ? "done" : "to do";
      await this.mutateTasksInFile((freshParsed) => {
        const target = freshParsed.tasks[task.index];
        if (target) {
          target.status = nextStatus;
          target.checkChar = nextStatus === "done" ? "x" : " ";
        }
      });
    };

    const content = row.createDiv("dnw-task-content");
    const titleRow = content.createDiv("dnw-task-title-row");
    const titleEl = titleRow.createDiv({ cls: "dnw-task-title" });
    renderTextWithRichLinks(titleEl, task.title, this.app, this.file.path);

    const descKey = `${task.index}_${task.title}`;
    const isExpanded = Boolean(this.state.expandedDescriptions[descKey]);

    if (hasDescription) {
      const descChevron = titleRow.createSpan({
        cls: `dnw-desc-chevron ${isExpanded ? "is-expanded" : ""}`,
        text: "⌄",
      });
      descChevron.title = isExpanded
        ? t("Свернуть описание")
        : t("Показать описание");

      const descEl = content.createDiv({
        cls: `dnw-task-desc ${isExpanded ? "is-expanded" : "is-collapsed"}`,
      });
      renderTextWithRichLinks(
        descEl,
        task.description,
        this.app,
        this.file.path,
      );

      const toggleDescription = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextExpanded = !Boolean(this.state.expandedDescriptions[descKey]);
        this.state.expandedDescriptions[descKey] = nextExpanded;
        descEl.toggleClass("is-expanded", nextExpanded);
        descEl.toggleClass("is-collapsed", !nextExpanded);
        descChevron.toggleClass("is-expanded", nextExpanded);
        descChevron.title = nextExpanded
          ? t("Свернуть описание")
          : t("Показать описание");
      };

      descChevron.onclick = toggleDescription;
      descEl.onclick = (e) => {
        if (e.target && e.target.closest("a")) return;
        toggleDescription(e);
      };
    }

    const meta = content.createDiv("dnw-task-meta");
    if (overdue) {
      meta.createSpan({
        text: `⚠️ ${t("Просрочено")} • ${task.deadline}`,
        cls: "dnw-overdue-badge",
      });
    } else if (hasDeadline) {
      meta.createSpan({
        text: `📅 ${task.deadline}`,
        cls: "dnw-deadline-badge",
      });
    }

    meta.createSpan({
      text: `${prioInfo.icon} ${priorityLabel(prioInfo)}`,
      cls: `dnw-prio-badge ${prioInfo.badgeClass}`,
    });

    row.onclick = (e) => {
      if (
        e.target &&
        e.target.closest("a, input, .dnw-desc-chevron, .dnw-task-desc")
      )
        return;
      new TaskModal(
        this.app,
        task,
        async (updatedTask) => {
          await this.mutateTasksInFile((freshParsed) => {
            if (
              updatedTask.index >= 0 &&
              updatedTask.index < freshParsed.tasks.length
            ) {
              freshParsed.tasks[updatedTask.index] = updatedTask;
            }
          });
        },
        async (deleteIndex) => {
          await this.mutateTasksInFile((freshParsed) => {
            if (deleteIndex >= 0 && deleteIndex < freshParsed.tasks.length) {
              freshParsed.tasks.splice(deleteIndex, 1);
            }
          });
          new Notice(t("Задача удалена"));
        },
      ).open();
    };
  }

  renderNotes(container, parsed) {
    const notesWrap = container.createDiv("dnw-notes-list");

    parsed.reflectionSections.forEach((sec, secIdx) => {
      const card = notesWrap.createDiv("dnw-note-card");

      const cardHeader = card.createDiv("dnw-note-card-header");
      cardHeader.createDiv({ text: sec.title, cls: "dnw-note-card-title" });

      const editBtn = cardHeader.createEl("button", {
        type: "button",
        text: t("✎ Изменить"),
        cls: "dnw-note-edit-btn",
      });

      const contentBody = card.createDiv("dnw-note-card-body");
      let currentText = sec.lines.join("\n").trim();

      const autoResizeTextarea = (ta) => {
        ta.style.height = "auto";
        ta.style.height = `${Math.max(76, ta.scrollHeight + 4)}px`;
      };

      const showPreview = () => {
        contentBody.empty();
        editBtn.setText(t("✎ Изменить"));

        const previewBox = contentBody.createDiv("dnw-note-preview");
        if (!currentText) {
          previewBox.createDiv({
            text: t("Нажмите, чтобы записать мысли..."),
            cls: "dnw-note-placeholder",
          });
        } else {
          const lines = currentText.split("\n");
          lines.forEach((line) => {
            const trimmed = line.trim();
            if (trimmed === "") {
              previewBox.createDiv({ cls: "dnw-note-spacer" });
            } else if (trimmed.startsWith("- ")) {
              const bulletRow = previewBox.createDiv("dnw-note-bullet-row");
              bulletRow.createSpan({ text: "•", cls: "dnw-note-bullet-dot" });
              const bulletText = bulletRow.createDiv("dnw-note-bullet-text");
              renderTextWithRichLinks(
                bulletText,
                trimmed.slice(2),
                this.app,
                this.file.path,
              );
            } else {
              const p = previewBox.createDiv("dnw-note-line");
              renderTextWithRichLinks(p, line, this.app, this.file.path);
            }
          });
        }

        previewBox.onclick = (e) => {
          if (e.target && e.target.closest("a")) return;
          showEditor();
        };
      };

      const showEditor = () => {
        contentBody.empty();
        editBtn.setText(t("✓ Готово"));

        const textarea = contentBody.createEl("textarea", {
          cls: "dnw-note-textarea",
          placeholder:
            t("Напишите заметку... Поддерживаются ссылки [[Заметка]] и [текст](https://...)"),
        });
        textarea.value = currentText;

        autoResizeTextarea(textarea);
        textarea.focus();

        textarea.addEventListener("input", () => {
          autoResizeTextarea(textarea);
        });

        let saving = false;
        const saveAndSwitchBack = async () => {
          if (saving) return;
          saving = true;
          const updated = textarea.value.trim();
          if (updated !== currentText) {
            currentText = updated;
            await this.app.vault.process(this.file, (fileText) => {
              const fresh = parseNoteContent(fileText);
              if (fresh.reflectionSections[secIdx]) {
                fresh.reflectionSections[secIdx].lines = [
                  "",
                  ...currentText.split("\n"),
                  "",
                ];
              }
              return serializeNoteContent(fresh);
            });
            new Notice(t("Сохранено"));
          }
          showPreview();
        };

        textarea.addEventListener("blur", () => {
          void saveAndSwitchBack();
        });

        editBtn.onclick = (e) => {
          e.stopPropagation();
          saveAndSwitchBack();
        };
      };

      editBtn.onclick = (e) => {
        e.stopPropagation();
        if (contentBody.querySelector("textarea")) {
          contentBody.querySelector("textarea").blur();
        } else {
          showEditor();
        }
      };

      showPreview();
    });
  }

  async mutateTasksInFile(mutatorFn) {
    await this.app.vault.process(this.file, (currentText) => {
      const freshParsed = parseNoteContent(currentText);
      mutatorFn(freshParsed);
      return serializeNoteContent(freshParsed);
    });
    await this.render();
  }
}

class DailyFolderSuggest extends AbstractInputSuggest {
  constructor(app, inputEl, onSelect) {
    super(app, inputEl);
    this.onSelect = onSelect;
  }

  getSuggestions(query) {
    const search = String(query || "")
      .trim()
      .toLowerCase();

    return this.app.vault
      .getAllLoadedFiles()
      .filter((file) => file instanceof TFolder && file.path)
      .map((folder) => folder.path)
      .filter((path) => !search || path.toLowerCase().includes(search))
      .sort((a, b) => a.localeCompare(b))
      .slice(0, 50);
  }

  renderSuggestion(folder, el) {
    el.setText(folder);
  }

  selectSuggestion(folder, evt) {
    this.setValue(folder);
    this.onSelect(folder);
    this.close();
  }
}

class DailyTemplateSuggest extends AbstractInputSuggest {
  constructor(app, inputEl, onSelect) {
    super(app, inputEl);
    this.onSelect = onSelect;
  }

  getSuggestions(query) {
    const search = String(query || "")
      .trim()
      .toLowerCase();

    return this.app.vault
      .getMarkdownFiles()
      .map((file) => file.path)
      .filter((path) => !search || path.toLowerCase().includes(search))
      .sort((a, b) => a.localeCompare(b))
      .slice(0, 50);
  }

  renderSuggestion(path, el) {
    el.setText(path);
  }

  selectSuggestion(path) {
    this.setValue(path);
    this.onSelect(path);
    this.close();
  }
}

class DailyNotesSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this.activeSection = "general";
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Daily Hub" });

    const nav = containerEl.createDiv("dnw-settings-nav");
    [
      ["general", t("Общие настройки")],
      ["integrations", t("Интеграции")],
      ["appearance", t("Внешний вид")],
    ].forEach(([id, label]) => {
      const button = nav.createEl("button", {
        text: label,
        cls: `dnw-settings-nav-btn ${this.activeSection === id ? "is-active" : ""}`,
        attr: { type: "button" },
      });
      button.onclick = () => {
        this.activeSection = id;
        this.display();
      };
    });

    const section = containerEl.createDiv("dnw-settings-section");
    if (this.activeSection === "general") this.displayGeneral(section);
    else if (this.activeSection === "integrations")
      this.displayIntegrations(section);
    else this.displayAppearance(section);
  }

  displayGeneral(containerEl) {
    new Setting(containerEl).setName("Language / Язык").addDropdown(dropdown => dropdown
      .addOption("system", "System / Системный")
      .addOption("en", "English")
      .addOption("ru", "Русский")
      .setValue(this.plugin.settings.language)
      .onChange(async value => {
        language = this.plugin.settings.language = value;
        await this.plugin.saveSettings();
        this.app.workspace.trigger("daily-hub:settings-changed", false);
        this.display();
      }));
    new Setting(containerEl)
      .setName(t("Папка ежедневных заметок"))
      .setDesc(
        t("Начните вводить название папки, чтобы найти её в хранилище, или укажите путь вручную."),
      )
      .addText((text) => {
        text
          .setPlaceholder("Daily Notes")
          .setValue(this.plugin.settings.dailyNotesFolder || "Daily Notes")
          .onChange((value) => {
            this.plugin.settings.dailyNotesFolder = value;
          });

        new DailyFolderSuggest(this.app, text.inputEl, async (folder) => {
          this.plugin.settings.dailyNotesFolder = getDailyFolderPath(folder);
          text.setValue(this.plugin.settings.dailyNotesFolder);
          await this.plugin.saveSettings();
        });

        text.inputEl.addEventListener("blur", async () => {
          this.plugin.settings.dailyNotesFolder = getDailyFolderPath(
            this.plugin.settings.dailyNotesFolder,
          );
          text.setValue(this.plugin.settings.dailyNotesFolder);
          await this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t("Шаблон ежедневной заметки"))
      .setDesc(
        t("Выберите Markdown-файл шаблона в хранилище или укажите путь вручную."),
      )
      .addText((text) => {
        text
          .setPlaceholder("Templates/Daily Note.md")
          .setValue(this.plugin.settings.dailyNoteTemplate || "")
          .onChange((value) => {
            this.plugin.settings.dailyNoteTemplate = value.trim();
          });

        new DailyTemplateSuggest(this.app, text.inputEl, async (path) => {
          this.plugin.settings.dailyNoteTemplate = normalizePath(path);
          text.setValue(path);
          await this.plugin.saveSettings();
        });

        text.inputEl.addEventListener("blur", async () => {
          const value = this.plugin.settings.dailyNoteTemplate.trim();
          this.plugin.settings.dailyNoteTemplate = value
            ? normalizePath(value)
            : "";
          text.setValue(this.plugin.settings.dailyNoteTemplate);
          await this.plugin.saveSettings();
        });
      });
  }

  getCalendarLabel(calendar, calendars) {
    const duplicates =
      calendars.filter((item) => item.name === calendar.name).length > 1;
    return duplicates
      ? `${calendar.name} (${calendar.id.slice(0, 8)})`
      : calendar.name;
  }

  displayIntegrations(containerEl) {
    new Setting(containerEl)
      .setName(t("URL веб-приложения Google Apps Script"))
      .setDesc(
        t("Разрешён только HTTPS URL вида script.google.com/macros/s/.../exec."),
      )
      .addText((text) => {
        text
          .setPlaceholder("https://script.google.com/macros/s/.../exec")
          .setValue(this.plugin.settings.googleScriptUrl)
          .onChange((value) => {
            this.plugin.settings.googleScriptUrl = value.trim();
          });
        text.inputEl.addEventListener("blur", () => {
          void this.plugin.saveSettings();
        });
      });

    new Setting(containerEl)
      .setName(t("Секретный токен (SECRET_TOKEN)"))
      .setDesc(
        t("Токен хранится в Obsidian SecretStorage; настройте его отдельно на каждом устройстве."),
      )
      .addComponent((el) =>
        new SecretComponent(this.app, el)
          .setValue(this.plugin.settings.googleScriptToken || "")
          .onChange(async (secretId) => {
            this.plugin.settings.googleScriptToken = secretId || "";
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName(t("Календари Google"))
      .setDesc(
        t("Обновите список после добавления или удаления календарей в Google Calendar."),
      )
      .addButton((button) =>
        button.setButtonText(t("Обновить список календарей")).onClick(async () => {
          button.setDisabled(true);
          try {
            await this.plugin.refreshCalendarList();
            this.display();
          } finally {
            button.setDisabled(false);
          }
        }),
      );

    const calendars = this.plugin.settings.availableCalendars || [];
    if (calendars.length === 0) {
      containerEl.createEl("p", {
        text: t("Список календарей пока не загружен. Укажите URL и токен, затем нажмите «Обновить список календарей»."),
        cls: "setting-item-description",
      });
      return;
    }

    new Setting(containerEl)
      .setName(t("Месячное представление"))
      .setDesc(
        t("Выберите календари, события которых будут отмечаться в сетке месяца."),
      )
      .setHeading();

    calendars.forEach((calendar) => {
      new Setting(containerEl)
        .setName(this.getCalendarLabel(calendar, calendars))
        .addToggle((toggle) =>
          toggle
            .setValue(
              (this.plugin.settings.monthCalendarIds || []).includes(
                calendar.id,
              ),
            )
            .onChange(async (enabled) => {
              const selected = new Set(
                this.plugin.settings.monthCalendarIds || [],
              );
              if (enabled) selected.add(calendar.id);
              else selected.delete(calendar.id);
              await this.plugin.updateCalendarSelection("monthCalendarIds", [
                ...selected,
              ]);
            }),
        );
    });

    new Setting(containerEl)
      .setName(t("Расписание"))
      .setDesc(
        t("Выберите календари, события которых будут отображаться в подробном расписании дня."),
      )
      .setHeading();

    calendars.forEach((calendar) => {
      new Setting(containerEl)
        .setName(this.getCalendarLabel(calendar, calendars))
        .addToggle((toggle) =>
          toggle
            .setValue(
              (this.plugin.settings.scheduleCalendarIds || []).includes(
                calendar.id,
              ),
            )
            .onChange(async (enabled) => {
              const selected = new Set(
                this.plugin.settings.scheduleCalendarIds || [],
              );
              if (enabled) selected.add(calendar.id);
              else selected.delete(calendar.id);
              await this.plugin.updateCalendarSelection("scheduleCalendarIds", [
                ...selected,
              ]);
            }),
        );
    });

    new Setting(containerEl)
      .setName("Google Tasks")
      .setDesc(
        t("Новые задачи создаются в первом списке, который возвращает Google Tasks API. Выбрать другой список в текущей версии нельзя."),
      )
      .setHeading();
  }

  displayAppearance(containerEl) {
    for (const [key, ru, en] of [["accentColor", "Основной цвет", "Accent color"], ["overdueColor", "Цвет просрочки", "Overdue color"]]) {
      new Setting(containerEl).setName(locale() === "ru" ? ru : en).addColorPicker(picker => picker.setValue(this.plugin.settings[key]).onChange(async value => {
        this.plugin.settings[key] = value;
        await this.plugin.saveSettings();
        this.app.workspace.trigger("daily-hub:settings-changed", false);
      }));
    }
    const calendars = this.plugin.settings.availableCalendars || [];
    if (calendars.length === 0) {
      containerEl.createEl("p", {
        text: t("Сначала загрузите список календарей во вкладке «Интеграции»."),
        cls: "setting-item-description",
      });
      return;
    }

    containerEl.createEl("p", {
      text: t("Цвет применяется к точкам месяца, карточкам событий и меткам календаря. По умолчанию используется цвет Google Calendar."),
      cls: "setting-item-description",
    });

    calendars.forEach((calendar) => {
      const currentColor =
        this.plugin.settings.calendarColors?.[calendar.id] ||
        calendar.color ||
        "#9caf88";
      new Setting(containerEl)
        .setName(this.getCalendarLabel(calendar, calendars))
        .addColorPicker((picker) =>
          picker.setValue(currentColor).onChange(async (color) => {
            await this.plugin.updateCalendarColor(calendar.id, color);
          }),
        )
        .addButton((button) =>
          button.setButtonText(t("Сбросить")).onClick(async () => {
            await this.plugin.updateCalendarColor(calendar.id, "");
            this.display();
          }),
        );
    });
  }
}

module.exports = class DailyNotesWorkspacePlugin extends Plugin {
  async onload() {
    await this.loadSettings();
    this.uiStateByFile = {};
    this.rolloverTimeouts = new Set();
    this.addSettingTab(new DailyNotesSettingTab(this.app, this));

    this.registerMarkdownPostProcessor((el, ctx) => {
      const file = this.app.vault.getAbstractFileByPath(ctx.sourcePath);
      if (!isDailyNoteFile(file, this.settings.dailyNotesFolder)) return;

      const taskSectionNames = [
        "задачи дня",
        "tasks",
        "daily tasks",
        "today's tasks",
        "tasks for today",
      ];

      const heading = el.querySelector("h2");
      const headingText = (heading?.textContent || "")
        .replace(/^📋\s*/, "")
        .trim()
        .toLowerCase();

      const isTasksHeading = taskSectionNames.some((name) =>
        headingText.includes(name),
      );

      if (!isTasksHeading) {
        el.addClass("dnw-hidden-section");
        return;
      }

      el.empty();
      el.addClass("dnw-inline-host");
      const dashboard = new InlineDailyDashboard(this.app, file, el, this);
      ctx.addChild(dashboard);
    });

    this.registerEvent(
      this.app.workspace.on("file-open", async (file) => {
        if (!isDailyNoteFile(file, this.settings.dailyNotesFolder)) return;

        await this.autoRolloverIfNeeded(file);

        const leaf = this.app.workspace.activeLeaf;
        if (!leaf) return;
        const viewState = leaf.getViewState();
        if (
          viewState.type === "markdown" &&
          viewState.state?.mode !== "preview"
        ) {
          viewState.state = { ...viewState.state, mode: "preview" };
          await leaf.setViewState(viewState);
        }
      }),
    );

    this.addCommand({
      id: "open-today-daily-note",
      name: t("Открыть сегодняшнюю заметку (Daily Notes)"),
      callback: () => this.openTodayNote(),
    });

    this.registerEvent(
      this.app.vault.on("create", async (file) => {
        if (!isDailyNoteFile(file, this.settings.dailyNotesFolder)) return;
        const timeoutId = setTimeout(() => {
          this.rolloverTimeouts.delete(timeoutId);
          void this.autoRolloverIfNeeded(file);
        }, 700);
        this.rolloverTimeouts.add(timeoutId);
      }),
    );

    this.app.workspace.onLayoutReady(async () => {
      const activeFile = this.app.workspace.getActiveFile();
      if (isDailyNoteFile(activeFile, this.settings.dailyNotesFolder)) {
        await this.autoRolloverIfNeeded(activeFile);
        const leaf = this.app.workspace.activeLeaf;
        if (leaf) {
          const viewState = leaf.getViewState();
          if (
            viewState.type === "markdown" &&
            viewState.state?.mode !== "preview"
          ) {
            viewState.state = { ...viewState.state, mode: "preview" };
            await leaf.setViewState(viewState);
          }
        }
      }
    });
  }

  onunload() {
    for (const timeoutId of this.rolloverTimeouts || [])
      clearTimeout(timeoutId);
    this.rolloverTimeouts?.clear();
  }

  async loadSettings() {
    const raw = (await this.loadData()) || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, raw);
    language = this.settings.language;

    const storedSecretId = String(raw.googleScriptToken || "");
    const storedSecret =
      storedSecretId && this.app.secretStorage
        ? this.app.secretStorage.getSecret(storedSecretId)
        : "";
    const legacyToken = storedSecret || storedSecretId === "dnw-google-script-token"
      ? ""
      : storedSecretId ||
        (() => {
          try {
            return localStorage.getItem("dnw-google-token") || "";
          } catch (e) {
            return "";
          }
        })();
    if (storedSecret || storedSecretId === "dnw-google-script-token") {
      this.settings.googleScriptToken = storedSecretId;
    } else if (legacyToken && this.app.secretStorage) {
      const secretId = "dnw-google-script-token";
      try {
        this.app.secretStorage.setSecret(secretId, legacyToken);
        this.settings.googleScriptToken = secretId;
        try {
          localStorage.removeItem("dnw-google-token");
        } catch (e) {}
      } catch (e) {
        this.settings.googleScriptToken = "";
        new Notice(
          t("Не удалось перенести старый токен в хранилище ключей Obsidian. Введите его заново в настройках."),
        );
      }
    } else if (legacyToken) {
      this.settings.googleScriptToken = "";
      new Notice(
        t("В этой версии Obsidian недоступно хранилище ключей. Обновите Obsidian до 1.11.4 или новее и введите токен заново."),
      );
    }

    try {
      const cachedStr = localStorage.getItem("dnw-calendar-cache");
      const parsed = cachedStr ? JSON.parse(cachedStr) : {};
      this.settings.calendarCache =
        parsed && typeof parsed === "object" && !Array.isArray(parsed)
          ? parsed
          : {};
      const hasLegacyEvents = Object.values(this.settings.calendarCache).some(
        (month) =>
          Array.isArray(month?.events) &&
          month.events.some((event) => !event.calendarId),
      );
      if (hasLegacyEvents) this.clearCalendarCache();
    } catch (e) {
      this.settings.calendarCache = {};
    }

    await this.saveSettings();
  }

  async refreshCalendarList() {
    const result = await this.callGoogleApi({ action: "getCalendars" });
    if (result?.error) {
      new Notice(`Google Calendar: ${result.error}`);
      return false;
    }
    const calendars = Array.isArray(result?.calendars) ? result.calendars : [];
    this.settings.availableCalendars = calendars;
    const allIds = calendars.map((calendar) => calendar.id).filter(Boolean);
    if (!Array.isArray(this.settings.monthCalendarIds))
      this.settings.monthCalendarIds = allIds;
    if (!Array.isArray(this.settings.scheduleCalendarIds))
      this.settings.scheduleCalendarIds = allIds;
    await this.saveSettings();
    this.app.workspace.trigger("daily-hub:settings-changed", true);
    new Notice(`${locale() === "ru" ? "Календарей загружено" : "Calendars loaded"}: ${calendars.length}`);
    return true;
  }

  async updateCalendarSelection(settingKey, selectedIds) {
    this.settings[settingKey] = [...new Set(selectedIds)];
    this.clearCalendarCache();
    await this.saveSettings();
    this.app.workspace.trigger("daily-hub:settings-changed", true);
  }

  async updateCalendarColor(calendarId, color) {
    this.settings.calendarColors = { ...(this.settings.calendarColors || {}) };
    if (color) this.settings.calendarColors[calendarId] = color;
    else delete this.settings.calendarColors[calendarId];
    await this.saveSettings();
    this.app.workspace.trigger("daily-hub:settings-changed", false);
  }

  getCalendarColor(event) {
    return (
      this.settings.calendarColors?.[event.calendarId] ||
      event.color ||
      "#9caf88"
    );
  }

  clearCalendarCache() {
    this.settings.calendarCache = {};
    try {
      localStorage.removeItem("dnw-calendar-cache");
    } catch (e) {}
  }

  getGoogleScriptToken() {
    const secretId = this.settings?.googleScriptToken;
    if (!secretId || !this.app.secretStorage) return "";
    return this.app.secretStorage.getSecret(secretId) || "";
  }

  async saveSettings() {
    const existing = (await this.loadData()) || {};
    const next = {
      ...existing,
      language: this.settings.language,
      googleScriptUrl: this.settings.googleScriptUrl || "",
      dailyNotesFolder: getDailyFolderPath(this.settings.dailyNotesFolder),
      dailyNoteTemplate: this.settings.dailyNoteTemplate
        ? normalizePath(this.settings.dailyNoteTemplate.trim())
        : "",
      availableCalendars: Array.isArray(this.settings.availableCalendars)
        ? this.settings.availableCalendars
        : [],
      monthCalendarIds: Array.isArray(this.settings.monthCalendarIds)
        ? this.settings.monthCalendarIds
        : null,
      scheduleCalendarIds: Array.isArray(this.settings.scheduleCalendarIds)
        ? this.settings.scheduleCalendarIds
        : null,
      calendarColors: this.settings.calendarColors || {},
      accentColor: this.settings.accentColor,
      overdueColor: this.settings.overdueColor,
    };
    if (this.app.secretStorage)
      next.googleScriptToken = this.settings.googleScriptToken || "";
    else delete next.googleScriptToken;
    delete next.calendarCache;
    if (
      existing.language === next.language &&
      existing.accentColor === next.accentColor &&
      existing.overdueColor === next.overdueColor &&
      existing.googleScriptUrl === next.googleScriptUrl &&
      existing.googleScriptToken === next.googleScriptToken &&
      existing.dailyNotesFolder === next.dailyNotesFolder &&
      existing.dailyNoteTemplate === next.dailyNoteTemplate &&
      JSON.stringify(existing.availableCalendars || []) ===
        JSON.stringify(next.availableCalendars) &&
      JSON.stringify(existing.monthCalendarIds ?? null) ===
        JSON.stringify(next.monthCalendarIds) &&
      JSON.stringify(existing.scheduleCalendarIds ?? null) ===
        JSON.stringify(next.scheduleCalendarIds) &&
      JSON.stringify(existing.calendarColors || {}) ===
        JSON.stringify(next.calendarColors) &&
      !Object.prototype.hasOwnProperty.call(existing, "calendarCache")
    )
      return;
    await this.saveData(next);
  }

  validateGoogleScriptUrl(value) {
    try {
      const url = new URL(String(value || "").trim());
      return (
        url.protocol === "https:" &&
        url.hostname === "script.google.com" &&
        !url.username &&
        !url.password &&
        /^\/macros\/s\/[A-Za-z0-9_-]+\/exec\/?$/.test(url.pathname) &&
        !url.search &&
        !url.hash
      );
    } catch (e) {
      return false;
    }
  }

  async callGoogleApi(payload) {
    const { googleScriptUrl } = this.settings;
    const googleScriptToken = this.getGoogleScriptToken();
    if (!googleScriptUrl || !googleScriptToken) {
      return { error: t("Не заданы настройки Google Apps Script") };
    }
    if (!this.validateGoogleScriptUrl(googleScriptUrl)) {
      return {
        error:
          t("Небезопасный URL. Используйте HTTPS URL Google Apps Script вида script.google.com/macros/s/.../exec."),
      };
    }
    if (googleScriptToken.length > 512) {
      return { error: t("Секретный токен имеет недопустимую длину.") };
    }

    const response = await requestUrl({
      url: googleScriptUrl,
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...payload, token: googleScriptToken }),
      throw: false,
    });

    if (response.status < 200 || response.status >= 300) {
      return { error: `Google Apps Script HTTP ${response.status}.` };
    }

    let data;
    try {
      data = response.json || JSON.parse(response.text || "null");
    } catch (e) {
      return { error: t("Google Apps Script вернул некорректный JSON.") };
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { error: t("Ответ Google Apps Script имеет неожиданный формат.") };
    }
    if (typeof data.error === "string") {
      const errors = {"Empty request": "Пустой запрос", "Invalid JSON": "Некорректный JSON", "SECRET_TOKEN is missing from Script Properties": "Не настроен SECRET_TOKEN в Script Properties", "Unknown action": "Неизвестное действие", "Internal script error": "Внутренняя ошибка скрипта", "Invalid year": "Некорректный год", "Invalid month": "Некорректный месяц", "Missing event data": "Не переданы данные события", "Calendar is required": "Не указан календарь", "Event title is required": "У события должно быть название", "Multiple calendars have this name. Refresh the calendar list in Daily Hub.": "Найдено несколько календарей с таким названием. Обновите список календарей в Daily Hub.", "Calendar not found. Refresh the calendar list in Daily Hub.": "Календарь не найден. Обновите список календарей в Daily Hub.", "Invalid event date or time": "Некорректная дата или время события", "Event end must be after start": "Окончание события должно быть позже начала", "Event to update not found in calendar": "Событие для обновления не найдено в календаре", "Event ID is required": "Не указан ID события", "Event not found": "Событие не найдено", "Task list or task ID is missing": "Не передан ID списка или задачи", "Task title is required": "У задачи должно быть название", "No Google Tasks lists available": "В Google Tasks нет ни одного списка задач", "Invalid task due date": "Некорректная дата выполнения задачи"};
      data.error = locale() === "ru" ? (errors[data.error] || data.error) : t(data.error);
    }
    return data;
  }

  async switchLeafToSourceMode() {
    const leaf = this.app.workspace.activeLeaf;
    if (!leaf) return;
    const viewState = leaf.getViewState();
    if (viewState.type === "markdown") {
      viewState.state = { ...viewState.state, mode: "source" };
      await leaf.setViewState(viewState);
    }
  }

  async openTodayNote() {
    const file = await this.ensureTodayNote();
    if (!file) return;

    await this.autoRolloverIfNeeded(file);
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(file, { state: { mode: "preview" } });
  }

  async ensureTodayNote() {
    const { folderPath, filePath } = getTodayInfo(
      this.settings.dailyNotesFolder,
    );

    const existingFile = this.app.vault.getAbstractFileByPath(filePath);
    if (existingFile) {
      if (existingFile instanceof TFile) return existingFile;

      new Notice(t("По пути ежедневной заметки находится не файл."));
      return null;
    }

    const templatePath = normalizePath(
      String(this.settings.dailyNoteTemplate || "").trim(),
    );

    if (!templatePath) {
      new Notice(
        t("Сначала выберите шаблон ежедневной заметки в настройках Daily Hub."),
      );
      return null;
    }

    const templateFile = this.app.vault.getAbstractFileByPath(templatePath);

    if (!(templateFile instanceof TFile) || templateFile.extension !== "md") {
      new Notice(`${locale() === "ru" ? "Шаблон не найден" : "Template not found"}: ${templatePath}`);
      return null;
    }

    const templateContent = await this.app.vault.read(templateFile);

    await this.ensureFolderExists(folderPath);

    return await this.app.vault.create(filePath, templateContent);
  }

  async ensureFolderExists(folderPath) {
    const parts = folderPath.split("/");
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(current)) {
        await this.app.vault.createFolder(current);
      }
    }
  }

  async autoRolloverIfNeeded(targetFile) {
    if (!isDailyNoteFile(targetFile, this.settings.dailyNotesFolder)) return;
    const { dateStr: todayDateStr } = getTodayInfo(
      this.settings.dailyNotesFolder,
    );

    if (targetFile.basename < todayDateStr) return;

    if (!(await this.app.vault.read(targetFile)).trim()) return;
    
    const data = (await this.loadData()) || {};
    data.rolledOverDates = data.rolledOverDates || {};

    if (data.rolledOverDates[targetFile.basename]) return;

    const allFiles = this.app.vault
      .getMarkdownFiles()
      .filter(
        (f) =>
          isDailyNoteFile(f, this.settings.dailyNotesFolder) &&
          f.basename < targetFile.basename,
      );
    if (allFiles.length === 0) {
      data.rolledOverDates[targetFile.basename] = true;
      await this.saveData(data);
      return;
    }

    allFiles.sort((a, b) => b.basename.localeCompare(a.basename));
    const prevFile = allFiles[0];

    const prevContent = await this.app.vault.read(prevFile);
    const prevParsed = parseNoteContent(prevContent);

    const unfinishedTasks = prevParsed.tasks.filter((t) => t.status !== "done");

    let movedCount = 0;
    if (unfinishedTasks.length > 0) {
      await this.app.vault.process(targetFile, (targetText) => {
        const targetParsed = parseNoteContent(targetText);
        const existingTitles = new Set(targetParsed.tasks.map((t) => t.title));

        for (const task of unfinishedTasks) {
          if (!existingTitles.has(task.title)) {
            targetParsed.tasks.push({
              ...task,
              checkChar: task.status === "to do" ? " " : "/",
            });
            movedCount++;
          }
        }
        return serializeNoteContent(targetParsed);
      });
    }

    data.rolledOverDates[targetFile.basename] = true;
    await this.saveData(data);

    if (movedCount > 0) {
      new Notice(
        `${locale() === "ru" ? "Перенесено незавершённых задач из" : "Unfinished tasks carried over from"} ${prevFile.basename}: ${movedCount}`,
      );
    }
  }
};
