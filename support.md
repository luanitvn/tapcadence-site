---
title: Support
description: Help with Tapcadence, the tap automation tool for Android.
---

# Tapcadence support

Email [luan91.official@gmail.com](mailto:luan91.official@gmail.com). In the app, Settings › Contact by email opens your email app with the app version, phone model and Android version in the subject. Please tell us what you expected and what happened instead.

The app also has answers in Settings › Help & troubleshooting.

## The service turns off by itself

Android can stop apps in the background to save battery, and some phones turn the service off when Tapcadence is updated. Turn it on again in Accessibility settings, then let Tapcadence run in the background:

- **Xiaomi:** App info › turn on Autostart, then Battery saver › No restrictions
- **Samsung:** Battery › Background usage limits › Never sleeping apps
- **Oppo:** App info › Battery usage › Allow background activity

## Taps don't register in some apps

Some apps and secure screens ignore gestures from accessibility services. Try a longer press time or a slower interval.

## Schedules didn't run

Schedules start only while the Accessibility service is on and the phone is unlocked. Check the service first, then the battery steps above. If you allow notifications, Tapcadence tells you when a scheduled run was skipped and why.

## How do I stop quickly?

Press Volume − to pause and hold it to stop (you can change this in Settings › Volume key & defaults), tap Stop in the notification, or tap the square on the control bar.

## Moving to a new phone

Settings › Backup & restore › Export saves all scenarios and schedules to a `.tapcadence.json` file you choose. On the new phone, Import adds them; nothing is replaced. If Android backup to your Google account is on, Android may also restore them for you.

## Deleting your data

Delete a scenario or a schedule in the app, or use Android settings › Apps › Tapcadence › Storage › Clear storage to delete everything. Anonymous crash reports and usage statistics are deleted automatically after a set period, and Clear storage or uninstalling gives the app new anonymous IDs that are not linked to the old ones. For questions, email us. Details are in the [Privacy policy](privacy).

## Why does Tapcadence need the Accessibility service?

Only to perform the taps, swipes and paths you set up, to show its floating controls over other apps, and to listen for Volume − so you can pause a run. It never reads or records what is on your screen.

[Home](./) · [Privacy](privacy) · [Terms](terms)
