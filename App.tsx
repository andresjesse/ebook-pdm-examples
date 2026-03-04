import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

// import dos componentes
import Header from "./components/Header";
import Chat from "./components/Chat";
import Footer from "./components/Footer";

// Export do componente atual (neste caso, o App é o componente principal da aplicação, o ponto de entrada)
export default function App() {
  // Antes do retorno, você pode ter qualquer lógica typescript.

  // O retorno sempre será uma Tag TSX (uma representação visual do componente)
  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.chatList}>
        <Chat />
        <Chat />
        <Chat />
      </View>

      <Footer />
    </View>
  );
}

// Opcionalmente, o componente pode ter a definição de estilos
const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chatList: {
    flex: 1,
    width: "100%",
  },
});
