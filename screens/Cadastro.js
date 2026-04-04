import React, { useState } from "react"
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from "react-native"
import { useDispatch } from "react-redux"
import { registerUser } from "../store/slices/authSlice"

export default function Cadastro({ navigation }) {
    const dispatch = useDispatch()

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function cadastrar() {
        if (!nome || !email || !senha) {
            alert("Preencha todos os campos!")
            return
        }

        dispatch(registerUser({ nome, email, senha }))
        alert("Usuário cadastrado com sucesso!")
        navigation.navigate("Login")
    }

    return (
        <View style={styles.background}>
            <View style={styles.container}>

                <Text style={styles.titulo}>Cadastro</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Nome"
                    placeholderTextColor="#ccc"
                    value={nome}
                    onChangeText={setNome}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#ccc"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Senha"
                    placeholderTextColor="#ccc"
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry={true}
                />

                <TouchableOpacity style={styles.botao} onPress={cadastrar}>
                    <Text style={styles.textoBotao}>Cadastrar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, { backgroundColor: 'transparent', marginTop: 15 }]}
                    onPress={() => navigation.navigate("Login")}
                >
                    <Text style={[styles.textoBotao, { fontSize: 16 }]}>Voltar para Login</Text>
                </TouchableOpacity>

            </View>
        </View>

    )

}

const styles = StyleSheet.create({

    background: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "#121214"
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