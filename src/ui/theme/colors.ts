export const colorTheme = {
  brand: {
    accent: "#ec3013",
    accent100: "#fff2ef",
    accent600: "#dd2b0f",
    accent700: "#ae1800",
  },
  neutrals: {
    bg: "#f3f2f2",
    surface: "#eae9e9",
    text: "#201e1d",
    neutral500: "#9b9797",
    neutral700: "#605d5d",
  },
};

export type ColorTheme = keyof typeof colorTheme;
