import { Text, View, Button } from 'react-native';

export default function HomeScreen( { navigation } ){
    return(
        <>
        <View>
            <Text> title </Text>
            <Button onPress={()=> navigation.navigate('Details')} title='Go to details'></Button>
        </View>
        </>
    )
}