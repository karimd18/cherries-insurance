"use client";

import { useEffect, useState } from "react";

export default function QuoteForm({ url }: { url: string }) {
  const [showFrame, setShowFrame] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const update = () => setShowFrame(desktop.matches);
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  return (
    <>
      <div className="mb-8 text-center md:hidden">
        <p className="mb-5 text-neutral-600">Continue to our secure quote form in a new tab.</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary max-w-full justify-center text-center">
          Start Your Quote
        </a>
      </div>
      <div className="hidden min-w-0 w-full md:block">
        <p className="mb-6 text-center text-neutral-600">
          Having trouble with the form?{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary-700 underline">Open the quote form in a new tab</a>.
        </p>
        {showFrame && (
          <iframe
            id="EzLynxFrame"
            title="Cherries Insurance auto and home quote form"
            src={url}
            width="100%"
            height="1500"
            className="block w-full min-w-0 max-w-full border-0 rounded-lg bg-white"
          />
        )}
      </div>
    </>
  );
}
