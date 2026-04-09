import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 

import Login from './Screens/Login';
import HomeScreen from './Screens/HomeScreen';
import Details from './Screens/Details';

const Stack = createStackNavigator();

export default function App() {

  // Função simples de Logout
  const realizarLogout = async (navigation) => {
    Alert.alert("Sair", "Deseja realmente sair do app?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Sair", 
        onPress: async () => {
          await AsyncStorage.removeItem('@pessoa'); 
          navigation.replace('Login'); 
        } 
      }
    ]);
  };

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
          options={({ navigation }) => ({ 
            title: 'Início',
            headerLeft: null, 
            
            headerRight: () => (
              <TouchableOpacity 
                style={{ marginRight: 15 }} 
                onPress={() => realizarLogout(navigation)}
              >
                <Ionicons name="log-out-outline" size={24} color="red" />
              </TouchableOpacity>
            ),
          })} 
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