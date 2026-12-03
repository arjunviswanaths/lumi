import type { GradeId } from "@/lib/studio/types";

export type Grade = {
  id: GradeId;
  label: string;
  blurb: string;
  filter: string;
  chip: string;
};

export const GRADES: Grade[] = [
  { id: "natural", label: "Natural", blurb: "Camera as shot", filter: "none", chip: "#f4f8f7" },
  {
    id: "warm",
    label: "Sky",
    blurb: "Pale blue",
    filter: "saturate(0.72) contrast(0.96) hue-rotate(175deg) brightness(1.08)",
    chip: "#c5dff2",
  },
  {
    id: "cool",
    label: "Mist",
    blurb: "Cool haze",
    filter: "saturate(0.68) contrast(0.95) hue-rotate(195deg) brightness(1.07)",
    chip: "#d5e8f6",
  },
  {
    id: "cinema",
    label: "Tide",
    blurb: "Soft contrast",
    filter: "contrast(0.94) saturate(0.7) brightness(1.05) hue-rotate(150deg)",
    chip: "#c9e4ea",
  },
  {
    id: "teal",
    label: "Mint",
    blurb: "Pale green",
    filter: "saturate(0.75) contrast(0.95) hue-rotate(70deg) brightness(1.06)",
    chip: "#c8ead8",
  },
  { id: "mono", label: "Mono", blurb: "Pale silver", filter: "grayscale(1) contrast(0.92) brightness(1.08)", chip: "#dce6ea" },
  {
    id: "vivid",
    label: "Fern",
    blurb: "Soft green",
    filter: "saturate(0.9) contrast(0.96) hue-rotate(85deg) brightness(1.05)",
    chip: "#b7ddc8",
  },
  {
    id: "soft",
    label: "Foam",
    blurb: "Lifted wash",
    filter: "contrast(0.88) saturate(0.62) brightness(1.1) hue-rotate(130deg)",
    chip: "#d7efe8",
  },
];

export function gradeById(id: GradeId): Grade {
  return GRADES.find((grade) => grade.id === id) ?? GRADES[0];
}
