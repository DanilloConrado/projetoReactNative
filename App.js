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

                <Stack.Navigator>

                    <Stack.Screen name="Login" component={Login} options={{ title: "Login" }} />
                    <Stack.Screen name="Cadastro" component={Cadastro} />
                    <Stack.Screen name="Home" component={Home} />

                </Stack.Navigator>

            </NavigationContainer>
        </Provider>

    )

}