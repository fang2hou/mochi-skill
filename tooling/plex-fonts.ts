export interface PlexFont {
  readonly sheet: string;
  readonly package: string;
  readonly folder: string;
  readonly filePrefix: string;
  readonly family: string;
  readonly metrics: readonly string[];
}

export const plexWeights = { Regular: 400, Medium: 500, Bold: 700 } as const;

// The line of M PLUS 1p (1.075 above, 0.32 below, 0.09 between), so a box keeps its height and baseline in every language.
// Hangul is drawn on a smaller body: 104.6% brings its capitals to the height of M PLUS 1p, and the browser scales the line with it.
export const plexFonts: readonly PlexFont[] = [
  {
    sheet: "fonts-zh.css",
    package: "@ibm/plex-sans-sc",
    folder: "ibm-plex-sans-sc",
    filePrefix: "IBMPlexSansSC",
    family: "IBM Plex Sans SC",
    metrics: [
      "ascent-override: 107.5%",
      "descent-override: 32%",
      "line-gap-override: 9%",
    ],
  },
  {
    sheet: "fonts-ko.css",
    package: "@ibm/plex-sans-kr",
    folder: "ibm-plex-sans-kr",
    filePrefix: "IBMPlexSansKR",
    family: "IBM Plex Sans KR",
    metrics: [
      "size-adjust: 104.6%",
      "ascent-override: 102.8%",
      "descent-override: 30.6%",
      "line-gap-override: 8.6%",
    ],
  },
];
