---
title: "FAQ"
summary: "Short answers to common questions about Demiurge, its license and the agent CLIs."
read_when:
  - You have a quick question before or after you install Demiurge
---

<AccordionGroup>
  <Accordion title="Is Demiurge free?">
    Demiurge is free during early access. Pricing may change later. Model usage is billed by your own plan with each provider.
  </Accordion>
  <Accordion title="Is the Google sign-in for the Demiurge license a model account?">
    No. Signing in with Google activates your Demiurge license and nothing else. You still sign in to each agent CLI with your own account, and your own subscriptions pay for model use. See [Privacy and license](/help/privacy-and-license).
  </Accordion>
  <Accordion title="Which agent CLIs does Demiurge work with?">
    [Claude Code](/clis/claude-code), [Codex](/clis/codex), [Antigravity](/clis/antigravity), [Hermes](/clis/hermes) and [pi](/clis/pi). You need at least one of them, installed and signed in with your own account.
  </Accordion>
  <Accordion title="Does Demiurge see my code, prompts or API keys?">
    No. Demiurge does not collect your conversations, prompts, code, project names, file names or file contents, and it never handles your model accounts or keys. While your agents work, each CLI sends prompts and the file contents it needs to its own provider, under that provider's terms.
  </Accordion>
  <Accordion title="Which Macs does Demiurge run on?">
    A Mac with Apple silicon (M1 or later) running macOS 12 Monterey or later.
  </Accordion>
  <Accordion title="Can I use Demiurge in English?">
    Yes. The interface follows your Mac's language (English or Traditional Chinese). You can change it in Settings; the new language takes effect after Demiurge restarts.
  </Accordion>
  <Accordion title="What happens to my agents when I quit Demiurge?">
    Your agents can keep running in the background, and Demiurge reconnects to them when you open it again. In **Settings → Startup & quit**, **When closing the app** offers **Keep agents running in the background** (the default) or **Stop all agents too**. **Ask before closing the app** is on by default, so Demiurge asks each time until you turn it off.
  </Accordion>
  <Accordion title="Does Demiurge need the internet?">
    You sign in once, in your browser, to get your Demiurge license. Each license lasts 30 days and renews automatically when Demiurge reaches the license server. If it expires, connect to the internet and sign in again.
  </Accordion>
  <Accordion title="Can an Execution Agent delete files outside its project?">
    The delete guard is on by default. It blocks an Execution Agent's recursive deletes, such as `rm -rf`, outside its working folders: the project folder it was sent to and its own folder. It works with all five CLIs, and also while Demiurge is closed and agents keep running in the background. It does not cover Execution Agents that run in native mode, and it cannot catch every deliberate workaround. You can change it in **Settings → Execution Agent permissions**.
  </Accordion>
  <Accordion title="Is Demiurge open source?">
    No. Demiurge's source code is not public, so there are no pull requests. You can still report bugs and request features; see [Feedback and security](/help/feedback).
  </Accordion>
  <Accordion title="Is Demiurge affiliated with Anthropic, OpenAI or Google?">
    No. Claude Code, Codex, Antigravity, Hermes and pi are the products and trademarks of their owners. The Google sign-in only activates your Demiurge license.
  </Accordion>
</AccordionGroup>
