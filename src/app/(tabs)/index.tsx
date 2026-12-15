

import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const router = useRouter();

  const total = activites.length;

  const completes = activites.filter(
    (a) => a.placesRestantes === 0
  ).length;

  const disponibles = activites.filter(
    (a) => a.placesRestantes > 0
  ).length;

  const places = activites.reduce(
    (somme, a) => somme + a.placesRestantes,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>

      <Text style={styles.info}>
        Nombre d'activités : {total}
      </Text>

      <Text style={styles.info}>
        Activités complètes : {completes}
      </Text>

      <Text style={styles.info}>
        Activités disponibles : {disponibles}
      </Text>

      <Text style={styles.info}>
        Total des places restantes : {places}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/activites')}
      >
        <Text style={styles.buttonText}>
          Toutes les activités
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/activites',
            params: {
              categorie: 'atelier',
              disponibles: '1',
            },
          })
        }
      >
        <Text style={styles.buttonText}>
          Ateliers disponibles
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    gap: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  info: {
    fontSize: 17,
  },
  button: {
    backgroundColor: '#1565C0',
    padding: 15,
    borderRadius: 10,
    marginTop: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
