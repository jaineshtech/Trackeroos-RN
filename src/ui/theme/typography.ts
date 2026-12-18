import { TextStyle } from "react-native";

export const fontFamily = {
  regular: "Archivo_400Regular",
  extraBold: "Archivo_800ExtraBold",
} as const;

export const textVariants = {
  title: {
    fontFamily: fontFamily.extraBold,
    fontSize: 28,
    lineHeight: 34,
  },
  heading: {
    fontFamily: fontFamily.extraBold,
    fontSize: 20,
    lineHeight: 26,
  },
   button: {
    fontFamily: fontFamily.extraBold,
    fontSize: 15,
    lineHeight: 22,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  kicker: {
    fontFamily: fontFamily.regular,
    fontSize: 10,
    lineHeight: 14,
  },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textVariants;
