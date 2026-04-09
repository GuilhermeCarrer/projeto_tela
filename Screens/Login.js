import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({ navigation }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

 
  useEffect(() => {
    const carregarTema = async () => {
      try {
        const temaSalvo = await AsyncStorage.getItem('@dark_mode');
        if (temaSalvo !== null) {
          setIsDarkMode(JSON.parse(temaSalvo));
        }
      } catch (error) {
        console.log("Erro ao carregar tema no Login:", error);
      }
    };
    carregarTema();
  }, []);

  const fazerLogin = async () => {
    if (nome === '' || senha === '') {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    try {
      const dados = { nome, senha };
      await AsyncStorage.setItem('@pessoa', JSON.stringify(dados));
      navigation.navigate('Home');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    
    <View style={[styles.tela, isDarkMode ? styles.bgDark : styles.bgLight]}>
      <Text style={[styles.titulo, isDarkMode ? styles.textWhite : styles.textBlack]}>
        Login do App
      </Text>

      <TextInput
        style={[styles.input, isDarkMode ? styles.inputDark : styles.inputLight]}
        placeholder="Seu nome"
        placeholderTextColor={isDarkMode ? "#ccc" : "#999"}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={[styles.input, isDarkMode ? styles.inputDark : styles.inputLight]}
        placeholder="Sua senha"
        placeholderTextColor={isDarkMode ? "#ccc" : "#999"}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true}
      />

      <View style={styles.botoes}>
        <Button title="Entrar" onPress={fazerLogin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  bgLight: { backgroundColor: '#fff' },
  bgDark: { backgroundColor: '#333' },
  textBlack: { color: '#000' },
  textWhite: { color: '#fff' },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10
  },
  inputLight: {
    borderColor: '#ccc',
    color: '#000',
    backgroundColor: '#fff'
  },
  inputDark: {
    borderColor: '#555',
    color: '#fff',
    backgroundColor: '#444'
  },
  botoes: {
    marginTop: 10
  }
});