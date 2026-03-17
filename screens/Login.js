import React, { useState } from "react"
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from "react-native"
import { useDispatch, useSelector } from "react-redux"
import { loginUser } from "../store/slices/authSlice"

export default function Login({ navigation }) {
    const dispatch = useDispatch()
    const users = useSelector((state) => state.auth.users)

    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function entrar() {
        const userFound = users.find(u => u.email === email && u.senha === senha)

        if (userFound) {
            dispatch(loginUser(userFound))
            navigation.navigate("Home")
        } else if (email === "admin" && senha === "123") {
            // keep default admin login for dev
            dispatch(loginUser({ nome: "Administrador", email: "admin" }))
            navigation.navigate("Home")
        } else {
            alert("Email ou senha inválidos. Tente se cadastrar.")
        }
    }

    return (
        <View style={styles.background}>
            <View style={styles.container}>

                <Text style={styles.titulo}>Bem vindo</Text>

                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#ccc"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <TextInput
                    placeholder="Senha"
                    placeholderTextColor="#ccc"
                    style={styles.input}
                    secureTextEntry={true}
                    value={senha}
                    onChangeText={setSenha}
                />

                <TouchableOpacity style={styles.botao} onPress={entrar}>
                    <Text style={styles.textoBotao}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: 'transparent', marginTop: 15 }]}
                    onPress={() => navigation.navigate("Cadastro")}
                >
                    <Text style={[styles.textoBotao, { fontSize: 16 }]}>Ir para cadastro</Text>
                </TouchableOpacity>

            </View>
        </View>

    )
}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "#1e1e1e" // Fundo escuro já que tiramos a imagem
    },

    container: {
        backgroundColor: "rgba(0,0,0,0.6)",
        margin: 20,
        padding: 25,
        borderRadius: 15,
        width: "90%",
        maxWidth: 400,
        alignSelf: "center"
    },

    titulo: {
        fontSize: 32,
        color: "#fff",
        textAlign: "center",
        marginBottom: 20,
        fontWeight: "bold"
    },

    input: {
        backgroundColor: "#fff",
        padding: 12,
        marginBottom: 15,
        borderRadius: 8,
        width: "100%"
    },

    botao: {
        backgroundColor: "#3CB043",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
        width: "100%"
    },

    textoBotao: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold"
    }

})