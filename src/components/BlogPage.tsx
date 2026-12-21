import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';
import { useDocumentMeta } from '../lib/useDocumentMeta';

interface BlogPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

const INLINE_LINK_PATTERN = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;

function renderRichText(text: string, onNavigate: (path: string) => void): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK_PATTERN.lastIndex = 0;

  while ((match = INLINE_LINK_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const href = match[1].trim();
    const label = match[2].trim();
    parts.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(href);
        }}
        className="font-medium text-[#0055FF] underline decoration-[#0055FF]/35 underline-offset-4 transition-colors hover:text-[#0044CC] hover:decoration-[#0044CC]"
      >
        {label}
      </a>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex === 0) return text;
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function BlogPage({ slug, onNavigate }: BlogPageProps) {
  const activePost = slug ? getBlogPostBySlug(slug) : undefined;

  useDocumentMeta(
    activePost
      ? {
          title: activePost.metaTitle,
          description: activePost.metaDescription || activePost.excerpt,
          path: `/blog/${activePost.slug}`,
        }
      : {
          title: 'Blog — ICS File Guides & Calendar Tips | ICS Viewer Online',
          description:
            'Practical guides on fixing broken .ics imports, converting calendars to CSV, understanding RFC 5545 timezones, and inspecting suspicious invites safely.',
          path: '/blog',
        },
  );

  if (slug && !activePost) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32 animate-fade-rise">
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0C10] sm:text-4xl">
          Article not found
        </h1>
        <p className="mt-3 text-[16px] text-[#525866]">
          The article you requested could not be found. Browse our latest calendar guides below.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0055FF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0044CC] cursor-pointer"
          >
            Back to Blog
          </button>
        </div>
      </main>
    );
  }

  if (activePost) {
    const relatedFromSlugs = (activePost.relatedSlugs || [])
      .map((s) => getBlogPostBySlug(s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p && p.slug !== activePost.slug));

    const related =
      relatedFromSlugs.length > 0
        ? relatedFromSlugs
        : BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(0, 2);

    return (
      <main className="mx-auto max-w-3xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#525866] transition-colors hover:text-[#0A0C10]"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </a>

        <article className="mt-8 animate-fade-rise">
          <header>
            <p className="text-xs text-[#868C98]">
              <span className="font-medium text-[#0055FF]">{activePost.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{activePost.publishedAt}</span>
              <span aria-hidden="true"> · </span>
              <span>{activePost.readTime}</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.032em] text-[#0A0C10] text-balance">
              {activePost.title}
            </h1>
            <p className="mt-5 text-[18px] leading-[1.6] text-[#525866]">{activePost.excerpt}</p>
          </header>

          <div className="mt-12 space-y-10 border-t border-slate-900/[0.08] pt-10">
            {activePost.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0A0C10] text-balance">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[16px] leading-[1.75] text-[#3E4452]">
                    {renderRichText(paragraph, onNavigate)}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pl-5 list-disc text-[15.5px] leading-[1.7] text-[#3E4452]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{renderRichText(bullet, onNavigate)}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="surface-card overflow-hidden rounded-2xl">
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-900/[0.06] bg-[#FAFAFC] text-xs font-semibold text-[#868C98]">
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-5 py-3.5 whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-900/[0.05] bg-white">
                          {section.table.rows.map((row) => (
                            <tr key={row[0]} className="transition-colors hover:bg-[#FAFAFC]">
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={`${row[0]}-${cellIdx}`}
                                  className={`px-5 py-3.5 align-top leading-relaxed ${
                                    cellIdx === 0
                                      ? 'font-medium text-[#0A0C10]'
                                      : 'text-[#525866]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                {section.code && (
                  <pre className="overflow-x-auto rounded-2xl border border-slate-900/[0.08] bg-[#0D1117] px-5 py-5 font-mono text-[12.5px] leading-7 text-slate-200">
                    {section.code}
                  </pre>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* Quiet tool CTA */}
        <div className="surface-card mt-16 rounded-[24px] p-7 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-9">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#0A0C10]">
              Ready to inspect an .ics file?
            </h2>
            <p className="mt-1 text-sm text-[#525866]">
              Open, validate, and convert calendar files locally in your browser with zero uploads.
            </p>
          </div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="mt-5 inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#0055FF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0044CC] whitespace-nowrap sm:mt-0"
          >
            Open ICS Viewer
          </a>
        </div>

        {/* Related Articles */}
        <section aria-labelledby="related-heading" className="mt-16">
          <h2 id="related-heading" className="font-display text-lg font-semibold text-[#0A0C10]">
            More from the blog
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="surface-card surface-card-interactive block rounded-[22px] p-6"
              >
                <p className="text-xs text-[#868C98]">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-2 font-display text-[17px] font-semibold leading-snug text-[#0A0C10]">
                  {post.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32">
      <header className="mx-auto max-w-2xl text-center animate-fade-rise">
        <p className="text-xs font-medium text-[#525866]">ICS Viewer Online · Blog</p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0C10] text-balance">
          Practical guides for calendar files.
        </h1>
        <p className="mt-4 text-[17px] leading-[1.6] text-[#525866]">
          Clear, original articles covering RFC 5545 validation, timezone quirks, spreadsheet
          exports, and safe invite inspection.
        </p>
      </header>

      <div className="mt-16 grid gap-6 md:grid-cols-2 animate-fade-rise-delay-1">
        {BLOG_POSTS.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${post.slug}`);
            }}
            className="surface-card surface-card-interactive group flex flex-col justify-between rounded-[26px] p-7 sm:p-9"
          >
            <div>
              <p className="text-xs text-[#868C98]">
                <span className="font-medium text-[#0055FF]">{post.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{post.publishedAt}</span>
                <span aria-hidden="true"> · </span>
                <span>{post.readTime}</span>
              </p>
              <h2 className="mt-3 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#0A0C10] transition-colors group-hover:text-[#0055FF] sm:text-[22px]">
                {post.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#525866]">{post.excerpt}</p>
            </div>

            <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0C10] transition-colors group-hover:text-[#0055FF]">
              Read article
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
