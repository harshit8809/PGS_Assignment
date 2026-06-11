import { StyleSheet, Text } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import AppRoute from './src/navigation/AppRoute'

const App = () => {
  return (
    <SafeAreaProvider>
        <AppRoute />
    </SafeAreaProvider>
  )
}

export default App