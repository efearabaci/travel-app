import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <NavigationContainer>
      <View style={ { flex: 1, justifyContent: 'center', alignItems: 'center' } }>
        <Text>Navigation ready!</Text>
      </View>
    </NavigationContainer>
  );
}
