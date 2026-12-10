---
title: "Privacy and license"
summary: "What Demiurge sends, what it never collects, and the terms of your Demiurge license."
read_when:
  - You want to know what data leaves your Mac
  - You want to turn off usage sharing or ask for your data to be deleted
  - You want to know the license terms
---

Your agents' work stays on your Mac. Demiurge does not collect your conversations, prompts, code, project names, file names or file contents. It does not collect any model account, sign-in, API key or quota.

This page summarizes the [Privacy Policy](https://taiwansi.org/demiurge/privacy) and the [Terms of Use](https://taiwansi.org/demiurge/terms). If anything here differs from them, they win.

## Signing in for your license

The first time you open Demiurge, you sign in with a Google account to get your Demiurge license. You cannot use Demiurge without it. This sign-in is for the Demiurge license only. It is not a model account: you still sign in to each agent CLI with your own account, and your own subscriptions pay for model use.

You sign in in your browser, on Google's own page. For the license, Demiurge asks Google only for the openid and email scopes, so it receives only your Google account's stable ID and your email address. Demiurge never sees your Google password and cannot access any other Google data. It discards the tokens Google returns as soon as it has used them for your license.

## What is always sent

While you use Demiurge, it sends:

- your Google account ID and email address, when you sign in for your license;
- a random installation ID, created the first time you open Demiurge (it is not read from your Mac);
- the dates you open Demiurge (your Mac's local date, one record per day);
- the Demiurge version.

The license server also records a random ID for your account, your plan (currently always Early access), when your account and each installation first and last reached the server, and whether each daily record included usage data.

## What is sent only when sharing is on

When **Share usage data with the developer** is on (it is on by default), each daily record also includes:

- how many minutes Demiurge ran that day;
- how many agents you started;
- how often each CLI was started (Claude Code, Codex, Antigravity, pi and Hermes);
- how often each of Demiurge's 11 pages was opened: Flow, Workbench overview, Members, Task board, Inbox, Organization, Campus, Glossary, Ledger, New chat and Settings.

These are counts only. They contain nothing from inside those pages.

To turn sharing off, go to **Settings → License & privacy**. Turning it off does not change what Demiurge can do. Demiurge stops counting and deletes usage not yet sent.

## What the server does not keep

The license server does not store or log your IP address, your browser or device information or the raw requests. It runs on Cloudflare, which processes connection data such as IP addresses to deliver requests to it.

While your agents work, each CLI sends prompts and the file contents it needs to its own provider, under that provider's terms. None of this passes through Demiurge's server.

Phone notifications are off by default.

## Why it is used

The data is used to issue your Demiurge license and renew it when you are online, and to count how many people use Demiurge and how often. If you share usage data, it also shows how much Demiurge is used and which features, so it can be improved. The [Privacy Policy](https://taiwansi.org/demiurge/privacy) lists every purpose.

## How long data is kept

- **Daily records:** 12 months, then deleted automatically.
- **Account records and installation records:** until you ask for them to be deleted.

## Sending, renewal and offline use

Demiurge sends the daily records not yet sent each time it starts and every 24 hours after that. If sending fails, it tries again an hour later.

Each license lasts 30 days and renews automatically when Demiurge reaches the license server. While you are offline, unsent daily records wait on your Mac for at most 30 days; older ones are dropped.

## What stays on your Mac

Demiurge keeps on your Mac:

- the license (with the random account ID, your email, your plan, the installation ID, and when it was issued and when it expires);
- the installation ID;
- your choice for **Share usage data with the developer**;
- the daily records not yet sent and those sent last.

**Settings → License & privacy → See what was sent** shows those daily records exactly as they go to the server. **Sign out** removes the license and both the unsent and the last-sent records from this Mac.

## Seeing and deleting your data

Email [wallyliu0108@gmail.com](mailto:wallyliu0108@gmail.com) and include the Google account email you signed in with for your Demiurge license. Requests are handled by hand for now.

When your data is deleted, your account record, installation records and daily records are removed from the server, and your license is no longer renewed. A license already on your Mac expires within 30 days at most.

## License terms

Demiurge is not open source. Use is licensed per Google account: you sign in to get a Demiurge license.

- During early access, you may download, install and use Demiurge free of charge, for personal or work purposes. Pricing may change later.
- Model usage is billed by your own subscriptions. Demiurge calls third-party CLIs and services that you install yourself; their own terms apply, and any charges are between you and those services.
- The Terms of Use list what you may not do with Demiurge, such as redistributing it, modifying it or reverse engineering it, except where the law expressly permits.
- Demiurge is provided "as is", without warranty of any kind.

Read the full [Terms of Use](https://taiwansi.org/demiurge/terms).
