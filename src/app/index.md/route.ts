import { translations } from "@/i18n/generated";
import { cvPdf, markdownTwin, profiles, site } from "@/lib/site";
import { formatDate, getPosts } from "@/lib/writing";

// The home page as plain markdown, for agents (also served at /llms.txt).
// The bio and projects repeat the home page's; keep the two in step.
export function GET() {
  const lab = translations.en.app.lab;
  const { scenes } = translations.en.app.projects;
  const home = translations.en.app.home;
  const text = `# Luan Fabri

> Luan Fabri (luannzin), front-end engineer at Loopscape, the maker of axopromo (a daily feed of supermarket deals in Jaú), of Deskline, Sightline and Slideline (apps that only need a code or a link), and the author of the open source tools echo, better-intl and airtime.

I'm a front-end engineer at [Loopscape](https://loopscape.com.br), where since 2023 I've been building ERPs and multi-tenant platforms with React and Next.js. It's software people spend their whole workday in, so a button that doesn't look clickable isn't a small detail there. It's friction, all day.

On the side, I build open source tools for problems I keep running into. You can see my code on [GitHub](${profiles.github}), follow along on [X](${profiles.x}), or find me on [LinkedIn](${profiles.linkedin}).

## Lines

${home.linesLead}:

- [Deskline](https://deskline.luannzin.com) — ${home.deskline}
- [Sightline](https://sightline.luannzin.com) — ${home.sightline}
- [Slideline](https://slideline.luannzin.com) — ${home.slideline}

## Projects

- [GitHub Wrapped 2026](https://gh-wrapped-2026.vercel.app) — ${home.wrapped}
- [axopromo](https://axopromo.com) — ${home.axopromo}
- [echo](https://useecho.dev) — The note taker that learns with you
- [better-intl](https://github.com/luannzin/better-intl) — Typed, file-based i18n for Next.js
- [airtime](https://github.com/luannzin/airtime) — ${home.airtime}
- [${scenes.title}](${site}/projects/seeded-scenes.md) — ${scenes.rowDescription}

## Writing

${getPosts()
  .map(
    (p) =>
      `- [${p.title}](${site}/writing/${p.slug}.md) — ${p.description} (${formatDate(p.date)})`,
  )
  .join("\n")}

## Lab

- [${lab.motion.title}](${site}/lab/motion.md) — ${lab.motion.rowDescription}

## CV

- [CV](${site}/cv.md), also as a PDF: ${site}${cvPdf.en}

## Links

- Website: ${site}
- GitHub: ${profiles.github}
- X: ${profiles.x}
- LinkedIn: ${profiles.linkedin}
`;
  return markdownTwin(text, "/");
}
