/** Structured data (schema.org), one <script type="application/ld+json"> per block. */
export default function JsonLd({ blocks }: { blocks: object[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <script
          key={i}
          type="application/ld+json"
          // static, first-party data; escape "<" so it can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(b).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
