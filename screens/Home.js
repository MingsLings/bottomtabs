import { Text, View } from "react-native";
import styles from "../styles";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.textotitulo}>Uau legal!</Text>
      <Text style={styles.textosubtitulo}>Se mata!</Text>
    </View>
  );
};