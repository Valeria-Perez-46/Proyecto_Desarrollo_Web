import { useRouter } from 'expo-router';
import React from 'react';
import { Button, Dimensions, Image, ScrollView, Text, View } from 'react-native';
import { Styles } from "../styles/global-styles";

const Curriculum = () => {
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;

  return (
    <ScrollView style={Styles.mainContainer}>

     <View style={Styles.headerContainer}>
      <View style={Styles.imageContainer}>
        <Image style={Styles.image} source={require('../../assets/images/perfil.jpeg')}/>
      </View>


      <View style={Styles.textContainer}>
        <Text style={{fontSize: 26, color: 'white'}}>Valeria Perez Loya</Text>
        <Text style={{fontSize: 20, color: '#C7AF38'}}>Ingeniera en Tecnologías de la Información</Text>
      </View>
     </View>

     <View style={Styles.bodyPrincipal}>
     <View style={Styles.body1}>

      <View style={Styles.bodyContainer1}>
        <Text style={{fontSize: 20, color: '#5946B8'}}>Contacto</Text>
        <Text style={{fontSize: 15}}>🟣Telefono: 614-759-0788</Text>
        <Text style={{fontSize: 15}}>🟣Email: vpl20052006@gmail.com</Text>
        <Text style={{fontSize: 15}}>🟣Domicilio: Colonia 2 de octubre, calle martirez de tlatelolco</Text>
        <Text style={{fontSize: 15}}>🟣Fecha de nacimiento: 20/06/2006</Text>
        <Text style={{fontSize: 15}}>🟣Página: www.valeriap.com</Text>
      </View>

      <View style={Styles.bodyContainer2}>
        <Text style={{fontSize: 20, color: '#5946B8'}}>Perfil profesional</Text>
        <Text style={{fontSize: 15}}>Soy una estudiante de Tecnologias de la Información muy interesada en crecer y formar parte de un corporativo en donde pueda 
          hacer crecer mis habilidades blandas y duras. Me interesa desarrollarme en el área de desarrollo web y bases datos y especializarme en ello.
          Tengo experiencia con programacion web con react, react native, html, css y JavaScript. Experiencia simulacion de redes con VLAN y DHCP en Packet Tracer.
          Ademas de experiencia con bases de datos en MySQL.
        </Text>
      </View>

     </View>

     <View style={Styles.body2}>

        <View style={Styles.bodyContainer3}>
        <Text style={{fontSize: 20, color: '#5946B8'}}>Habilidades tecnicas</Text>
        <Text style={{fontSize: 15}}>🟣Programacion (Python, Java)</Text>
        <Text style={{fontSize: 15}}>🟣Programacion web (HTML, CSS, JavaScript)</Text>
        <Text style={{fontSize: 15}}>🟣Bases de datos (MYSQL)</Text>
        <Text style={{fontSize: 15}}>🟣Redes (Configuracion de VLAN, LAN, WAN, DHCP, Packet Tracer)</Text>
        <Text style={{fontSize: 15}}>🟣Conceptos de DNS</Text>
        <Text style={{fontSize: 15}}>🟣Español (Nativo)</Text>
        <Text style={{fontSize: 15}}>🟣Ingles nivel intermedio (B1 en proceso)</Text>
        <Text style={{fontSize: 15}}>🟣Tecnico en programacion (CBTIS 122)</Text>
      
      </View>

      <View style={Styles.bodyContainer6}>
          <Text style={{fontSize: 20, color: '#5946B8'}}>Habilidades blandas</Text>
          <Text style={{fontSize: 15}}>🟣Trabajo en equipo</Text>
          <Text style={{fontSize: 15}}>🟣Colaboracion</Text>
          <Text style={{fontSize: 15}}>🟣Responsabilidad</Text>
          <Text style={{fontSize: 15}}>🟣Comunicacion efectiva</Text>
          <Text style={{fontSize: 15}}>🟣Perseverancia</Text>
          <Text style={{fontSize: 15}}>🟣Trabajo bajo presion</Text>
          <Text style={{fontSize: 15}}>🟣Autocritica</Text>
          <Text style={{fontSize: 15}}>🟣Resiliencia</Text>
          <Text style={{fontSize: 15}}>🟣Adaptabilidad</Text>
          <Text style={{fontSize: 15}}>🟣Mentalidad de crecimiento</Text>
        </View>

      </View>

      <View style={Styles.body3}>

        <View style={Styles.bodyContainer5}>
          <Text style={{fontSize: 20, color: '#5946B8'}}>Formacion Academica</Text>
          <Text style={{fontSize: 16}}>🟣Ingeniería en Tecnológias de la Información</Text>
          <Text style={{fontSize: 15}}>Universidad Tecnológica de Chihuahua BIS ( 2024 - Actual )</Text>
          <Text style={{fontSize: 16}}>🟣Técnico en Programación</Text>
          <Text style={{fontSize: 15}}>CBTIS 122 (2021 - 2024)</Text>
        </View>

       <View style={Styles.bodyContainer4}>
        <Text style={{fontSize: 20, color: '#5946B8'}}>Experiencia academica</Text>
        <Text style={{fontSize: 16}}>🟣Proyecto de Red Empresarial</Text>
        <Text style={{fontSize: 15}}>Diseño e implementacion de una red segmentada por VLAN para diferentes
          departamentos. Configuracion de DHCP, STP, WLAN y ruteo inter-VLAN. Pruebas de conectividad
          y verificacion de funcionamiento mediante envio de paquetes.
        </Text>
        <Text style={{fontSize: 16}}>🟣Proyecto de Base de Datos</Text>
        <Text style={{fontSize: 15}}>Diseño de bases de datos basica en MySQL</Text>
        <Text style={{fontSize: 15}}>Creacion de tablas, relaciones y consultas basicas (SELECT, INSERT, UPDATE, DELETE, correlacion 
          y relacion de tablas). Organizacion de informacion para sistema sencillo.
        </Text>
        <Text style={{fontSize: 16}}>🟣Desarrollo Web</Text>
        <Text style={{fontSize: 15}}>Creacion de sitios estaticos utilizando HTML, CSS, JavaScript, React y React-Native.
          Diseño de estructura, estilos y organizacion de contenido.
        </Text>

       </View>

        

      </View>

     </View>

     <View style={{ height: 20 }} />
     <Button title="About Me" onPress={()=> router.push('/aboutMe')} color='#5946B8'/>  
     <View style={{ height: 20 }} />
     <Button title="Horario" onPress={()=> router.push('/')} color='#5946B8' /> 
     <View style={{ height: 20 }} />
     <View style={{ height: 20 }} />
     <View style={{ height: 20 }} />

    </ScrollView>
  )
}

export default Curriculum;