---
title: "Install"
summary: "Download Demiurge from GitHub Releases, move it to Applications and activate your free early-access license."
read_when:
  - You are installing Demiurge for the first time
  - You want to check what your Mac needs
---

Demiurge is a Mac app. You download it from the project's GitHub Releases page.

## Before you start

- A Mac with Apple silicon (M1 or later) running macOS 12 Monterey or later.
- A Google account, to activate your free Demiurge early-access license.
- At least one of these agent CLIs, installed and signed in with your own account:
  - [Claude Code](/clis/claude-code) (`claude`)
  - [Codex](/clis/codex) (`codex`)
  - [Antigravity](/clis/antigravity) (`agy`)
  - [Hermes](/clis/hermes) (`hermes`)
  - [pi](/clis/pi) (`pi`)

Model usage is billed by your own plan with each provider; Demiurge never handles your model accounts or keys.

## Install Demiurge

<Steps>
  <Step title="Download the disk image">
    Download `Demiurge-<version>-mac-arm64.dmg` from [Releases](https://github.com/Wallyliu1111/Demiurge/releases/latest). A `.sha256` file on the same page lets you check the download:

    ```sh
    shasum -a 256 ~/Downloads/Demiurge-*-mac-arm64.dmg
    ```

    The hash it prints should match the one in the `.sha256` file.
  </Step>
  <Step title="Move Demiurge to Applications">
    Open the disk image and drag Demiurge onto Applications.
  </Step>
  <Step title="Activate your license">
    When Demiurge opens for the first time, click **Sign in with Google** to activate your free early-access license, then finish signing in in your browser. Demiurge then asks whether to **Share usage data with the developer**; click **Continue**. See [Sign in and your license](/start/sign-in).
  </Step>
  <Step title="Sign in to your agent CLIs">
    If you have not yet, sign in to your agent CLIs with your own accounts.
  </Step>
</Steps>

Demiurge is notarized by Apple, so the first launch needs no Open Anyway step.

## Language

The interface follows your Mac's language (English or Traditional Chinese). You can change it in Settings; the new language takes effect after Demiurge restarts.

## Next

<Columns>
  <Card title="Sign in and your license" href="/start/sign-in" icon="key-round">
    What the sign-in page does, and what the license sends.
  </Card>
  <Card title="Your first project" href="/start/first-project" icon="folder-open">
    Set up your Main Agent and start a project.
  </Card>
</Columns>
