export function PrivacyContact() {
  const email = import.meta.env.VITE_CONTACT_EMAIL;
  return <main className="min-h-dvh bg-page text-ink px-5 py-10">
    <article className="mx-auto max-w-2xl space-y-5">
      <a className="underline" href="#">Back to WageWise</a>
      <h1 className="font-serif text-3xl">Privacy and contact</h1>
      <p>Evaluation preview. WageWise UK is independent of the government and provides general information, not financial advice.</p>
      <h2 className="font-medium text-xl">When you ask a question</h2>
      <p>Do not enter names, National Insurance numbers or other identifying details. Your question, selected nation and up to six earlier questions go to our server. Anthropic receives the question and GOV.UK passages to draft an answer. For follow-ups, Anthropic may also receive earlier questions to understand what you mean.</p>
      <p>Your conversation stays in this tab until you refresh or start a new one. Some answer drafts can be cached temporarily in server memory. Cloudflare Turnstile processes browser verification signals when you submit a question.</p>
      <h2 className="font-medium text-xl">Budget and storage</h2>
      <p>The budget calculator sends the amounts you enter to our server for the calculation. It does not send them to Anthropic. WageWise keeps no account-linked budget or question history. Your browser saves your theme preference in local storage.</p>
      <p>Application logs record request identifiers, route names and outcomes. The database stores guidance and aggregate model-spend counters. Provider retention periods for Render, Neon, Anthropic and Cloudflare are TO CONFIRM.</p>
      <h2 className="font-medium text-xl">Contact</h2>
      {email ? <p>For feedback or privacy questions, email <a className="underline" href={`mailto:${email}`}>{email}</a>. Please leave financial details out of your message.</p>
        : <p>Monitored contact address: TO CONFIRM before launch.</p>}
    </article>
  </main>;
}
