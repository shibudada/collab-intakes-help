export const sectionMeta = {
  "getting-started": {
    title: "Getting Started",
    description: "Orientation, setup, and first-run help.",
  },
  "how-to-guides": {
    title: "How-To Guides",
    description: "Task-focused help for common user actions.",
  },
  workflows: {
    title: "Workflows",
    description: "Multi-step processes users complete in CollabIntakes.",
  },
  troubleshooting: {
    title: "Troubleshooting",
    description: "Known issues, fixes, and support guidance.",
  },
  reference: {
    title: "Reference",
    description: "Field definitions, rules, and product behavior.",
  },
} as const;

export type SectionKey = keyof typeof sectionMeta;
