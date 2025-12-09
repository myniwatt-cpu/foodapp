import { View, Text } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './screens/HomeScreen';
import MainDishesScreen from './screens/MainDishesScreen';
import DrinksScreen from './screens/DrinksScreen';
import DessertScreen from './screens/DessertScreen';


const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#ff6f00',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            backgroundColor: '#fff',
            paddingBottom: 8,
            paddingTop: 8,
            height: 65,
            borderTopWidth: 1,
            borderTopColor: '#ff30b2',
          },
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: '600',
            marginTop: 2,
          },
          headerStyle: {
            backgroundColor: '#ff9800',
            elevation: 5,
            shadowOpacity: 0.3,
            shadowRadius: 5,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🏠</Text>
            ),
            headerTitle: 'ร้านอาหารอร่อย',
          }}
        />
        
        <Tab.Screen
          name='MainDishes'
          component={MainDishesScreen}
          options={{
            tabBarLabel: 'MainDishes',
            tabBarIcon: ({color, size}) => (
              <Text style={{ fontSize: size}}>🍲</Text>
            ),
            headerTitle: '🍲 อาหารคาว',
          }}
        />
      
      
     
     <Tab.Screen
          name='Dessert'
          component={DessertScreen}
          options={{
            tabBarLabel: 'Dessert',
            tabBarIcon: ({color, size}) => (
              <Text style={{ fontSize: size}}>🍧</Text>
            ),
            headerTitle: '🍧 ขนมของหวาน',
          }}
        />
     <Tab.Screen
          name='drinks'
          component={DrinksScreen}
          options={{
            tabBarLabel: 'drinks',
            tabBarIcon: ({color, size}) => (
              <Text style={{ fontSize: size}}>🥤</Text>
            ),
            headerTitle: '🥤 เครื่องดื่ม',
          }}
        />
     
     





      </Tab.Navigator>
    </NavigationContainer>
  );
}