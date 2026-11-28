import type { Metadata } from "next";
import QuoteForm from "./QuoteForm";

const quotingUrl =
  "https://www.agentinsure.com/compare/auto-insurance-home-insurance/cherriesinsuran/quote.aspx";

export const metadata: Metadata = {
  title: "Auto and Home Quote Request | Cherries Insurance",
  description: "Request Massachusetts auto or home insurance quotes from Cherries Insurance.",
  alternates: { canonical: "https://www.cherriesinsurance.com/quote/start" },
};

export default function StartQuotePage() {
  return (
    <section className="w-full min-w-0 max-w-full py-8 md:py-12" style={{ overflowWrap: "anywhere" }}>
      <div className="container-custom w-full min-w-0">
        <header className="mb-6 text-center" style={{ overflowWrap: "anywhere" }}>
          <h1 className="mb-4 max-w-full whitespace-normal text-2xl md:text-4xl gradient-text">Request Your Insurance Quote</h1>
          <p className="text-base md:text-lg text-neutral-600">Tell us about your auto or home insurance needs. Our team will review your request and follow up with your options.</p>
        </header>
        <QuoteForm url={quotingUrl} />
      </div>
    </section>
  );
}
