---
title: "Updating and uninstalling"
summary: "Update Demiurge by replacing the app, find where your data is, choose what happens to agents when you quit, and remove Demiurge."
read_when:
  - A new Demiurge release is out
  - You want to know where Demiurge keeps your data
  - You want to remove Demiurge from your Mac
---

## Update

Download the new release from [GitHub Releases](https://github.com/Wallyliu1111/Demiurge/releases) and replace `Demiurge.app` in Applications. Your agents and data stay.

What changed in each version is in the [release notes](/releases/v0.1.18).

## When you quit

When you quit Demiurge, your agents can keep running in the background; when you open it again, it reconnects to them.

You choose this in **Settings → Startup & quit**, under **When closing the app**:

- **Keep agents running in the background** (the default)
- **Stop all agents too**

With **Ask before closing the app** on (the default), Demiurge asks each time you quit while agents are running: **Keep agents running and quit**, **Stop all and quit** or **Cancel**. Tick **Do not ask again** to stop the question. If some agents cannot stay in the background, Demiurge still asks once before closing.

## Where your data is

- The app's database and settings are in `~/Library/Application Support/Demiurge/`.
- Your agents' identities, skills and cloned projects are in `~/Demiurge/`.

## Uninstall

Move `Demiurge.app` to the Trash. To remove your data too, delete the two folders above.

<Warning>
The two folders hold the records of all your agents and cannot be recovered.
</Warning>

Removing the app does not remove what the license server keeps about your account. To see or delete that data, follow the [Privacy Policy](https://taiwansi.org/demiurge/privacy).
