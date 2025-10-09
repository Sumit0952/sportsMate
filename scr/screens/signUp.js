import React, { useState } from 'react'
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const SignUp = ({ navigation }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const { signUp } = useAuth()
  const { theme } = useTheme()

  async function onRegister() {
    if (!name || !email || !password) return Alert.alert('Validation', 'All fields are required')
    setLoading(true)
    try {
      await signUp(name, email, password)
      // navigation is driven by auth state, no manual replace here
    } catch (err) {
      Alert.alert('Signup failed', err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }] }>
      <Text style={[styles.title, { color: theme.text }]}>Register</Text>
      <TextInput placeholder="Name" placeholderTextColor={theme.subtext} value={name} onChangeText={setName} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <TextInput placeholder="Email" placeholderTextColor={theme.subtext} value={email} onChangeText={setEmail} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} autoCapitalize='none' />
      <TextInput placeholder="Password" placeholderTextColor={theme.subtext} value={password} onChangeText={setPassword} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} secureTextEntry />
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