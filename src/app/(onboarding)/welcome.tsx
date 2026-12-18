import { View } from "react-native";
import { spacing } from "../../ui/theme/spacing";
import { colorTheme } from "../../ui/theme/colors";
import { AppText } from "../../ui/AppText";
import { AppButton } from "../../ui/AppButton";
import { useRouter } from "expo-router";

export default function welcome() {
    const router = useRouter()

    const handleGetStartedClick = () => {
        router.push('/vehicle');
    }
    return (
        <View style={styles.containerView}>
            <View style={styles.topHeaderView}></View>
            <AppText variant="title" color={colorTheme.neutrals.text}>Trackeroos</AppText>
            <AppText color={colorTheme.neutrals.neutral700}>An ATO-compliant logbook that runs quietly in the background. No manual timers, no battery drain — just swipe to sort your trips and export a report when tax time comes.</AppText>
            <View style={styles.bottomView}>
            <AppButton label="Get Started" onPress={handleGetStartedClick}/>
            </View>
        </View>
    );
};

const styles = {
    containerView: {
        flex: 1,
        alignItems: 'left',
        paddingHorizontal: spacing[6],
        paddingVertical: spacing[6],
        gap: spacing[6],
    },
    topHeaderView: {
        borderWidth: 2,
        borderColor: colorTheme.neutrals.text,
        width: '100%',
        height: 250
    },
    bottomView: {
        flex: 1,
        flexDirection: 'column-reverse'
    }
};