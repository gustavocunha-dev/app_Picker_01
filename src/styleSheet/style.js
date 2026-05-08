import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

    area_fundo:{
        flex:1,
        backgroundColor:'#121212',
        alignItems:'center',
    },

    area_cabecalho:{
        width:'100%',
        height:180,
        justifyContent:'center',
        alignItems:'center',
    },

    img_cabecalho:{
        width:100,
        height:100,
        marginBottom:10,
        borderRadius:50,
        borderWidth:2,
        borderColor:'#BB86FC',
    },

    titulo_cabecalho:{
        fontSize:35,
        color:'#BB86FC',
        fontWeight:'bold',
    },

    area_conteudo:{
        width:'90%',
        padding:20,
        borderRadius:16,
        marginTop:20,
        backgroundColor:'#1E1E1E',
        borderWidth:1,
        borderColor:'#2C2C2C',
        shadowColor:'#000',
        shadowOffset:{ width:0, height:4 },
        shadowOpacity:0.4,
        shadowRadius:6,
        elevation:8,
    },

    texto_conteudo:{
        fontSize:24,
        marginBottom:20,
        color:'#E0E0E0',
    },

    inputNome_conteudo:{
        width:'100%',
        height:50,
        borderWidth:1,
        borderRadius:12,
        borderColor:'#BB86FC',
        marginBottom:20,
        paddingLeft:10,
        fontSize:20,
        backgroundColor:'#2C2C2C',
        color:'#E0E0E0',
        shadowColor:'#BB86FC',
        shadowOffset:{ width:0, height:2 },
        shadowOpacity:0.2,
        shadowRadius:4,
        elevation:3,
    },

    slider1:{
        width:'100%',
        height:40,
        marginBottom:20,
    },

    botao_conteudo:{
        width:120,
        height:120,
        borderRadius:100,
        backgroundColor:'#BB86FC',
        justifyContent:'center',
        alignItems:'center',
        alignSelf:'center',
        marginTop:20,
        borderWidth:2,
        borderColor:'#9B66DC',
        shadowColor:'#BB86FC',
        shadowOffset:{ width:0, height:6 },
        shadowOpacity:0.5,
        shadowRadius:10,
        elevation:12,
    },

    texto_botao:{
        color:'#121212',
        fontSize:22,
        fontWeight:'bold',
        textAlign:'center',
    },

    area_rodape:{
        marginTop:20,
        alignItems:'center',
    },

    texto_rodape:{
        fontSize:20,
        color:'#888888',
    },

});