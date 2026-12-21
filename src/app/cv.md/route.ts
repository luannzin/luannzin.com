import { translations } from "@/i18n/generated";
import { cvPdf, email, markdownTwin, profiles, site } from "@/lib/site";

// The CV as plain markdown, for agents; the page and the PDF say the same.
export function GET() {
  const { cv } = translations.en.app;
  const role = (id: keyof typeof cv.roles, dates: string) =>
    `### ${cv.roles[id].title}\n\nLoopscape · ${dates}\n\n${Object.entries(
      cv.roles[id],
    )
      .filter(([key]) => /^b\d+$/.test(key))
      .map(([, text]) => `- ${text}`)
      .join("\n")}`;
  const text = `# Luan Fabri

> ${cv.role}. ${cv.place}. ${email} · ${profiles.linkedin} · ${profiles.github}. PDF: ${site}${cvPdf.en}

${cv.summary}

${cv.summaryMore}

## ${cv.sections.experience}

${role("mid", `Feb 2025 – ${cv.present}`)}

${role("junior", "Jun 2023 – Feb 2025")}

${role("intern", "Mar 2023 – Jun 2023")}

## ${cv.sections.projects}

- [axopromo](https://axopromo.com): ${cv.projects.axopromo}
- [GitHub Wrapped 2026](https://gh-wrapped-2026.vercel.app): ${cv.projects.wrapped}
- [Deskline](https://deskline.luannzin.com): ${cv.projects.deskline}
- [Sightline](https://sightline.luannzin.com): ${cv.projects.sightline}
- [Slideline](https://slideline.luannzin.com): ${cv.projects.slideline}
- [Hostline](https://hostline.luannzin.com): ${cv.projects.hostline}
- [PartyLine](https://github.com/luannzin/partyline): ${cv.projects.partyline}
- [echo](https://useecho.dev): ${cv.projects.echo}
- [better-intl](https://github.com/luannzin/better-intl): ${cv.projects.betterIntl}

## ${cv.sections.skills}

${(
  [
    "languages",
    "front",
    "back",
    "data",
    "infra",
    "web",
    "native",
    "ai",
    "practices",
  ] as const
)
  .map((id) => `- ${cv.skills[id]}: ${cv.skills[`${id}List`]}`)
  .join("\n")}

## ${cv.sections.education}

${cv.education.title}, ${cv.education.school} · Feb 2022 – Dec 2024

## ${cv.sections.languages}

${cv.languages}
`;
  return markdownTwin(text, "/cv");
}
