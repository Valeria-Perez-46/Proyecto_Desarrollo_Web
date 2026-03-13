import { useRouter } from 'expo-router';
import React from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { Styles } from "../styles/global-styles";

const Schedule = () => {
  const datos = [
  { col1: 'Hora', col2: 'Lunes', col3: 'Martes', col4: 'Miercoles', col5: 'Jueves', col6: 'Viernes' },
  { hora: '7:00 am', lunes: 'Análisis y diseño de software', martes: '404 NOT FOUND', miercoles: 'Etica profesional', jueves: 'Moviles/Web', viernes: 'Análisis y diseño de software' },
  { hora: '8:00 am', lunes: 'Análisis y diseño de software', martes: 'Etica profesional', miercoles: 'Análisis y diseño de software', jueves: 'Moviles/Web', viernes: 'Estructura de datos' },
  { hora: '9:00 am', lunes: 'Moviles/Web', martes: 'Etica profesional', miercoles: 'Calculo de varias variables', jueves: 'Estructura de datos', viernes: 'Moviles/Web' },
  { hora: '10:00 am', lunes: 'Idiomas', martes: 'Idiomas', miercoles: 'Idiomas', jueves: 'Idiomas', viernes: 'Calculo de varias variables' },
  { hora: '11:00 am', lunes: 'Idiomas', martes: 'Idiomas', miercoles: 'Idiomas', jueves: 'Idiomas', viernes: 'Calculo de varias variables' },
  { hora: '12:00 pm', lunes: 'Moviles/Web', martes: 'Moviles/Web', miercoles: 'Moviles/Web', jueves: 'Calculo de varias variables', viernes: 'Moviles/Web' },
  { hora: '1:00 pm', lunes: 'Estructura de datos', martes: 'Moviles/Web', miercoles: 'Moviles/Web', jueves: 'Calculo de varias variables', viernes: 'Moviles/Web' },
  { hora: '2:00 pm', lunes: 'Estructura de datos', martes: 'Análisis y diseño de software', miercoles: 'Estructura de datos', jueves: '404 NOT FOUND', viernes: 'Etica profesional' }
];
  const router = useRouter();
  return (

    <ScrollView style={Styles.sheduleContainer}>

      {datos.map((item, index) => (
        <View style={Styles.row} key={index}>
      
        {index === 0 ? (

      <>

        <Text style={Styles.header}>{item.col1}</Text>
        <Text style={Styles.header}>{item.col2}</Text>
        <Text style={Styles.header}>{item.col3}</Text>
        <Text style={Styles.header}>{item.col4}</Text>
        <Text style={Styles.header}>{item.col5}</Text>
        <Text style={Styles.header}>{item.col6}</Text>

      </>

        ) : (
      <>
        <Text style={Styles.cell}>{item.hora}</Text>
        <Text style={Styles.cell}>{item.lunes}</Text>
        <Text style={Styles.cell}>{item.martes}</Text>
        <Text style={Styles.cell}>{item.miercoles}</Text>
        <Text style={Styles.cell}>{item.jueves}</Text>
        <Text style={Styles.cell}>{item.viernes}</Text>
      </>

        )}

    </View>
    ))}

    <View style={{ height: 20 }} />
    <Button title="Curriculum" onPress={()=> router.push('/curriculum')} color='#d17cee'/>
    <View style={{ height: 20 }} />
    <Button title="About Me" onPress={()=> router.push('/aboutMe')} color='#d17cee'/>
    <View style={{ height: 20 }} />
    <View style={{ height: 20 }} />
    <View style={{ height: 20 }} />

    </ScrollView>
  );
};

export default Schedule;