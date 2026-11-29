type Widget = {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};
declare global { interface Window { turnstile?: Widget } }

let loading: Promise<Widget> | undefined;
function loadWidget(): Promise<Widget> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) loading = new Promise<Widget>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => { script.remove(); reject(new Error("Verification could not load. Please try again.")); };
    const timer = window.setTimeout(fail, 12000);
    script.onload = () => {
      clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else fail();
    };
    script.onerror = () => { clearTimeout(timer); fail(); };
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    document.head.append(script);
  }).catch(error => { loading = undefined; throw error; });
  return loading;
}

export async function chatBotToken(): Promise<string | undefined> {
  const key = import.meta.env.VITE_TURNSTILE_SITE_KEY;
  if (!key) {
    if (import.meta.env.PROD) throw new Error("Chat verification is unavailable.");
    return undefined;
  }
  const widget = await loadWidget();
  return new Promise((resolve, reject) => {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("aria-label", "Verify before asking");
    const holder = document.createElement("div");
    const cancel = document.createElement("button");
    cancel.textContent = "Cancel verification";
    dialog.append(holder, cancel);
    document.body.append(dialog);
    let id: string | undefined;
    const finish = (token?: string) => {
      clearTimeout(timer);
      if (id !== undefined) widget.remove(id);
      dialog.close();
      dialog.remove();
      if (token) resolve(token);
      else reject(new Error("Verification did not complete. Please try again."));
    };
    const timer = window.setTimeout(() => finish(), 120000);
    cancel.onclick = () => finish();
    dialog.oncancel = event => { event.preventDefault(); finish(); };
    try {
      dialog.showModal();
      id = widget.render(holder, { sitekey: key, action: "chat", callback: finish,
        "error-callback": () => finish(), "expired-callback": () => finish() });
    } catch { finish(); }
  });
}
