import React, { useState } from 'react'
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const ProfileDetails = ({ navigation }) => {
  const { user, token, updateProfile } = useAuth()
  const { theme } = useTheme()

  const [age, setAge] = useState(user?.age ? String(user.age) : '')
  const [height, setHeight] = useState(user?.height ? String(user.height) : '')
  const [weight, setWeight] = useState(user?.weight ? String(user.weight) : '')
  const [goal, setGoal] = useState(user?.goal || '')
  const [fitnessLevel, setFitnessLevel] = useState(user?.fitnessLevel || '')
  const [loading, setLoading] = useState(false)

  const onSave = async () => {
    if (!age || !height || !weight || !fitnessLevel) return Alert.alert('Validation', 'Please fill age, height, weight and fitness level')
    setLoading(true)
    try {
      await updateProfile({ age: Number(age), height: Number(height), weight: Number(weight), goal, fitnessLevel })
      // routing will update automatically based on auth.user state
    } catch (err) {
      Alert.alert('Save failed', err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }] }>
      <Text style={[styles.title, { color: theme.text }]}>Tell us about you</Text>
      <TextInput placeholder="Age" keyboardType='numeric' value={age} onChangeText={setAge} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <TextInput placeholder="Height (cm)" keyboardType='numeric' value={height} onChangeText={setHeight} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <TextInput placeholder="Weight (kg)" keyboardType='numeric' value={weight} onChangeText={setWeight} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <TextInput placeholder="Goal (e.g., muscle gain)" value={goal} onChangeText={setGoal} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <TextInput placeholder="Fitness level (beginner/intermediate/advanced)" value={fitnessLevel} onChangeText={setFitnessLevel} style={[styles.input, { backgroundColor: theme.card, color: theme.text }]} />
      <Button title={loading ? 'Saving...' : 'Save'} onPress={onSave} />
    </View>
  )
}

export default ProfileDetails

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6, marginBottom: 12 }
})
