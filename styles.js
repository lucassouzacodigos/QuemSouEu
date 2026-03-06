import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
    tela: {
        justifyContent: "space-around",
        alignItems: "center",
        paddingHorizontal:20,
        height:"100%",
        width:"100%"
    },
    palavra: {
        fontSize: 80,
        fontWeight: "bold",
        textAlign: "center",
    },
    titulo: {
        fontSize: 36,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    instrucao: {
        fontSize: 18,
        textAlign: "center",
        marginBottom: 30,
    },
    botao:{
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    textoBotao: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },

    timer: {
        fontSize: 30,
        fontWeight: "bold",
        backgroundColor: "black",
        color: "white",
        padding: 10,
        borderRadius: 30,
        textAlign: "center",
  }
})