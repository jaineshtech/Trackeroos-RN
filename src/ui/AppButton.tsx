import { Pressable, type PressableProps } from "react-native";
import { colorTheme } from "./theme/colors";
import { AppText } from "./AppText";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  variant?: ButtonVariant; // default 'primary'
};

export function AppButton({
  label,
  variant = "primary",
  ...rest
}: ButtonProps) {
  switch (variant) {
    case "primary":
      return (
        <Pressable
          style={[{ backgroundColor: colorTheme.brand.accent }]}
          {...rest}
        >
          <AppText>{label}</AppText>
        </Pressable>
      );
    case "secondary":
      return (
        <Pressable
          style={[
            {
              backgroundColor: "transparent",
              borderWidth: 1,
              borderColor: colorTheme.neutrals.text,
            },
          ]}
          {...rest}
        >
          <AppText>{label}</AppText>
        </Pressable>
      );
    default:
      return (
        <Pressable style={[{ backgroundColor: "transparent" }]} {...rest}>
          <AppText>{label}</AppText>
        </Pressable>
      );
  }
}
