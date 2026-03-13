import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createStackNavigator } from '@react-navigation/stack'
import Ionicons from 'react-native-vector-icons/Ionicons'

import HomeScreen from '../screens/HomeScreen'
import UploadScreen from '../screens/UploadScreen'
import MedicineScreen from '../screens/MedicineScreen'
import ReportsScreen from '../screens/ReportsScreen'
import MedicineDetailScreen from '../screens/MedicineDetailScreen'
import NotificationScreen from '../screens/NotificationScreen'
import ProfileScreen from '../screens/ProfileScreen'

const Tab = createBottomTabNavigator()
const Stack = createStackNavigator()

function MedicineStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown:false}}>
      <Stack.Screen name="MedicineList" component={MedicineScreen}/>
      <Stack.Screen name="MedicineDetail" component={MedicineDetailScreen}/>
    </Stack.Navigator>
  )
}

export default function AppNavigator() {

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown:false,
          tabBarActiveTintColor:'#009398',
          tabBarInactiveTintColor:'gray',
          tabBarStyle:{
            height:60,
            paddingBottom:5
          },

          tabBarIcon: ({ color, size }) => {

            let iconName

            if (route.name === 'Home') {
              iconName = 'home'
            } 
            else if (route.name === 'Reports') {
              iconName = 'document-text'
            }
            else if (route.name === 'Medicine') {
              iconName = 'medkit'
            }
            else if (route.name === 'Notifications') {
              iconName = 'notifications'
            }
            else if (route.name === 'Profile') {
              iconName = 'person'
            }

            return <Ionicons name={iconName} size={size} color={color} />
          }
        })}
      >

        <Tab.Screen name="Home" component={HomeScreen}/>
        <Tab.Screen name="Reports" component={ReportsScreen}/>
        <Tab.Screen name="Medicine" component={MedicineStack}/>
        <Tab.Screen name="Notifications" component={NotificationScreen}/>
        <Tab.Screen name="Profile" component={ProfileScreen}/>

      </Tab.Navigator>

    </NavigationContainer>
  )
}