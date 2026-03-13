import React, { useState } from 'react'
import { View, TextInput, Button, Alert } from 'react-native'
import { supabase } from '../config/supabase'

export default function RegisterScreen({ navigation }: any) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const register = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      Alert.alert("Register Error", error.message)
    } else {
      Alert.alert("Success", "Account created")
      navigation.goBack()
    }
  }

  return (
    <View style={{ padding:20 }}>

      <TextInput
        placeholder="Email"
        onChangeText={setEmail}
        style={{ borderWidth:1, marginBottom:10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth:1, marginBottom:20 }}
      />

      <Button title="Create Account" onPress={register} />

    </View>
  )
}