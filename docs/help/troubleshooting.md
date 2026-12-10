---
title: "Troubleshooting"
summary: "Fixes for sign-in problems, agents that do not start, and agents waiting on a screen."
read_when:
  - Sign-in for your Demiurge license does not finish
  - An agent does not start or seems stuck
  - Demiurge shows an error you do not recognize
---

## Signing in

Signing in with Google activates your Demiurge license; it is not a model account. You finish the sign-in in your browser. If it fails, Demiurge goes back to the sign-in page, shows the reason and offers **Try again**.

| Message | What to do |
| --- | --- |
| Sign-in was not finished within 5 minutes. | Click **Try again** and finish signing in in your browser. |
| Sign-in was cancelled. | Click **Try again**. |
| Google sign-in did not succeed. | Click **Try again** to sign in for your license again. |
| The browser could not be opened. | Check your default browser, then click **Try again**. |
| Cannot reach the license server. Check your connection and try again. | Check your internet connection, then click **Try again**. |
| The license server refused this account. | [Contact us](/help/feedback) with the email you used to sign in for your license. |
| Your license has expired. Connect to the internet and sign in again. | Connect to the internet and sign in again. The license renews automatically when Demiurge reaches the license server. |

## Nothing happens before you sign in

Without a license, Demiurge does not start agents or do any work for them. After you sign in, the same window is ready to use; you do not need to restart.

Until you sign in, terminal agents still running in the background from an earlier session keep running, but Demiurge does nothing for them.

## Execution Agents do not start in a new project

Demiurge does not start Execution Agents until you trust the project's folder. Click **Trust this folder** at the top of the project's flow page. Every project in the same folder counts as trusted.

## An agent is waiting on a screen in its terminal

Demiurge answers some CLI screens for your agents, such as folder trust screens it recognizes. For a screen it does not recognize, it does not answer; it sends you a macOS notification instead.

If an agent stays on a screen Demiurge does not recognize for a while, Demiurge reminds you: **The terminal may be waiting for you. Open the terminal to check**. Click **Open terminal** and answer in the agent's terminal.

## A Claude Code agent stopped on an API error

Demiurge retries after 30 seconds, 2 minutes and 5 minutes. It notifies you only if all three retries fail. This needs v0.1.18 or later.

## A Claude Code agent stays busy after Esc

From v0.1.18, Demiurge checks the screen 2 seconds after you press Esc and marks the agent idle once its turn has stopped. If you use an older version, [update Demiurge](/start/updating).

## "pi not found" or pi lists no models

- **pi not found:** install pi. See [pi](/clis/pi).
- **pi listed no models:** the account may not be signed in to any provider yet. Run `pi auth login <provider>` in a terminal.

## A Hermes agent shows a sign-in card

The agent's Hermes profile has no sign-in for its provider. In a terminal, run `hermes auth add <provider>` and sign in as it asks. Demiurge's Hermes profiles share your own Hermes sign-in. See [Hermes](/clis/hermes).

## The interface language did not change

A new interface language takes effect after Demiurge restarts. Quit Demiurge and open it again.

## macOS warns when you open Demiurge

Releases from v0.1.18 on are notarized by Apple, so the first launch needs no Open Anyway step. If you see a warning, make sure you downloaded Demiurge from [GitHub Releases](https://github.com/Wallyliu1111/Demiurge/releases/latest). To check the download, compare it with the `.sha256` file on the same page:

```sh
shasum -a 256 ~/Downloads/Demiurge-*-mac-arm64.dmg
```

## Still stuck?

Report it on GitHub or ask on Discord. See [Feedback and security](/help/feedback).
