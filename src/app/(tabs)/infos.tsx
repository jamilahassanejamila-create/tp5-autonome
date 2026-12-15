
import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>

      <Text style={styles.text}>
        Faculté des Sciences Appliquées
      </Text>

      <Text style={styles.text}>
        Filière : IAIL S5
      </Text>

      <Text style={styles.text}>
        Application : CampusActivités
      </Text>

      <Text style={styles.text}>
        Les données sont stockées localement.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text: {
    fontSize: 17,
    textAlign: 'center',
  },
});
