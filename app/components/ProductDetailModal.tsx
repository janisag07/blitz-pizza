import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Product } from '../data/types';
import { Colors } from '../constants/Colors';
import { useCartStore } from '../store/cartStore';

interface ProductDetailModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  visible,
  onClose,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return null;

  // Reset beim Öffnen
  React.useEffect(() => {
    if (visible) {
      setQuantity(1);
      // Standard-Optionen setzen (erste Option jeder required Gruppe)
      const defaultOptions: { [key: string]: string } = {};
      product.optionGroups?.forEach((group) => {
        if (group.required && group.options.length > 0) {
          defaultOptions[group.type] = group.options[0].name;
        }
      });
      setSelectedOptions(defaultOptions);
    }
  }, [visible, product]);

  const handleAddToCart = () => {
    // Validate required options
    const missingOptions = product.optionGroups?.filter(
      (group) => group.required && !selectedOptions[group.type]
    );

    if (missingOptions && missingOptions.length > 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Fehlende Auswahl', 'Bitte wähle alle erforderlichen Optionen aus');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addItem(product, quantity, selectedOptions);
    onClose();
  };

  // Preis berechnen
  const calculateTotalPrice = () => {
    let total = product.price;
    product.optionGroups?.forEach((group) => {
      const selected = selectedOptions[group.type];
      if (selected) {
        const option = group.options.find((opt) => opt.name === selected);
        if (option) {
          total += option.priceModifier;
        }
      }
    });
    return total * quantity;
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content}>
          <Text style={styles.name}>
            {product.name} {product.isSpicy && '🌶️'}
          </Text>
          <Text style={styles.description}>{product.description}</Text>
          <Text style={styles.basePrice}>Ab €{product.price.toFixed(2)}</Text>

          {/* Optionen */}
          {product.hasOptions && product.optionGroups && (
            <View style={styles.optionsContainer}>
              {product.optionGroups.map((group) => (
                <View key={group.type} style={styles.optionGroup}>
                  <Text style={styles.optionGroupLabel}>
                    {group.label} {group.required && <Text style={styles.required}>*</Text>}
                  </Text>
                  {group.options.map((option) => {
                    const isSelected = selectedOptions[group.type] === option.name;
                    return (
                      <TouchableOpacity
                        key={option.name}
                        style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
                        onPress={() => {
                          Haptics.selectionAsync();
                          setSelectedOptions({ ...selectedOptions, [group.type]: option.name });
                        }}
                        activeOpacity={0.7}
                      >
                        <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                          {option.name}
                        </Text>
                        {option.priceModifier > 0 && (
                          <Text
                            style={[styles.optionPrice, isSelected && styles.optionPriceSelected]}
                          >
                            +€{option.priceModifier.toFixed(2)}
                          </Text>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>
          )}

          {/* Menge */}
          <View style={styles.quantityContainer}>
            <Text style={styles.quantityLabel}>Menge</Text>
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => {
                  if (quantity > 1) {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setQuantity(Math.max(1, quantity - 1));
                  }
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityValue}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setQuantity(quantity + 1);
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.totalLabel}>Gesamt</Text>
            <Text style={styles.totalPrice}>€{calculateTotalPrice().toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>In den Warenkorb</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  closeButton: {
    fontSize: 28,
    color: Colors.mutedGray,
    fontWeight: '300',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: Colors.mutedGray,
    marginBottom: 12,
    lineHeight: 22,
  },
  basePrice: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.darkTeal,
    marginBottom: 24,
  },
  optionsContainer: {
    marginBottom: 24,
  },
  optionGroup: {
    marginBottom: 24,
  },
  optionGroupLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 12,
  },
  required: {
    color: Colors.spicyRed,
  },
  optionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF5F0',
  },
  optionText: {
    fontSize: 15,
    color: Colors.darkText,
  },
  optionTextSelected: {
    fontWeight: '600',
    color: Colors.primary,
  },
  optionPrice: {
    fontSize: 14,
    color: Colors.mutedGray,
  },
  optionPriceSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  quantityContainer: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 100,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 12,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    backgroundColor: Colors.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: '600',
  },
  quantityValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginHorizontal: 32,
    minWidth: 40,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  totalLabel: {
    fontSize: 13,
    color: Colors.mutedGray,
    marginBottom: 2,
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.darkTeal,
  },
  addButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
