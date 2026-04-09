import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage"; 
import openDB from "../database/db";

const db = openDB();

export default function Details() {
    const [lista, setLista] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false); 

    const buscarDados = async () => {
        
        const tema = await AsyncStorage.getItem('@dark_mode');
        if (tema !== null) setIsDarkMode(JSON.parse(tema));

        
        try {
            const resultado = await db.getAllAsync('SELECT * FROM localizacoes');
            setLista(resultado);
        } catch (erro) { console.log(erro); }
    };

    useEffect(() => {
        buscarDados();
    }, []);

    return (
        <View style={[styles.container, isDarkMode ? styles.bgDark : styles.bgLight]}>
            <Text style={[styles.titulo, isDarkMode ? styles.textWhite : styles.textBlack]}>
                Histórico de Lugares
            </Text>
            
            <FlatList
                data={lista}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.item, { borderBottomColor: isDarkMode ? '#555' : '#eee' }]}>
                        <Text style={isDarkMode ? styles.textWhite : styles.textBlack}>ID: {item.id}</Text>
                        <Text style={isDarkMode ? styles.textWhite : styles.textBlack}>Lat: {item.latitude}</Text>
                        <Text style={isDarkMode ? styles.textWhite : styles.textBlack}>Long: {item.longitude}</Text>
                    </View>
                )}
            />
            <Button title="Atualizar" onPress={buscarDados} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    bgLight: { backgroundColor: '#fff' },
    bgDark: { backgroundColor: '#333' },
    textWhite: { color: '#fff' },
    textBlack: { color: '#000' },
    titulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
    item: { padding: 10, borderBottomWidth: 1, marginBottom: 10 }
});