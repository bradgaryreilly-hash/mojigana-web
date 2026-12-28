import { SITE_INFO_PAGES } from '../../data/siteInfoContent';
import { labelForHref } from '../../lib/linkLabels';

const TOKEN = /(https?:\/\/[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

const RichText = ({ text, isDark }) => {
  const linkClass = isDark
    ? 'text-[#7cff6b] underline underline-offset-2'
    : 'text-[#0f8a32] underline underline-offset-2';
  const nodes = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const raw = match[0];
    const token = raw.replace(/[.,;:)]+$/, '') || raw;
    const trailing = raw.slice(token.length);
    const isEmail = token.includes('@') && !token.startsWith('http');
    nodes.push(
      <a
        key={`${index}-${token}`}
        href={isEmail ? `mailto:${token}` : token}
        className={linkClass}
        {...(isEmail
          ? {}
          : { target: '_blank', rel: 'noreferrer' })}
      >
        {isEmail ? token : labelForHref(token)}
      </a>,
    );
    if (trailing) nodes.push(trailing);
    last = index + raw.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

const InfoPage = ({ pageKey, isDark }) => {
  const page = SITE_INFO_PAGES[pageKey];
  if (!page) return null;

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10 sm:px-8">
      <h1
        className={`text-3xl font-black tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {page.title}
      </h1>
      <div className="mt-6 space-y-4">
        {(page.intro || page.paragraphs || []).map((text) => (
          <p
            key={text}
            className={`text-[15px] leading-relaxed ${
              isDark ? 'text-emerald-50/80' : 'text-slate-600'
            }`}
          >
            <RichText text={text} isDark={isDark} />
          </p>
        ))}
      </div>
      {page.sections?.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2
            className={`text-lg font-black tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {section.heading}
          </h2>
          <div className="mt-3 space-y-4">
            {section.paragraphs.map((text) => (
              <p
                key={text}
                className={`text-[15px] leading-relaxed ${
                  isDark ? 'text-emerald-50/80' : 'text-slate-600'
                }`}
              >
                <RichText text={text} isDark={isDark} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
};

export default InfoPage;
