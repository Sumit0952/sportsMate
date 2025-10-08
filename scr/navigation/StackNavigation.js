import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/home';
import Login from '../screens/login';
import SignUp from '../screens/signUp';
import { useAuth } from '../context/AuthContext';

const StackNavigation = () => {
    const Stack = createNativeStackNavigator();
    const Tab = createBottomTabNavigator();

    function BottomTabs() {
      return (
        <Tab.Navigator>
          <Tab.Screen name="Home" component={Home} />
        </Tab.Navigator>
      );
    }

    const AuthStack = () => (
      <Stack.Navigator>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={SignUp} />
      </Stack.Navigator>
    );

    function MainStack() {
      return (
        <Stack.Navigator>
          <Stack.Screen name="Main" component={BottomTabs} options={{ headerShown: false }} />
        </Stack.Navigator>
      )
    }

    const { user, loading } = useAuth();

    if (loading) return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Loading" component={() => null} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    )

    return (
      <NavigationContainer>
        {user ? <MainStack /> : <AuthStack />}
      </NavigationContainer>
    )
}

export default StackNavigation

const styles = StyleSheet.create({})