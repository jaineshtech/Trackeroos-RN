import { Color, useLocalSearchParams } from 'expo-router'
import { View, Text } from 'react-native'

type PlaceholderProps = {
    title: string
};

export function PlaceholderScreen( {title}: PlaceholderProps ) {

    return (
        <View style={style.viewContainer}>
            <Text style={style.title}>{title}</Text>
        </View>
    )
}

const style = {

    viewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        color: 'red',

    }
}