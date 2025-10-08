import { StyleSheet } from 'react-native'
import React from 'react'
import StackNavigator from './scr/navigation/StackNavigation';
import { AuthProvider } from './scr/context/AuthContext'
import { ThemeProvider } from './scr/context/ThemeContext'

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StackNavigator />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App

const styles = StyleSheet.create({})