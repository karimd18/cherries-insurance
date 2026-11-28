export default function QuoteForm({ url }: { url: string }) {
  return (
    <iframe
      id="EzLynxFrame"
      title="Cherries Insurance auto and home quote form"
      src={url}
      width="100%"
      height="1500"
      className="block w-full min-w-0 max-w-full border-0 rounded-lg bg-white"
    />
  );
}
