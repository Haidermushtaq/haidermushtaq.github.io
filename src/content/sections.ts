export const sections = [
  { id: "prompt", no: "00", label: "Prompt" },
  { id: "abstract", no: "01", label: "Abstract" },
  { id: "experiments", no: "02", label: "Experiments" },
  { id: "latent-space", no: "03", label: "Latent space" },
  { id: "training-log", no: "04", label: "Training log" },
  { id: "query", no: "05", label: "Query" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
