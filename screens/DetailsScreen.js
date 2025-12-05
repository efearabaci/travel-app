import { Text, Button } from 'react-native';

export default function DetailsScreen({navigation}){
    return(
        <>
        <Text>Details Screen</Text>
        <Button onPress={()=> navigation.goBack()} title='go back'></Button>
        </>
    )
}