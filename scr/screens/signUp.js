import React, { useState } from 'react'
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native'
import { useAuth } from '../context/AuthContext'

const SignUp = ({ navigation }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const { signUp } = useAuth()

  async function onRegister() {
    if (!name || !email || !password) return Alert.alert('Validation', 'All fields are required')
    setLoading(true)
    try {
      await signUp(name, email, password)
      navigation.replace('App')
    } catch (err) {
      Alert.alert('Signup failed', err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize='none' />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <Button title={loading ? 'Creating...' : 'Create account'} onPress={onRegister} />
      <View style={{ height: 12 }} />
      <Button title="Back to Login" onPress={() => navigation.goBack()} />
    </View>
  )
}

export default SignUp

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 12 }
})