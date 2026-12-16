import { View } from "react-native";
import { AppText } from "./AppText";
import { AppButton } from "./AppButton";

type PlaceholderProps = {
  title: string;
};

export function PlaceholderScreen({ title }: PlaceholderProps) {
  return (
    <View style={style.viewContainer}>
      <AppText style={style.title}>{title}</AppText>
      <AppButton
        variant="ghost"
        label="onHome"
        onPress={() => {
          console.log("onHome clicked");
        }}
      />
    </View>
  );
}

const style = {
  viewContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "red",
  },
};
