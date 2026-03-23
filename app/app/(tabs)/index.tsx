import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { products } from '../../data/menu';
import { ProductCard } from '../../components/ProductCard';
import { ProductDetailModal } from '../../components/ProductDetailModal';
import { Product } from '../../data/types';
import { useOrderStore } from '../../store/orderStore';

export default function HomeScreen() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { loadOrders } = useOrderStore();

  useEffect(() => {
    // Load orders on app start
    loadOrders();
  }, []);

  // Beliebte Gerichte (hardcoded)
  const popularProducts = products.filter((p) =>
    ['pizza-1', 'pizza-27', 'burger-12', 'pasta-6', 'indian-12', 'salad-8'].includes(p.id)
  );

  // Angebote
  const offers = products.filter((p) => p.categoryId === 'offers');

  const handleProductPress = (product: Product) => {
    if (product.hasOptions) {
      setSelectedProduct(product);
      setModalVisible(true);
    } else {
      // Direkt in den Warenkorb (Menge 1, keine Optionen)
      setSelectedProduct(product);
      setModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Logo Bereich */}
        <View style={styles.hero}>
          <Text style={styles.logo}>DER NEUE BLITZ</Text>
          <Text style={styles.logoAccent}>⚡</Text>
          <Text style={styles.tagline}>Pizza · Pasta · Burger · Indisch</Text>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={() => router.push('/menu')}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaButtonText}>Jetzt bestellen</Text>
        </TouchableOpacity>

        {/* Beliebte Gerichte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Beliebte Gerichte</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {popularProducts.map((product) => (
              <View key={product.id} style={styles.horizontalCard}>
                <ProductCard product={product} onPress={() => handleProductPress(product)} />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Angebote */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aktuelle Angebote</Text>
          {offers.map((product) => (
            <ProductCard key={product.id} product={product} onPress={() => handleProductPress(product)} />
          ))}
        </View>
      </ScrollView>

      <ProductDetailModal
        product={selectedProduct}
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setSelectedProduct(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
  },
  hero: {
    backgroundColor: Colors.darkTeal,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: 2,
  },
  logoAccent: {
    fontSize: 48,
    marginVertical: 8,
  },
  tagline: {
    fontSize: 14,
    color: Colors.warmBeige,
    marginTop: 8,
  },
  ctaButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginVertical: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  ctaButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  horizontalCard: {
    width: 280,
  },
});
