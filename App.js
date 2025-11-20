import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView,
  Alert 
} from 'react-native';


const PRODUCTS = [
  {
    id: '1',
    title: 'Baskets Vintage',
    price: '89,99 €',
    description: 'Des baskets au look rétro avec un confort moderne. Idéal pour le style urbain.',
    image: 'https://images.unsplash.com/photo-1529810313688-44ea1c2d81d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Image de chaussure
  },
  {
    id: '2',
    title: 'Sneakers Urban',
    price: '120,00 €',
    description: 'Design épuré et semelle renforcée pour une durabilité maximale.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    title: 'Running Pro',
    price: '65,50 €',
    description: 'Légèreté et performance pour vos sessions de running quotidiennes.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];


const ProductCard = ({ item }) => {
  
  const handlePress = () => {
    Alert.alert("Achat", `Vous avez ajouté ${item.title} au panier !`);
  };

  return (
    <View style={styles.cardContainer}>
      {/* 2. Image (Haut de la carte) */}
      <Image 
        source={{ uri: item.image }} 
        style={styles.cardImage} 
        resizeMode="cover"
      />

      <View style={styles.cardContent}>
        {/* 3. Titre + Prix (Row + Space-Between) */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>

        {/* 4. Description courte */}
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        {/* 5. Bouton "Acheter" (Centré en bas) */}
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Acheter maintenant</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


export default function App() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Produits Phares</Text>
      
      {/* Utilisation de FlatList pour la performance */}
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f0f2f5', // Gris très clair pour le fond de l'app
    paddingTop: 20,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  
 
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden', 
    
   
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  cardImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#e1e4e8',
  },
  cardContent: {
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    flex: 1, 
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C0392B', 
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#27ae60', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center', 
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});