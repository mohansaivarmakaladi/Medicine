import React, { useState } from 'react'
import { View, Text, TextInput, Button, Alert } from 'react-native'
import { supabase } from '../config/supabase'

export default function LoginScreen({ navigation }: any) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      Alert.alert("Login Error", error.message)
    } else {
      navigation.replace("Home")
    }
  }

  return (
    <View style={{ padding:20 }}>

      <Text>Email</Text>
      <TextInput
        placeholder="Email"
        onChangeText={setEmail}
        style={{ borderWidth:1, marginBottom:10 }}
      />

      <Text>Password</Text>
      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth:1, marginBottom:20 }}
      />

      <Button title="Login" onPress={login} />

      <Button
        title="Register"
        onPress={() => navigation.navigate("Register")}
      />

    </View>
  )
}