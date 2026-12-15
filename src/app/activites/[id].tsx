
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>
        <Button
          title="Retour"
          onPress={() => router.replace('/(tabs)/activites')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>

      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>
      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscrits}</Text>
      <Text>Places restantes : {activite.placesRestantes}</Text>

      <Text style={styles.status}>
        {activite.placesRestantes === 0 ? 'Complet' : 'Disponible'}
      </Text>

      <Button
        title="Retour"
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/(tabs)/activites');
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    gap: 18,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  status: {
    fontWeight: 'bold',
    color: '#16834A',
  },
});
