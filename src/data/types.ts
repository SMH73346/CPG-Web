export type ChipExample = string | { label: string; text: string }[];

export interface ChipInfo {
  category?: string;
  title: string;
  definition: string;
  example?: ChipExample;
}

export type ChipData = Record<string, ChipInfo>;

/** Pop-up headings, plus an optional "find out more" link. */
export interface ChipLabels {
  def?: string;
  eg?: string;
  moreHref?: string;
  moreText?: string;
}

export interface Service {
  id: string;
  name: string;
  provider: string;
  /** avatar colour: 1 acid, 2 blue, 3 magenta, 4 dark */
  tone: number;
  icon: string;
  sub?: string;
  /** id of a rich <dialog> already on the page; skips the generic pop-up */
  dialog?: string;
  /** first sentence: shown on the list card and as the pop-up's lead */
  line?: string;
  /** the rest of the description, shown in the pop-up only */
  text?: string;
  price?: string;
  href?: string;
  hrefLabel?: string;
  placeholder?: boolean;
}
