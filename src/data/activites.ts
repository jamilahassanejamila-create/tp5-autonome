
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    lieu: 'FSA Ouarzazate',
    description: 'Atelier de découverte Expo et React Native.',
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    lieu: 'FSA Ouarzazate',
    description: 'Initiation à la gestion de versions avec Git.',
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    lieu: 'FSA Ouarzazate',
    description: 'Conférence sur l’intelligence artificielle.',
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    lieu: 'Laboratoire FSA',
    description: 'Visite des équipements du laboratoire.',
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    lieu: 'FSA Ouarzazate',
    description: 'Découverte de la conception UX mobile.',
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    lieu: 'FSA Ouarzazate',
    description: 'Rencontre autour des stages.',
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
  },
];
