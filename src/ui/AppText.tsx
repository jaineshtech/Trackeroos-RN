import { Text, TextProps } from "react-native";
import { colorTheme, ColorTheme } from "./theme/colors";
import { TextVariant, textVariants } from "./theme/typography";

type AppTextProps = TextProps & {
  variant: TextVariant;
  color: ColorTheme;
};

export function AppText({
  variant = "body",
  color = "accent",
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[textVariants[variant], { color: colorTheme[color] }, style]}
      {...rest}
    />
  );
}
