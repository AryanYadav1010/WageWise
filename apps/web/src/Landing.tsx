import { ArrowRight } from "lucide-react";

export function Landing() {
  return <main className="min-h-dvh bg-page text-ink">
    <div className="max-w-4xl mx-auto px-6 sm:px-12 py-10 sm:py-16">
      <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/15 pb-5">
        <span className="font-medium text-accent">Evaluation preview</span>
        <span className="text-sm">Portfolio project by Aryan Yadav · <a className="underline" href="https://github.com/AryanYadav1010/WageWise">GitHub</a></span>
      </header>
      <section className="py-12 sm:py-16 max-w-2xl">
        <h1 className="font-serif text-5xl sm:text-7xl tracking-tight">WageWise UK</h1>
        <p className="mt-6 text-xl leading-relaxed">Understand UK tax codes, Income Tax and National Insurance, or work out what you have left until payday.</p>
        <p className="mt-4 leading-relaxed text-muted">Answers are generated from approved GOV.UK guidance and can contain mistakes. Check the linked source.</p>
        <div className="mt-8 flex items-center flex-wrap gap-5">
          <a href="#preview" className="inline-flex items-center gap-3 rounded-lg bg-accent text-on-accent font-medium px-5 py-3">Open the preview <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="underline" href="https://www.gov.uk/browse/tax">Read official tax guidance on GOV.UK</a>
        </div>
      </section>
      <div className="grid sm:grid-cols-2 gap-8 border-y border-ink/15 py-8">
        <section><h2 className="font-serif text-2xl">How it works</h2>
          <p className="mt-3 leading-relaxed">WageWise finds passages that match your question, UK nation and tax year. A model drafts an answer from those passages. The app checks citations and figures and can decline when evidence is weak. The payday calculator uses arithmetic and UK bank holidays.</p></section>
        <section><h2 className="font-serif text-2xl">Evaluation</h2>
          <p className="mt-3 leading-relaxed">In an October 2026 test, 14 of 20 previously unseen questions passed the automated checks. The other six received refusals.</p></section>
      </div>
      <footer className="pt-6 text-sm text-muted">Independent portfolio project. No government affiliation. General information only, not financial advice. <a className="underline" href="#privacy-contact">Privacy notice</a></footer>
    </div>
  </main>;
}
