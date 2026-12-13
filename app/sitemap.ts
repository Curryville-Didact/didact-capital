import type { MetadataRoute } from "next";

const site = "https://didactcapital.fund";
const lastModified = "2026-11-27";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/apply`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/calculator`, lastModified: "2026-12-13", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/working-capital-for-truckers`, lastModified: "2026-12-13", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/fuel-and-repair-financing-for-truckers`, lastModified: "2026-12-13", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/construction-cash-flow-financing`, lastModified: "2026-12-13", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/how-much-working-capital-do-i-need`, lastModified: "2026-12-13", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/working-capital-for-contractors`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/trucking-financing`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/owner-operators`, lastModified: "2026-12-10", changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/equipment-financing`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/factoring-for-owner-operators`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/how-merchant-cash-advances-work`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/blog`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site}/blog/average-daily-balance`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.3 },
    { url: `${site}/terms`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}
