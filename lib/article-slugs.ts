// The November CMS export escaped the hyphens in this published slug.
// Keep old links usable before and after the CMS record is renamed.
export const fiberglassSlug = "transparent-roofing-sheets-skylights-nigeria";
export const legacyFiberglassSlug = fiberglassSlug.replaceAll("-", "\\-");
export const publicArticleSlug = (slug: string) => slug === legacyFiberglassSlug ? fiberglassSlug : slug;
