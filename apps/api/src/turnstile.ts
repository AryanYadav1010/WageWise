export async function verifyBotCheck(secret: string, token: string, hostnames: string[], send = fetch): Promise<boolean> {
  try {
    const response = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true && result.action === "chat" && hostnames.includes(result.hostname);
  } catch {
    return false;
  }
}
