import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SettingsScreen from './screens/SettingsScreen';

export default function App() {
  const Stack = createNativeStackNavigator()
  const Tab = createBottomTabNavigator()

  function HomeStack(){
    return(
      <Stack.Navigator initialRouteName='Home' >
        <Stack.Screen name='Home' component={HomeScreen}/>
        <Stack.Screen name='Details' component={DetailsScreen}/>
      </Stack.Navigator>
    )
    
  }

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown : false }}>
        <Tab.Screen name='Explore' component={HomeStack}></Tab.Screen>
        <Tab.Screen name='Settings' component={SettingsScreen}></Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
