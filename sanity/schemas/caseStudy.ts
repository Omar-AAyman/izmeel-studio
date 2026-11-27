/**
 * Sanity schema mirror of content/case-studies.dummy.ts
 * Wire into sanity.config when SANITY_PROJECT_ID is set.
 */
export const caseStudySchema = {
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    { name: "slug", type: "slug", options: { source: "title.en" } },
    { name: "isPlaceholder", type: "boolean", initialValue: false },
    {
      name: "title",
      type: "object",
      fields: [
        { name: "en", type: "string" },
        { name: "ar", type: "string" },
      ],
    },
    {
      name: "client",
      type: "object",
      fields: [
        { name: "name", type: "string" },
        { name: "type", type: "string" },
        { name: "city", type: "string" },
        {
          name: "market",
          type: "string",
          options: { list: ["KSA", "EGY", "KSA+EGY"] },
        },
      ],
    },
    {
      name: "services",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "tags", type: "array", of: [{ type: "string" }] },
    { name: "year", type: "number" },
    { name: "durationWeeks", type: "number" },
    { name: "platforms", type: "array", of: [{ type: "string" }] },
    { name: "stack", type: "array", of: [{ type: "string" }] },
    { name: "order", type: "number" },
    { name: "featured", type: "boolean" },
    // problem, removed, built (features + screens), metrics, media — expand when wiring Studio
  ],
};
