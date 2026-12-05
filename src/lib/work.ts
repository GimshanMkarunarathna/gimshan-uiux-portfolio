// Small event bus so the discipline sections can drive the project archive
// (filter it or open a specific case study) without lifting state into Site.
export type WorkFilter = "all" | "dev" | "design";

const OPEN = "work:open";
const FILTER = "work:filter";

export const openWork = (id: string) => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>(OPEN, { detail: id }));
};

export const filterWork = (filter: WorkFilter) => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<WorkFilter>(FILTER, { detail: filter }));
};

export const onOpenWork = (handler: (id: string) => void) => {
  const fn = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(OPEN, fn);
  return () => window.removeEventListener(OPEN, fn);
};

export const onFilterWork = (handler: (filter: WorkFilter) => void) => {
  const fn = (e: Event) => handler((e as CustomEvent<WorkFilter>).detail);
  window.addEventListener(FILTER, fn);
  return () => window.removeEventListener(FILTER, fn);
};
