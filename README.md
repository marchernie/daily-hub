# Daily Hub

English | [Русский](README.ru.md)

Daily Hub is an Obsidian plugin for daily planning. It brings Google Calendar events, Google Tasks, Markdown tasks, habits, and daily reflections together in a single daily note dashboard.

## Features

- Planning dashboard embedded in daily notes.
- Google Calendar month view and detailed daily schedule.
- Independent calendar selection for the month view and schedule.
- Per-calendar color customization.
- Google Tasks integration.
- Markdown task management with priorities, statuses, and due dates.
- Habit tracking and daily reflections.
- Device-local calendar data cache.
- Google Apps Script token storage through Obsidian SecretStorage.
- English and Russian interface languages.

## Requirements

- Obsidian **1.11.4** or later.
- A deployed Google Apps Script web app for Google Calendar and Google Tasks integration.
- Server-side token validation in Google Apps Script for every protected operation.

## Installation

### BRAT (beta testing)

1. Install and enable BRAT in Obsidian.
2. Open BRAT settings and select **Add Beta plugin**.
3. Enter `https://github.com/marchernie/daily-hub`.
4. Install and enable Daily Hub.

A public repository does not require a GitHub token in BRAT.

### Manual installation

1. Create the folder `.obsidian/plugins/daily-hub/` in your vault.
2. Copy [main.js](main.js), [manifest.json](manifest.json), and [styles.css](styles.css) into that folder.
3. Restart Obsidian and enable Daily Hub under Community plugins.

## Google Apps Script setup

1. Create a project at [Google Apps Script](https://script.google.com/).
2. Copy the contents of [google-apps-script.js](google-apps-script.js) into `Code.gs` and save the project.
3. Under **Services**, add Google Tasks API v1.
4. Under **Project settings → Script properties**, create a property named `SECRET_TOKEN` and set your own secret token.
5. Select **Deploy → New deployment → Web app**.
6. Set **Execute as: Me** and access to **Anyone**.
7. Deploy the web app, grant the required permissions, and copy the URL ending in `/exec`.
8. Open **Settings → Daily Hub → Integrations**, enter the URL, and configure the secret token through SecretStorage.

The token value is stored in SecretStorage, while the plugin settings contain only the secret ID. Configure the token separately on each device.

When updating the script, replace the contents of `Code.gs` and create a new version of the existing deployment through **Deploy → Manage deployments** to retain the same `/exec` URL.

**Security:** SecretStorage protects the token at rest in Obsidian, but does not replace server-side authentication. Do not publish your token. Make sure the script validates the token for every protected operation and validates incoming parameters.

## Calendar settings

In **Settings → Daily Hub → Integrations**, use **Refresh calendar list** to load the calendars available to the connected Google account. Selections are stored by calendar ID, so calendars with identical names remain distinct.

- **Month** controls which calendars appear in the month grid.
- **Schedule** independently controls which calendars appear in the detailed daily schedule.

A calendar can be enabled in one view and disabled in the other.

After adding or removing calendars in Google, refresh the list in Daily Hub. Newly discovered calendars are not automatically added to existing selections.

## Google Tasks behavior

Daily Hub reads tasks from all Google Tasks lists available to the connected account.

**New tasks created from the Daily Hub day view are added to the first list returned by the Google Tasks API.** The current version does not provide a destination list selector. Existing tasks are updated in their original list using its ID.

## Daily note location and template

Daily notes are stored in the `Daily Notes` folder by default. Change it in **Settings → Daily Hub → General**.

Filenames use the `YYYY-MM-DD.md` format. Changing the folder setting does not move existing notes.

Copy the [English template](daily-note-template.md) or [Russian template](daily-note-template.ru.md) into your vault and select the file under **General → Daily note template**. No template is embedded in the plugin.

Keep the task section heading `Daily tasks` or `Задачи дня` so the plugin can recognize it.

### Interface language

In General, choose System, English, or Russian. Disable and re-enable the plugin to refresh the command name. Existing notes are not translated automatically.

### Habits

Habits are defined as boolean note properties with the `habit_` prefix. The part of the property name after the prefix is displayed unchanged in the interface.

You can add, remove, and rename habits in your template properties. If needed, rename properties manually in existing notes while preserving their values.

## Appearance

In **Settings → Daily Hub → Appearance**, you can change the main accent color, the overdue task color, and individual calendar colors. If no custom calendar color is set, the color returned by Google Calendar is used.

## Compatibility

- Minimum Obsidian version: **1.11.4**.
- Designed for desktop and mobile devices.

## Privacy

- Google Calendar and Google Tasks data are requested through the Google Apps Script web app URL you configure.
- Calendar cache is stored locally on each device and is not written to the plugin's synced settings data.
- The plugin does not include built-in Google credentials or a shared token.

## Reporting issues

When reporting a problem, include your Obsidian version, operating system, plugin version, reproduction steps, and relevant console error text.

Remove tokens, private URLs, and personal data before sharing logs.

Report problems in [Issues](https://github.com/marchernie/daily-hub/issues).

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and updates.

## License

MIT. See [LICENSE](LICENSE).
