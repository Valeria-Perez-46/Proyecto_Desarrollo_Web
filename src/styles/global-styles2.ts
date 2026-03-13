import { Dimensions, StyleSheet } from 'react-native';
const screenWidth = Dimensions.get('window').width;

export const Styles = StyleSheet.create({ 

    mainContainer: {
        flex: 1
    },
    
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center', // centra verticalmente
        justifyContent: 'space-around', // distribuye mejor
        height: 230,
        backgroundColor: '#C856F0',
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
        borderRadius: 90, // mitad del tamaño para círculo perfecto
        borderWidth: 2,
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
        padding: 15,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        marginVertical: 20,
        marginRight: 10
    },

    bodyContainer2: {
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 15,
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
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 15,
        borderRadius: 15,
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
        padding: 15,
        borderRadius: 15,
        marginVertical: 20,
        marginRight: 10
    },

    bodyContainer6: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        width: screenWidth > 768 ? '30%' : '90%',
        padding: 15,
        borderRadius: 15,
        marginVertical: 20,
    },

    /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

})