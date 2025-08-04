import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },
  text: {
    fontSize: 14,
    color: "gray",
    marginBottom: 5,
    marginTop: 10,
  },
  title: {
    fontSize: 14,
    color: "black",
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "80%",
    padding: 12,
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: "#fff",
    fontSize: 18,
    marginBottom: 15,
  },
  resultText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "green",
    marginTop: 15,
  },
});

export default function Index() {
  const [distancia, setDistancia] = useState("");
  const [corrente, setCorrente] = useState("");
  const [bitola127v, setBitola127v] = useState<string | null>(null);
  const [bitola220v, setBitola220v] = useState<string | null>(null);

  const calcularTudo = () => {
    const distanciaNum: number = parseFloat(distancia);
    const correnteNum: number = parseFloat(corrente);

    if (isNaN(distanciaNum) || isNaN(correnteNum) || distanciaNum <= 0 || correnteNum <= 0) {
      Alert.alert(
        'Erro de Entrada',
        'Por favor, insira valores numéricos válidos e positivos para Distância e Corrente.'
      );
      setBitola127v(null);
      setBitola220v(null);
      return;
    }

    let resultadoBitola127v: number = (2 * correnteNum * distanciaNum) / 294.64
    setBitola127v(resultadoBitola127v.toFixed(2));

    let resultadoBitola220v: number = (2 * correnteNum * distanciaNum) / 510.4
    setBitola220v(resultadoBitola220v.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CALCULADORA BITOLA</Text>

      <Text style={styles.text}>Distância em metros:</Text>
      <TextInput
        placeholder="Digite a distância"
        value={distancia}
        onChangeText={setDistancia}
        style={styles.input}
        keyboardType="numeric"
      />

      <Text style={styles.text}>Corrente:</Text>
      <TextInput
        placeholder="Digite a corrente em amperes"
        value={corrente}
        onChangeText={setCorrente}
        style={styles.input}
        keyboardType="numeric"
      />

      <Button title="Calcular Bitola" onPress={calcularTudo}></Button>

      {bitola127v !== null && bitola220v !== null && (
        <>
          <Text style={styles.resultText}>A bitola recomendada para Tensão 127V é: {bitola127v}</Text>
          <Text style={styles.resultText}>A bitola recomendada para Tensão 220V é: {bitola220v}</Text>
        </>
      )}
    </View>
  );
}