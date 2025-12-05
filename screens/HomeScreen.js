import { Text, View, Button } from 'react-native';

export default function HomeScreen( { navigation } ){
    return(
        <>

        <View>
            <Text> title </Text>
            <Button
                onPress={()=> navigation.navigate('Details', { place: 'Paris', rating: 5 })} 
                title='Go to Paris'>
            </Button>
            <Button
                onPress={()=> navigation.navigate('Details', { place: 'London', rating: 4 })} 
                title='Go to London'>
            </Button>
        </View>

        </>
    )
}