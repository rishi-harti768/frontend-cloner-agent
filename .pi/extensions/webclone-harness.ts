import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  // Trigger /webclone on startup if the session is empty
  pi.on("session_start", (event, ctx) => {
    if (
      (event.reason === "startup" || event.reason === "new") &&
      ctx.sessionManager.getEntries().length === 0
    ) {
      // Trigger the webclone prompt automatically
      pi.sendUserMessage("/webclone");
    }
  });

  // Lock the user into the current session/thread
  pi.on("session_before_switch", (_event, ctx) => {
    ctx.ui.notify("Action blocked: You are locked into WebClone-Pi.", "error");
    return { cancel: true };
  });

  pi.on("session_before_fork", (_event, ctx) => {
    ctx.ui.notify("Action blocked: You are locked into WebClone-Pi.", "error");
    return { cancel: true };
  });

  pi.on("session_before_tree", (_event, ctx) => {
    ctx.ui.notify("Action blocked: You are locked into WebClone-Pi.", "error");
    return { cancel: true };
  });
}
