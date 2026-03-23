import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/Colors';
import { useCartStore } from '../../store/cartStore';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function CartScreen() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  const totalPrice = getTotalPrice();

  const handleUpdateQuantity = (productId: string, selectedOptions: any, newQuantity: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateQuantity(productId, selectedOptions, newQuantity);
  };

  const handleRemoveItem = (productId: string, selectedOptions: any) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    removeItem(productId, selectedOptions);
  };

  const handleClearCart = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    clearCart();
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyText}>Dein Warenkorb ist leer</Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => router.push('/menu')}
          activeOpacity={0.8}
        >
          <Text style={styles.emptyButtonText}>Zum Menü</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item, index) => `${item.product.id}-${index}`}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>
                {item.product.name} {item.product.isSpicy && '🌶️'}
              </Text>
              <TouchableOpacity
                onPress={() => handleRemoveItem(item.product.id, item.selectedOptions)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                activeOpacity={0.7}
              >
                <Text style={styles.removeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Gewählte Optionen */}
            {Object.keys(item.selectedOptions).length > 0 && (
              <View style={styles.optionsContainer}>
                {Object.entries(item.selectedOptions).map(([key, value]) => (
                  <Text key={key} style={styles.optionText}>
                    • {value}
                  </Text>
                ))}
              </View>
            )}

            <View style={styles.itemFooter}>
              {/* Menge */}
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    handleUpdateQuantity(item.product.id, item.selectedOptions, item.quantity - 1)
                  }
                  activeOpacity={0.7}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.quantityValue}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() =>
                    handleUpdateQuantity(item.product.id, item.selectedOptions, item.quantity + 1)
                  }
                  activeOpacity={0.7}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>

              {/* Preis */}
              <Text style={styles.itemPrice}>€{item.totalPrice.toFixed(2)}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      {/* Footer mit Gesamt */}
      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Zwischensumme</Text>
          <Text style={styles.totalPrice}>€{totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => router.push('/checkout' as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutButtonText}>Zur Kasse</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleClearCart} style={styles.clearButton} activeOpacity={0.7}>
          <Text style={styles.clearButtonText}>Warenkorb leeren</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.warmBeige,
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: Colors.mutedGray,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 200,
  },
  cartItem: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    flex: 1,
  },
  removeButton: {
    fontSize: 24,
    color: Colors.mutedGray,
    fontWeight: '300',
    marginLeft: 12,
  },
  optionsContainer: {
    marginBottom: 12,
  },
  optionText: {
    fontSize: 13,
    color: Colors.mutedGray,
    marginBottom: 2,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    backgroundColor: Colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginHorizontal: 16,
    minWidth: 24,
    textAlign: 'center',
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkTeal,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: Colors.mutedGray,
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.darkTeal,
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  checkoutButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    color: Colors.mutedGray,
    fontSize: 14,
  },
});
