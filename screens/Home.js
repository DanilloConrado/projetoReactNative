import React, { useEffect } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native"
import { useSelector, useDispatch } from "react-redux"
import { logoutUser } from "../store/slices/authSlice"

export default function Home({ navigation }) {
    const currentUser = useSelector((state) => state.auth.currentUser)
    const dispatch = useDispatch()

    useEffect(() => {
        console.log("Tela Home carregou")
    }, [])

    function sair() {
        dispatch(logoutUser())
        navigation.navigate("Login")
    }

    return (
        <View style={styles.background}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                {/* Cabeçalho / Saudação */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.saudacao}>Olá,</Text>
                        <Text style={styles.nomeUsuario}>{currentUser ? currentUser.nome : "Visitante"}</Text>
                        {currentUser && (
                            <Text style={styles.emailUsuario}>{currentUser.email}</Text>
                        )}
                    </View>
                    <TouchableOpacity style={styles.botaoSairHeader} onPress={sair}>
                        <Text style={styles.textoBotaoSair}>Sair</Text>
                    </TouchableOpacity>
                </View>

                {/* Resumo Dashboard */}
                <Text style={styles.sectionTitle}>Visão Geral da Barbearia</Text>
                <View style={styles.cardsWrapper}>
                    <View style={styles.cardsRow}>
                        <View style={[styles.cardHalf, { borderTopColor: '#0A84FF', borderTopWidth: 4 }]}>
                            <Text style={styles.cardIcon}>👥</Text>
                            <Text style={styles.cardTitle}>Total Clientes Cadastrados</Text>
                            <Text style={styles.cardValue}>0</Text>
                        </View>

                        <View style={[styles.cardHalf, { borderTopColor: '#30D158', borderTopWidth: 4 }]}>
                            <Text style={styles.cardIcon}>✂️</Text>
                            <Text style={styles.cardTitle}>Serviços Feitos</Text>
                            <Text style={styles.cardValue}>0 Hoje</Text>
                        </View>
                    </View>

                    <View style={[styles.cardsRow, { marginTop: 15 }]}>
                        <View style={[styles.cardHalf, { borderTopColor: '#FF9F0A', borderTopWidth: 4 }]}>
                            <Text style={styles.cardIcon}>⭐</Text>
                            <Text style={styles.cardTitle}>Retenção de Clientes</Text>
                            <Text style={styles.cardValue}>0%</Text>
                        </View>

                        <View style={[styles.cardHalf, { borderTopColor: '#FF453A', borderTopWidth: 4 }]}>
                            <Text style={styles.cardIcon}>📦</Text>
                            <Text style={styles.cardTitle}>Estoque de Produtos</Text>
                            <Text style={styles.cardValue}>0 Baixos</Text>
                        </View>
                    </View>
                </View>

                {/* Atividades Recentes */}
                <Text style={styles.sectionTitle}>Próximos Horários & Avisos</Text>
                <View style={styles.activityContainer}>
                    <View style={styles.activityItem}>
                        <Text style={styles.activityIcon}>📅</Text>
                        <View style={styles.activityTextContainer}>
                            <Text style={styles.activityTitle}>Corte + Barba - João Silva</Text>
                            <Text style={styles.activityTime}>Em 15 min • R$ 80</Text>
                        </View>
                    </View>
                    <View style={styles.activityItem}>
                        <Text style={styles.activityIcon}>💇‍♂️</Text>
                        <View style={styles.activityTextContainer}>
                            <Text style={styles.activityTitle}>Corte Infantil - Lucas</Text>
                            <Text style={styles.activityTime}>Em 45 min • R$ 40</Text>
                        </View>
                    </View>
                    <View style={[styles.activityItem, { borderBottomWidth: 0 }]}>
                        <Text style={styles.activityIcon}>⚠️</Text>
                        <View style={styles.activityTextContainer}>
                            <Text style={styles.activityTitle}>Estoque: Pomada Fox acabando</Text>
                            <Text style={styles.activityTime}>Aviso gerado há 2 horas</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: "#121214"
    },
    scrollContainer: {
        padding: 20,
        paddingTop: 60,
        paddingBottom: 40
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    saudacao: {
        fontSize: 16,
        color: '#A0A0A5'
    },
    nomeUsuario: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF'
    },
    emailUsuario: {
        fontSize: 12,
        color: '#7C7C8A',
        marginTop: 2
    },
    botaoSairHeader: {
        backgroundColor: 'rgba(211, 47, 47, 0.2)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    textoBotaoSair: {
        color: '#ff5252',
        fontWeight: 'bold'
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFF',
        marginBottom: 15,
        marginTop: 10
    },
    cardsWrapper: {
        marginBottom: 30,
    },
    cardsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardHalf: {
        backgroundColor: '#202024',
        borderRadius: 12,
        padding: 15,
        width: '48%',
        alignItems: 'flex-start',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    cardIcon: {
        fontSize: 20,
        marginBottom: 8
    },
    cardTitle: {
        fontSize: 12,
        color: '#A0A0A5',
        marginBottom: 5
    },
    cardValue: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#FFF'
    },
    activityContainer: {
        backgroundColor: '#202024',
        borderRadius: 12,
        padding: 15,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#323238'
    },
    activityIcon: {
        fontSize: 20,
        marginRight: 15
    },
    activityTextContainer: {
        flex: 1
    },
    activityTitle: {
        color: '#E1E1E6',
        fontSize: 15,
        fontWeight: '500'
    },
    activityTime: {
        color: '#7C7C8A',
        fontSize: 12,
        marginTop: 3
    }
})