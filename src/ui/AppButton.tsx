import { Pressable, TouchableOpacity, type PressableProps } from "react-native";
import { colorTheme } from "./theme/colors";
import { AppText } from "./AppText";
import { spacing } from "./theme/spacing";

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
        <TouchableOpacity
          style={[{ 
            backgroundColor: colorTheme.brand.accent, 
            height: 56,
            borderRadius: 12,
            alignItems: 'center',
            paddingHorizontal: 2,
            paddingVertical: spacing[4]
        }]}
          {...rest}
        >
          <AppText numberOfLines={1} variant="button" style={{
            color: 'white',
            height: 56,
    
            }}>{label}</AppText>
        </TouchableOpacity>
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
        <TouchableOpacity style={[{ backgroundColor: "transparent" }]} {...rest}>
          <AppText>{label}</AppText>
        </TouchableOpacity>
      );
  }
}
