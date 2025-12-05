import { Text, Button } from 'react-native';

export default function DetailsScreen({navigation , route}){
    const {place, rating} = route.params;

    const placeJudger = () => {
        if (rating === 4) return 'only 4 stars? yikes';
        if (rating === 5) return '5 STARS11!!1';
    }

    return(
        <>
        <Text>Welcome to {place}!</Text>
        <Text>{placeJudger()}</Text>
        <Button onPress={()=> navigation.goBack()} title='go back'></Button>
        </>
    )
}