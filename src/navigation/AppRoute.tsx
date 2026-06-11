import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/HomeScreen'
import { APP_SCREEN } from '../constants/appScreen'
import ProductScreens from '../screens/ProductScreens'

const Stack = createNativeStackNavigator<any>()
const AppRoute = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={APP_SCREEN.HOME}>
                <Stack.Screen name={APP_SCREEN.HOME} component={HomeScreen}
                    options={{
                        title: 'Product Listing',
                    }}
                />
                <Stack.Screen name={APP_SCREEN.PRODUCT} component={ProductScreens} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppRoute

const styles = StyleSheet.create({})