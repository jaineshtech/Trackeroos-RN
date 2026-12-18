import { View } from "react-native";
import { AppText } from "../../ui/AppText";

export default function permission() {
    return (
        <View style={styles.containerView}>
        <AppText>Permissions</AppText>
        </View>
    );
}

const styles = {
    containerView: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    }
}