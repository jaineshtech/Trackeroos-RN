import { Keyboard, TextInput, View, Pressable } from "react-native";
import { AppText } from "../../ui/AppText";
import { colorTheme } from "../../ui/theme/colors";
import { AppButton } from "../../ui/AppButton";
import { spacing } from "../../ui/theme/spacing";
import { useVehicleFormViewModel } from "../../features/onboarding/useVehicleFormViewModel";



export default function vehicle() {

    const {make, setMake, year, setYear, odometer, setOdometer, handleContinueClick, handleBackClick} = useVehicleFormViewModel();
    return (
          <Pressable
      style={styles.backgroundButton}
      onPress={Keyboard.dismiss}
      accessible={false}
    >
        <View style={styles.containerView}>
        <AppButton label="< Back" variant="ghost" onPress={handleBackClick}/>
        <AppText style={styles.title} variant="title" color={colorTheme.neutrals.text}>Tell us about your vehicle</AppText>
        <AppText style={styles.captionText} variant="body" color={colorTheme.neutrals.neutral500}>Used to calculate your cents-per-km deduction and running costs.</AppText>
        <View style={styles.inputContainer}>
                <AppText style={styles.inputField} variant="body" color={colorTheme.neutrals.neutral500}>make & model</AppText>
                <TextInput
                style={styles.textInput}
                onChangeText={(text) => setMake(text)}
                value={make}/>
        </View>
         <View style={styles.inputContainer}>
                <AppText style={styles.inputField} variant="body" color={colorTheme.neutrals.neutral500}>Year</AppText>
                <TextInput
                style={styles.textInput}
                keyboardType="number-pad"
                onChangeText={(text) => setYear(text)}
                value={year}/>
        </View>
         <View style={styles.inputContainer}>
                <AppText style={styles.inputField} variant="body" color={colorTheme.neutrals.neutral500}>Current odometyer reading(km)</AppText>
                <TextInput
                style={styles.textInput}
                keyboardType="number-pad"
                onChangeText={(text) => setOdometer(text)}
                value={odometer}/>
        </View>
        <View style={styles.bottomView}>
        <AppButton label="Continue" onPress={handleContinueClick}/>
        </View>
        </View>
        </Pressable>
    );
}

const styles = {
    backgroundButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
    containerView: {
        flex: 1,
        alignItems: 'left',
        paddingTop: spacing[3],
        paddingHorizontal: spacing[6],
        paddingVertical: spacing[6],
    },
    backButton:{
        marginBottom: 50
    },
    title: {
        marginTop: spacing[3],
    },
    captionText: {
        marginTop: spacing[4],
        marginBottom: 20
    },
    inputContainer: {
        gap:5,
        marginTop: spacing[4],
    },
    inputField: {

    },
    textInput: {
        borderColor: colorTheme.neutrals.neutral700,
        borderWidth: 1,
        borderRadius: 12,
        height: 45
    },
     bottomView: {
        flex: 1,
        flexDirection: 'column-reverse'
    }
}