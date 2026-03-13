import React from 'react'
import AppNavigator from './src/navigation/AppNavigator'

import notifee, { EventType } from '@notifee/react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

notifee.onForegroundEvent(async ({ type, detail }) => {

  if (type === EventType.DELIVERED) {

    const title = detail.notification?.title
    const body = detail.notification?.body

    const stored = await AsyncStorage.getItem('notifications')
    const list = stored ? JSON.parse(stored) : []

    list.unshift({
      id: Date.now(),
      title,
      body,
      read: false,
      time: new Date().toISOString()
    })

    await AsyncStorage.setItem('notifications', JSON.stringify(list))

  }

})

export default function App() {
  return <AppNavigator />
}
