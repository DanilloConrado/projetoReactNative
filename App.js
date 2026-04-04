import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

import { Provider } from "react-redux"
import { store } from "./store/store"

import Login from "./screens/Login"
import Cadastro from "./screens/Cadastro"
import Home from "./screens/Home"

const Stack = createNativeStackNavigator()

export default function App() {

    return (
        <Provider store={store}>
            <NavigationContainer>

                <Stack.Navigator
                    screenOptions={{
                        headerStyle: {
                            backgroundColor: '#121214',
                            borderBottomWidth: 0,
                            elevation: 0,
                            shadowOpacity: 0
                        },
                        headerTintColor: '#fff',
                        headerTitleStyle: {
                            fontWeight: 'bold',
                        }
                    }}
                >

                    <Stack.Screen name="Login" component={Login} options={{ title: "Área de Login" }} />
                    <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: "Área de Cadastro" }} />
                    <Stack.Screen name="Home" component={Home} options={{ title: "Dashboard" }} />

                </Stack.Navigator>

            </NavigationContainer>
        </Provider>

    )

}