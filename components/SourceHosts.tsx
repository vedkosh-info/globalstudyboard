'use client';

/**
 * The website list on /sources. `rows` is one "host url" pair per line: a
 * single string keeps the page's React payload far smaller than thousands of
 * serialised list items, and every link is still in the static HTML. Neither a
 * hostname nor a URL can contain a space or a line break.
 */
export default function SourceHosts({ rows }: { rows: string }) {
  return (
    <ul className="gsb-src mt-2 grid gap-x-6 gap-y-1 list-none p-0 m-0 text-sm leading-relaxed break-words sm:grid-cols-2 lg:grid-cols-3">
      {rows.split('\n').map((row) => {
        const [host, url] = row.split(' ');
        return (
          <li key={host}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {host}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
