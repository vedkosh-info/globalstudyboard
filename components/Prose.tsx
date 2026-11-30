import { inlineBold, readableBlocks } from '@/lib/readable';

function Inline({ text }: { text: string }) {
  return (
    <>
      {inlineBold(text).map((part, i) => (part.bold ? <strong key={i}>{part.text}</strong> : part.text))}
    </>
  );
}

/**
 * Renders a text block as short paragraphs (at most two sentences, about three
 * lines each — see lib/readable.ts), with "- item" lines as a real list. Use it
 * wherever stored prose reaches the page, so no page shows a wall of text
 * however the content was written.
 */
export default function Prose({
  text,
  className,
  firstClassName,
}: {
  text: string | undefined | null;
  /** Classes for every paragraph (and every list). */
  className?: string;
  /** Optional classes for the first paragraph only (a lede), replacing `className`. */
  firstClassName?: string;
}) {
  const blocks = readableBlocks(text);
  return (
    <>
      {blocks.map((block, i) => {
        if (block.kind === 'p') {
          return (
            <p key={i} className={i === 0 && firstClassName ? firstClassName : className}>
              <Inline text={block.text} />
            </p>
          );
        }
        const List = block.kind === 'ol' ? 'ol' : 'ul';
        return (
          <List key={i} className={`${className ?? ''} ${block.kind === 'ol' ? 'list-decimal' : 'list-disc'} space-y-1 pl-5`}>
            {block.items.map((item, j) => (
              <li key={j}>
                <Inline text={item} />
              </li>
            ))}
          </List>
        );
      })}
    </>
  );
}
