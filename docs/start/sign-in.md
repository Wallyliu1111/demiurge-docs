---
title: "Sign in and your license"
summary: "Sign in with Google to activate your free Demiurge early-access license. The license is not a model account."
read_when:
  - You open Demiurge for the first time and see the license sign-in page
  - Your Demiurge license has expired
  - You want to know what the license sends and how to sign out
---

Demiurge needs a license to work. You activate the license by signing in with a Google account. The license is for Demiurge only: model usage is still billed by your own plan with each provider.

<Note>
This license is not a model account. You still sign in to your agent CLIs with your own accounts, and your own subscriptions pay for model use. Demiurge never handles your model accounts or keys.
</Note>

## Activate your license with Google

<Steps>
  <Step title="Open Demiurge">
    The first time Demiurge opens, it shows the sign-in page: **Sign in with Google to activate your free early-access license.**
  </Step>
  <Step title="Click Sign in with Google">
    Your browser opens Google's own sign-in page for your Demiurge license. Demiurge shows **Finish signing in in your browser.** and a **Cancel** button.
  </Step>
  <Step title="Finish in your browser">
    When you are signed in, the browser page says you can close the tab and return to Demiurge.
  </Step>
  <Step title="Choose whether to share usage data">
    Demiurge asks whether to **Share usage data with the developer**. It is on by default. Click **Continue**. You can change it any time in **Settings → License & privacy**.
  </Step>
</Steps>

After you sign in, the same window is ready to use, with no restart. If you do not have a Main Agent yet, Demiurge asks you to set one up next; see [Your first project](/start/first-project).

To issue your license, Demiurge asks Google only for the `openid` and `email` scopes, so it receives only your Google account's stable ID and your email address. It never sees your Google password, and it discards the tokens Google returns as soon as it has used them.

## If sign-in fails

The sign-in page shows the reason and a **Try again** button. For example:

- **Sign-in was cancelled.**
- **Sign-in was not finished within 5 minutes.**
- **Cannot reach the license server. Check your connection and try again.**

## How the license stays active

- Each license lasts 30 days and renews automatically each day you are online.
- If it expires, Demiurge shows **Your license has expired. Connect to the internet and sign in again.**
- Without a license, Demiurge does not start agents or do any work for them. Terminal agents still running in the background from an earlier session keep running, but Demiurge does nothing for them until you sign in.

To keep your license active, Demiurge always sends your Google account, an installation ID, the days you open Demiurge, and the app version.

## Settings → License & privacy

This settings page shows your license and what Demiurge sends:

- **Google account**: the account your Demiurge license is issued to.
- **Plan**: Early access (free).
- **License expires**: the date your license runs out. It renews automatically each day you are online.
- **Share usage data with the developer**: on by default. When on, the daily check-in also carries how long Demiurge ran that day, how many agents you started, how often each CLI was used and which pages you opened. It never includes conversations, project names, file contents or any model account. Turning it off stops counting and deletes usage not yet sent.
- **See what was sent**: lists the daily records not sent yet and the ones sent last, exactly as they go to the server.
- **Sign out**: removes the Demiurge license and unsent records from this Mac. You need to sign in with Google again to use Demiurge. Your projects and agents are not affected.

## Free during early access

Demiurge is not open source; use is licensed per Google account. Free during early access. Pricing may change later. Model usage is billed by your own Claude, OpenAI or Google subscription.

For what is kept, for how long, and how to ask for deletion, see [Privacy and license](/help/privacy-and-license), the [Privacy Policy](https://taiwansi.org/demiurge/privacy) and the [Terms of Use](https://taiwansi.org/demiurge/terms).
