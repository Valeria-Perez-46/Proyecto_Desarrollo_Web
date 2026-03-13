import { useRouter } from 'expo-router';
import React from 'react';
import { Button, Dimensions, Image, ScrollView, Text, View } from 'react-native';
import { Styles } from "../styles/global-styles2";

const aboutMe = () => {
 const router = useRouter();
 const screenWidth = Dimensions.get('window').width;
  return (
    <ScrollView style={Styles.mainContainer}>
    
         <View style={Styles.headerContainer}>
          <View style={Styles.imageContainer}>
            <Image style={Styles.image} source={require('../../assets/images/perfil.jpeg')}/>
          </View>
    
    
          <View style={Styles.textContainer}>
            <Text style={{fontSize: 26, color: 'white'}}>Who am I?</Text>
            <Text style={{fontSize: 20, color: '#ffd500'}}>Hola! Soy Valeria Pérez Loya</Text>
          </View>
         </View>
    
         <View style={Styles.bodyPrincipal}>
         <View style={Styles.body1}>
    
          <View style={Styles.bodyContainer1}>
            <Text style={{fontSize: 20, color: '#C856F0'}}>Sobre mi</Text>
            <Text style={{fontSize: 15}}>🟣Soy una estudiante universitaria de tecnologias de la informacion y tecnica 
              en programacion. Me caracterizo por ser responsable, terca (a mas no poder), me encanta expresarme con la responsable
              y el maquillaje y soy fiel creyente en el progreso y crecimiento personal dia con dia.
            </Text>
          </View>
    
          <View style={Styles.bodyContainer2}>
            <Text style={{fontSize: 20, color: '#C856F0'}}>Cosas que me gustan</Text>
            <Text style={{fontSize: 15}}>🟣La historia</Text>
            <Text style={{fontSize: 15}}>🟣La moda</Text>
            <Text style={{fontSize: 15}}>🟣El maquillaje</Text>
            <Text style={{fontSize: 15}}>🟣Toda la musica</Text>
            <Text style={{fontSize: 15}}>🟣El cafe</Text>
            <Text style={{fontSize: 15}}>🟣El chocolate (cualquiera)</Text>
            <Text style={{fontSize: 15}}>🟣El color morado, guinda y negro</Text>
            <Text style={{fontSize: 15}}>🟣Los idiomas</Text>
          </View>
    
         </View>
    
         <View style={Styles.body2}>
    
            <View style={Styles.bodyContainer3}>
            <Text style={{fontSize: 20, color: '#C856F0'}}>Rasgos personales</Text>
            <Text style={{fontSize: 15}}>🟣Introvertida</Text>
            <Text style={{fontSize: 15}}>🟣Perfeccionista</Text>
            <Text style={{fontSize: 15}}>🟣Autoexigente</Text>
            <Text style={{fontSize: 15}}>🟣Reservada</Text>
            <Text style={{fontSize: 15}}>🟣Impaciente</Text>
            <Text style={{fontSize: 15}}>🟣Autentica</Text>
            <Text style={{fontSize: 15}}>🟣Atenta</Text>
            <Text style={{fontSize: 15}}>🟣Terca</Text>
          
          </View>
    
          <View style={Styles.bodyContainer6}>
              <Text style={{fontSize: 20, color: '#C856F0'}}>Hobbies</Text>
              <Text style={{fontSize: 15}}>🟣Comer</Text>
              <Text style={{fontSize: 15}}>🟣Cocinar</Text>
              <Text style={{fontSize: 15}}>🟣Ver videos o leer articulos de historia o datos curiosos</Text>
              <Text style={{fontSize: 15}}>🟣Olvidar cosas</Text>
              <Text style={{fontSize: 15}}>🟣Escuchar musica</Text>
              <Text style={{fontSize: 15}}>🟣Dibujar y hacer manualidades (de todo tipo)</Text>
              <Text style={{fontSize: 15}}>🟣Practicar maquillaje</Text>
              <Text style={{fontSize: 15}}>🟣Leer</Text>
              <Text style={{fontSize: 15}}>🟣Hacer ejercicio</Text>
              <Text style={{fontSize: 15}}>🟣Dormir (MUCHO)</Text>
            </View>
    
          </View>
    
          <View style={Styles.body3}>
    
            <View style={Styles.bodyContainer5}>
              <Text style={{fontSize: 20, color: '#C856F0'}}>Datos randoms sobre mi</Text>
              <Text style={{fontSize: 15}}>🟣Mi mente nunca esta en silencio total</Text>
              <Text style={{fontSize: 15}}>🟣Si me subestiman, mejoro en silencio</Text>
              <Text style={{fontSize: 15}}>🟣He tenido glow ups solo por coraje</Text>
              <Text style={{fontSize: 15}}>🟣Tengo memoria selectiva HD</Text>
              <Text style={{fontSize: 15}}>🟣Tengo 1723 pestañas emocionales abiertas al dia</Text>
              <Text style={{fontSize: 15}}>🟣He tenido pensamientos al estilo Cruella de Vil</Text>
            </View>
    
           <View style={Styles.bodyContainer4}>
            <Text style={{fontSize: 20, color: '#C856F0'}}>Currently info</Text>
            <Text style={{fontSize: 16}}>🟣Mi serie favorita del momento es Bridgerton</Text>
            <Text style={{fontSize: 15}}>🟣Mi cancion favorita del momento es Harley Queen</Text>
            <Text style={{fontSize: 15}}>🟣Tengo nuevo termito de cafe</Text>
            <Text style={{fontSize: 15}}>🟣Acabo de aprender a programar en React-Native</Text>
           </View>
    
            
    
          </View>
    
         </View>

         <View style={{ height: 20 }} /> 
         <Button title="Curriculum" onPress={()=> router.push('/curriculum')} color='#C856F0'/>  
         <View style={{ height: 20 }} />  
         <Button title="Horario" onPress={()=> router.push('/')} color='#C856F0' /> 
         <View style={{ height: 20 }} />
         <View style={{ height: 20 }} />
         <View style={{ height: 20 }} />
         <View style={{ height: 20 }} />
         <View style={{ height: 20 }} />
         

        </ScrollView>
  )
}

export default aboutMe