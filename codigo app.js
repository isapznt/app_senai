import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Alert,
  Platform,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";

export default function App() {
  const [telaAtual, setTelaAtual] = useState("bemvindo");
  const [contadorTestes, setContadorTestes] = useState(0);

  function mostrarMensagem() {
    const novoContador = contadorTestes + 1;
    setContadorTestes(novoContador);

    const mensagens = [
      "✅ Ambiente funcionando perfeitamente!",
      "🚀 Expo e React Native prontos para o curso!",
      "💜 Bem-vindo ao mundo do mobile!",
      "🎓 Você está no caminho certo, dev!",
    ];

    const msg = mensagens[(novoContador - 1) % mensagens.length];
    const titulo = "Teste #" + novoContador;

    if (Platform.OS === "web") {
      alert(titulo + "\n" + msg);
    } else {
      Alert.alert(titulo, msg);
    }
  }

  function TelaBemVindo() {
    return (
      <View style={styles.telaContainer}>
        <View style={styles.logoContainer}>
          <Image
            source={require("./assets/logosenai.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.titulo}>Bem-vindo ao App da Escola!</Text>

        <Text style={styles.texto}>
          Este é o seu primeiro app em React Native com Expo!
        </Text>

        {contadorTestes > 0 && (
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeTexto}>
              🧪 App testado {contadorTestes}x
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.botao}
          onPress={mostrarMensagem}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotao}>Testar Aplicação</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => setTelaAtual("sobre")}
          activeOpacity={0.7}
        >
          <Text style={styles.textoBotaoSecundario}>Sobre o Curso →</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function TelaSobre() {
    const cards = [
      {
        emoji: "📱",
        titulo: "Desenvolvimento Mobile",
        desc: "Aprenda a criar apps para Android e iOS usando React Native e Expo.",
      },
      {
        emoji: "⚛️",
        titulo: "React Native",
        desc: "Framework baseado em React para construir interfaces nativas de alta performance.",
      },
      {
        emoji: "🛠️",
        titulo: "Expo",
        desc: "Plataforma que simplifica o desenvolvimento e permite testar em tempo real.",
      },
      {
        emoji: "🎯",
        titulo: "Objetivo",
        desc: "Formar desenvolvedores mobile prontos para o mercado de trabalho.",
      },
    ];

    return (
      <ScrollView
        contentContainerStyle={styles.telaContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.tituloSobre}>Sobre o Curso</Text>

        {cards.map((item, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <View style={styles.cardTextos}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.botao}
          onPress={() => setTelaAtual("bemvindo")}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotao}>← Voltar</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {telaAtual === "bemvindo" ? <TelaBemVindo /> : <TelaSobre />}
    </SafeAreaView>
  );
}

const ROXO = "#ffffff";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ROXO,
  },

  telaContainer: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  logoContainer: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    padding: 16,
    marginBottom: 32,
  },

  logo: {
    width: 300,
    height: 130,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "center",
    marginBottom: 14,
  },

  texto: {
    fontSize: 16,
    color: "rgba(0, 0, 0, 0.85)",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
    maxWidth: 300,
  },

  tituloSobre: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 28,
    textAlign: "center",
  },

  badgeContainer: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  badgeTexto: {
    color: "#000000",
    fontSize: 13,
    fontWeight: "600",
  },

  botao: {
    backgroundColor: "#ff0202",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 14,
    marginBottom: 14,
    width: "55%",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },

  textoBotao: {
    color: ROXO,
    fontSize: 17,
    fontWeight: "bold",
  },

  botaoSecundario: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.6)",
    width: "100%",
    alignItems: "center",
  },

  textoBotaoSecundario: {
    color: "#ff0505",
    fontSize: 15,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "rgba(188, 188, 188, 0.35)",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgb(241, 241, 241)",
  },

  cardEmoji: {
    fontSize: 26,
    marginRight: 14,
    marginTop: 2,
  },

  cardTextos: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 4,
  },

  cardDesc: {
    fontSize: 13,
    color: "rgba(0, 0, 0, 0.8)",
    lineHeight: 20,
  },
});
