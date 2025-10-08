import { StyleSheet } from 'react-native'
import React from 'react'
import StackNavigator from './scr/navigation/StackNavigation';
import { AuthProvider } from './scr/context/AuthContext'

const App = () => {
  return (
    <AuthProvider>
      <StackNavigator />
    </AuthProvider>
  )
}

export default App

const styles = StyleSheet.create({})