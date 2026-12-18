import { Text, TextProps } from "react-native";
import { colorTheme } from "./theme/colors";
import { TextVariant, textVariants } from "./theme/typography";

type AppTextProps = TextProps & {
  variant: TextVariant;
  color: string;
};

export function AppText({
  variant = "body",
  color = colorTheme.brand.accent,
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[textVariants[variant], { color: color }, style]}
      {...rest}
    />
  );
}
