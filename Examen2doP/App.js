import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View, Pressable } from 'react-native';

export default function App () {
 
 

 const tarjetaActividad = [
  {tarjeta:'Practica Programción', descrip: 'programa para llorar con la materia', activado:false},
  {tarjeta:'Practica Calcúlo Integral ', descrip: 'Tablas de multiplicar de l al 10',activado:false},
  {tarjeta:'Practicas Servicio Social', descrip:'Servicio con la maestra Ana lira',activado:false}

 ];
  return (
    <SafeAreaView>
      <Text style ={styles.titulo}>Mi Dia universitario</Text>

      <Text style ={styles.subtitulo}>Actividades del alumno</Text>

      <Text style ={styles.subsubtitulo}>Hola, Bro</Text>

      <Text style = {styles.subsubsubtitulo}>Hoy es un buen dia para cumplir tus objetivos</Text>

      if(tarjetaActividad){
        <Pressable
         onPress ={tarjetaActividad}>
          <Text>Ver Actividad</Text>

         </Pressable>
        
      }
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
 
titulo: {
  fontsize : 60000,
  fontWeight : 'bold',
  color : '#000000',
  textAlign : 'center',
  marginBottom : 25
},

subtitulo: {
  fontsize : 60000,
  fontWeight : 'bold',
  color : '#000000',
  textAlign : 'center',
  marginBottom : 15
},

subtitulo: { 
  fontsize : 60000,
  fontWeight : 'bold',
  color : '#000000',
  textAlign : 'center',
  marginBottom : 15

}
});
