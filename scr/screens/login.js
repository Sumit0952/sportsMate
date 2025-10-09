import React, { useState } from 'react'
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const { signIn } = useAuth()
  const { theme } = useTheme()

  async function onLogin() {
    if (!email || !password) return Alert.alert('Validation', 'Email and password are required')
    setLoading(true)
    try {
      await signIn(email, password)
      // navigation is handled by auth state; no manual navigation here
    } catch (err) {
      Alert.alert('Login failed', err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }] }>
      <Text style={[styles.title, { color: theme.text }]}>Login</Text>
      <TextInput placeholder="Email" placeholderTextColor={theme.subtext} value={email} onChangeText={setEmail} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} autoCapitalize='none' />
      <TextInput placeholder="Password" placeholderTextColor={theme.subtext} value={password} onChangeText={setPassword} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} secureTextEntry />
      <Button title={loading ? 'Signing in...' : 'Sign in'} onPress={onLogin} />
  <View style={{ height: 12 }} />
  <Button title="Register" onPress={() => navigation.navigate('Register')} />
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 12 }
})