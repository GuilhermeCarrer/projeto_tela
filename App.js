import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

import Login from './Screens/Login';
import HomeScreen from './Screens/HomeScreen';
import Details from './Screens/Details';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={({ navigation }) => ({
          headerShown: true,
          headerTintColor: '#000',
          headerStyle: { backgroundColor: '#fff' },
          
          headerLeft: () => (
            <TouchableOpacity 
              style={{ marginLeft: 15 }} 
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
          ),
        })}
      >
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Início',
            
            headerLeft: null 
          }} 
        />
        
        <Stack.Screen 
          name="Details" 
          component={Details} 
          options={{ title: 'Histórico' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}