export type SourceMode = "camera" | "screen" | "both";

export type GradeId =
  | "natural"
  | "warm"
  | "cool"
  | "cinema"
  | "teal"
  | "mono"
  | "vivid"
  | "soft";

export type CaptionStyleId =
  | "clean"
  | "bold"
  | "boxed"
  | "lower"
  | "cinema"
  | "karaoke";

export type Phase = "record" | "edit" | "publish";

export type Caption = {
  id: string;
  start: number;
  end: number;
  text: string;
};

export type KeepRange = {
  id: string;
  start: number;
  end: number;
};

export type TakeMeta = {
  id: string;
  name: string;
  createdAt: number;
  duration: number;
  width: number;
  height: number;
  mime: string;
  bytes: number;
  captions: Caption[];
  keeps: KeepRange[];
  grade: GradeId;
  captionStyle: CaptionStyleId;
  title: string;
  description: string;
  tags: string;
};
