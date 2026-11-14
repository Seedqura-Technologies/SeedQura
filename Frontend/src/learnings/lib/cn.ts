type ClassValue = string | number | false | null | undefined | ClassValue[];

function flatten(input: ClassValue[], out: string[] = []): string[] {
  for (const item of input) {
    if (!item && item !== 0) continue;
    if (Array.isArray(item)) flatten(item, out);
    else out.push(String(item));
  }
  return out;
}

/** Minimal class joiner — enough for learnings UI (no clsx dep). */
export function cn(...inputs: ClassValue[]) {
  return flatten(inputs).join(" ").replace(/\s+/g, " ").trim();
}
