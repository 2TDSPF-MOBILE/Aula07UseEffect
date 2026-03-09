import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useState,useEffect } from 'react';

export default function App() {
  //Criando um estado para o contador...
  const[contador,setContador]=useState(0)

  //Criando estado para usuário
  const[usuario,setUsuario]=useState([])

  //Estruturando o useEffect
  useEffect(()=>{
    async function buscarUsuario() {
     try {
      // Usando uma API que está ativa no momento
      const response = await fetch("https://zenquotes.io/api/random");
      
      if (!response.ok) throw new Error("Erro na rede");

      const data = await response.json();
      
      console.log(data)
      setUsuario(data[0] || data); 
    } catch (error) {
      console.error("Ixi, deu ruim:", error);
    }
  }
    //Chamando a função...
    buscarUsuario()
  },[])

  return (
    <View style={styles.container}>
      <Text style={styles.fontGrande}>Valor:{contador}</Text>
      <Button 
        title='Aumentar' 
        onPress={()=>setContador(contador+1)}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontGrande:{
    fontSize:26,
    fontWeight:"600"
  }
});
