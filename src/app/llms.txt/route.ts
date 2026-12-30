import { faqs, services, site } from "@/content/site";

export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    "## Services",
    services
      .map((s) => `- [${s.title}](${site.url}/#services): ${s.text} ${s.items.join("، ")}.`)
      .join("\n"),
    "## FAQ",
    ...faqs.map((f) => `### ${f.q}\n\n${f.a}`),
    "## Contact",
    `- [احجز استشارة مجانية](${site.url}/#booking): فورم الحجز في الصفحة الرئيسية.`,
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
