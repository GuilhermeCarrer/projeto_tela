import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from 'expo-location';
import openDB from "../database/db";

const db = openDB();

export default function HomeScreen({ navigation }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [posicao, setPosicao] = useState(null);

    
    useEffect(() => {
        const carregarTema = async () => {
            const temaSalvo = await AsyncStorage.getItem('@dark_mode');
            if (temaSalvo !== null) {
                setIsDarkMode(JSON.parse(temaSalvo));
            }
        };
        carregarTema();
    }, []);

    
    const alternarTema = async () => {
        const novoValor = !isDarkMode;
        setIsDarkMode(novoValor);
        await AsyncStorage.setItem('@dark_mode', JSON.stringify(novoValor));
    };

    const pegarLocalizacao = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert("Erro", "Permissão negada");
            return;
        }

        let atual = await Location.getCurrentPositionAsync({});
        setPosicao(atual.coords);

        try {
            
            await db.runAsync(
                'INSERT INTO localizacoes (latitude, longitude) VALUES (?, ?)',
                [atual.coords.latitude, atual.coords.longitude]
            );
            Alert.alert("Sucesso", "Localização gravada!");
        } catch (erro) {
            console.log(erro);
        }
    };

    return (
        
        <View style={[styles.container, isDarkMode ? styles.bgDark : styles.bgLight]}>
            <Text style={[styles.texto, isDarkMode ? styles.textWhite : styles.textBlack]}>
                {isDarkMode ? "Modo Escuro Ativo" : "Modo Claro Ativo"}
            </Text>
            
            <View style={styles.espacoBotao}>
                <Button title="Trocar Tema" onPress={alternarTema} color="#666" />
            </View>

            <View style={styles.espacoBotao}>
                <Button title="Capturar Localização" onPress={pegarLocalizacao} color="#4CAF50" />
            </View>

            <View style={styles.espacoBotao}>
                <Button title="Ver Histórico" onPress={() => navigation.navigate("Details")} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    bgLight: { backgroundColor: '#fff' },
    bgDark: { backgroundColor: '#333' },
    textWhite: { color: '#fff' },
    textBlack: { color: '#000' },
    texto: { fontSize: 20, marginBottom: 20 },
    espacoBotao: { marginVertical: 10, width: '80%' }
});