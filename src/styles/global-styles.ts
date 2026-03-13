import { Dimensions, StyleSheet } from 'react-native';

// Obtenemos el ancho de la pantalla
const screenWidth = Dimensions.get('window').width;

export const Styles = StyleSheet.create({ 

    sheduleContainer: {
        width: '100%',
        padding: 20,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap', // permite que bajen si no caben
        paddingHorizontal: 10,
    },

    header: {
        flex: 1, //ocupa el mismo espacio que los demás
        fontWeight: 'bold', // texto en negrita
        borderWidth: 1, // dibuja el borde
        padding: 5, // borde interior
        backgroundColor: '#d17cee', //color de relleno
        textAlign: 'center', //texto centrado
        borderRadius: 10,
        fontSize: 20
    },
    cell: {
        flex: 1,
        borderWidth: 1,
        padding: 5,
        textAlign: 'center',
        borderRadius: 10,
        backgroundColor: '#e4c9ed',
        fontSize: 14
    },

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    mainContainer: {
        flex: 1
    },
    
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center', // centra verticalmente
        justifyContent: 'space-around', // distribuye mejor
        height: 230,
        backgroundColor: '#5946B8',
        paddingHorizontal: 20,
        flexWrap: 'wrap' // para que no se rompa en móvil
    },

    imageContainer :{
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
    },
    
    image :{
        width: 180,
        height: 180,
        borderRadius: 100,
        borderWidth: 1, // dibuja el borde
        borderColor: 'white',
        
    },

    textContainer :{
        gap: 5,
        marginVertical: 10,
    },

    bodyPrincipal: {
        backgroundColor: '#F3F4F6'
    },

    body1: {
        flexDirection: 'row',
        flexWrap: 'wrap', // responsive
        justifyContent: 'center',
    },
    
    bodyContainer1: {
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%', 
        // 30% en pantallas grandes, 90% en celular
        padding: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        marginVertical: 20,
        marginRight: 10
    },

    bodyContainer2: {
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 8,
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        marginVertical: 20,
    },

    body2: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center'
    }, 

    bodyContainer3: {
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 8,
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        marginVertical: 20,
        marginRight: 10
    },

    bodyContainer4: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        width: screenWidth > 768 ? '40%' : '90%',
        padding: 15,
        borderRadius: 15,
        marginVertical: 20,
    },

    body3: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },

    bodyContainer5: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 5,
        borderRadius: 15,
        marginVertical: 20,
        marginRight: 10
    },

    bodyContainer6: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 8,
        borderRadius: 15,
        marginVertical: 20
    },

    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    headerContainer2: {
        backgroundColor: '#C856F0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 230,
        paddingHorizontal: 20,
        flexWrap: 'wrap'
    },

})