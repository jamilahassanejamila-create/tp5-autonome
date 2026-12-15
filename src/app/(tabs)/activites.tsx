


import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { activites } from '../../data/activites';

export default function Activites() {
  const router = useRouter();

  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const listeFiltree = activites.filter((item) => {
    const matchCategorie =
      !categorie || item.categorie === categorie;

    const matchDisponibles =
      disponibles !== '1' || item.placesRestantes > 0;

    return matchCategorie && matchDisponibles;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des activités</Text>

      <Text style={styles.count}>
        {listeFiltree.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucune activité trouvée.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/activites/[id]',
                params: { id: item.id },
              })
            }
          >
            <Text style={styles.nom}>{item.titre}</Text>

            <Text>Catégorie : {item.categorie}</Text>

            <Text>
              Places restantes : {item.placesRestantes}
            </Text>

            <Text style={styles.status}>
              {item.placesRestantes === 0
                ? 'Complet'
                : 'Disponible'}
            </Text>

            <Text style={styles.detail}>
              Voir détails →
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  count: {
    marginBottom: 15,
    color: '#1565C0',
  },
  card: {
    backgroundColor: '#EAF2F8',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  status: {
    marginTop: 5,
    fontWeight: 'bold',
  },
  detail: {
    color: '#1565C0',
    marginTop: 8,
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 17,
  },
});
