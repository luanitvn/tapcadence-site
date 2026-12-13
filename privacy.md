---
title: Privacy policy
description: How the Tapcadence app for Android and this website handle your data.
---

# Tapcadence privacy policy

**Effective date:** 13 December 2026

Tapcadence is a tap automation tool for Android that you control: you place the points, set the timing and press play. This policy explains, in plain words, what the app does with data. "We" and "us" mean JC Studio, the developer of Tapcadence.

## In short

- There is no account and no Tapcadence server. Your scenarios, schedules, Tap test results and settings are stored on your phone.
- The Accessibility service is used only to perform the taps, swipes and paths you set up. It never reads or records what is on your screen.
- To help fix bugs, the app sends anonymous crash and usage reports to Google (Firebase Crashlytics and Google Analytics for Firebase). They never include your scenarios, tap positions or the names of other apps.
- No ads, no in-app purchases, no advertising ID. We do not sell your data or share it for advertising.

## The Accessibility service

Tapcadence uses Android's Accessibility service to tap for you. Before you turn it on, the app shows a screen that explains what the service does and asks for your consent. You can turn the service off at any time in Android settings.

The service:

- performs the taps, swipes and paths you set up;
- shows floating controls over other apps;
- listens for Volume − so you can pause or stop a run.

The service never:

- reads or records what is on your screen (it is set up so that Android does not give it the content of windows);
- reads your messages, contacts or passwords;
- sends your screen or your scenarios off your phone.

Tapcadence does not watch which app is open and does not start a scenario by itself when an app opens. A scenario runs only when you press play or when a schedule you set starts it.

## Data on your phone

Tapcadence stores, in its private storage on your phone:

| Data | Why |
| --- | --- |
| Your scenarios: name, steps, tap positions, paths you draw, timing, Humanize level, pins | To run and edit them |
| Your schedules: scenario, time, days, Stop after | To start a scenario at the time you set |
| Tap test results | To show your best results |
| Settings: theme, language, controls, overlay, notifications, and whether you accepted the Accessibility screen | To remember your choices |

None of this is sent to us. If you uninstall Tapcadence, Android deletes this data from your phone.

**Android backup.** If you turn on backup to your Google account in Android settings, Android may include your scenarios, schedules and settings in that backup and restore them on a new phone, or copy them during a phone-to-phone transfer. The backup is stored and handled by Google under your Google account; we cannot see it. You can turn backup off or delete it in Android settings.

**Files you export.** Backup & restore in Settings can save all your scenarios and schedules to a `.tapcadence.json` file. The file goes only where you choose with Android's file picker, and leaves your phone only if you move or share it yourself. It is a plain text file, so keep it like any other personal file. Import reads only the file you pick.

## Crash reports and usage statistics

Tapcadence uses two Firebase services from Google to keep the app working well. Neither receives your scenarios, schedules, tap positions, paths, scenario names or the names of other apps.

| Service | What it receives | How long it is kept |
| --- | --- | --- |
| Firebase Crashlytics | When the app crashes or stops responding (ANR): information such as the stack trace, device model, Android version, app version, a Crashlytics installation ID and the recent automatic Analytics events listed below (breadcrumbs). Tapcadence adds no custom keys or logs to crash reports. | Crash reports are deleted starting 90 days after they are sent. |
| Google Analytics for Firebase | Automatic events only (such as first open, session start, screen view and app update), an app-instance ID, device model, Android version, app version and an approximate region that Google derives from your IP address. Tapcadence adds no custom events. | Event-level data is deleted after 2 months. Aggregated reports, which do not identify an installation, are kept longer. |

The advertising ID permission is removed from the app. Collection of the advertising ID and Android ID is turned off, and ad personalization, ad storage and ad user data are turned off in Analytics. Google processes this data under the Firebase privacy and security terms. We use it only to find and fix bugs and to understand, in total, how the app is used.

## Permissions

| Permission | Why Tapcadence needs it |
| --- | --- |
| Accessibility service (`BIND_ACCESSIBILITY_SERVICE`) | To perform your taps, swipes and paths, show the floating controls and listen for Volume −. Only after you agree and turn it on yourself. |
| `POST_NOTIFICATIONS` (optional) | To show a notification with a Stop button while a scenario runs, and to tell you when a scheduled run was skipped. Tapcadence works without it. |
| `INTERNET`, `ACCESS_NETWORK_STATE` | To send the crash reports and usage statistics above, and to check whether a connection is available. |

Tapcadence does not ask for your location, camera, microphone, contacts, files, or the list of apps on your phone.

## What we never do

- No ads and no in-app purchases.
- We do not sell your data or share it for advertising.
- Tapcadence has no network code of its own beyond the Google services named on this page.
- We cannot see your scenarios, because they never reach us.

## Deleting your data

- In the app: delete a scenario or a schedule from the Library or the Schedules screen.
- In Android settings: Apps › Tapcadence › Storage › Clear storage deletes everything Tapcadence stored on your phone. Uninstalling Tapcadence does the same.
- Android backup: manage or delete it in Android settings or in your Google account.
- Exported files: delete them like any other file.
- Firebase data: crash reports and usage statistics are deleted automatically after the periods in the table above. Clear storage or uninstalling Tapcadence also resets the Crashlytics installation ID and the Analytics app-instance ID; reports sent after that use new IDs that are not linked to the old ones. Questions? Email [luan91.official@gmail.com](mailto:luan91.official@gmail.com).

## Children

Tapcadence is not directed at children under 13. We do not knowingly collect data from children.

## This website

This site is hosted on GitHub Pages. It uses no cookies and no analytics. GitHub may log technical data such as your IP address when it serves the pages, under GitHub's privacy statement.

## Changes and contact

If this policy changes, we will update this page and its effective date. If a change affects what data leaves your phone, we will also mention it in the app's release notes.

Questions or requests: [luan91.official@gmail.com](mailto:luan91.official@gmail.com).

[Home](./) · [Terms](terms) · [Support](support)
