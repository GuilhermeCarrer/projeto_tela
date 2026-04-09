import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Login from './Screens/Login';
import HomeScreen from './Screens/HomeScreen';
import Details from './Screens/Details';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerShown: true,           
          headerTintColor: '#007AFF', 
          headerStyle: {
            backgroundColor: '#fff',  
          },
          headerBackTitle: "Voltar",  
        }}
      >
        <Stack.Screen 
            name="Login" 
            component={Login} 
            options={{ headerShown: false }} 
        />
        <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Início' }} 
        />
        <Stack.Screen 
            name="Details" 
            component={Details} 
            options={{ 
                title: 'Histórico',
                headerLeft: undefined, 
            }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}