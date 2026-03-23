import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/Colors';
import { useCartStore } from '../store/cartStore';
import { useOrderStore, Order } from '../store/orderStore';

const DELIVERY_FEE = 2.5;
const MIN_ORDER_VALUE = 10.0;

export default function CheckoutScreen() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { addOrder, setCurrentOrder } = useOrderStore();

  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Heilsbronn');
  const [postalCode, setPostalCode] = useState('91560');
  const [floor, setFloor] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'paypal' | 'card'>('cash');
  const [loading, setLoading] = useState(false);

  const subtotal = getTotalPrice();
  const total = subtotal + DELIVERY_FEE;

  useEffect(() => {
    loadSavedData();
  }, []);

  const loadSavedData = async () => {
    try {
      const savedAddress = await AsyncStorage.getItem('@saved_address');
      const savedPhone = await AsyncStorage.getItem('@saved_phone');
      if (savedAddress) {
        const address = JSON.parse(savedAddress);
        setStreet(address.street || '');
        setCity(address.city || 'Heilsbronn');
        setPostalCode(address.postalCode || '91560');
      }
      if (savedPhone) {
        setPhone(savedPhone);
      }
    } catch (error) {
      console.error('Failed to load saved data:', error);
    }
  };

  const saveAddressAndPhone = async () => {
    try {
      await AsyncStorage.setItem(
        '@saved_address',
        JSON.stringify({ street, city, postalCode })
      );
      await AsyncStorage.setItem('@saved_phone', phone);
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  };

  const validateForm = (): boolean => {
    if (!street.trim()) {
      Alert.alert('Fehler', 'Bitte gib eine Straße und Hausnummer ein');
      return false;
    }
    if (!city.trim()) {
      Alert.alert('Fehler', 'Bitte gib eine Stadt ein');
      return false;
    }
    if (!postalCode.trim()) {
      Alert.alert('Fehler', 'Bitte gib eine PLZ ein');
      return false;
    }
    if (!phone.trim()) {
      Alert.alert('Fehler', 'Bitte gib eine Telefonnummer ein');
      return false;
    }
    if (subtotal < MIN_ORDER_VALUE) {
      Alert.alert(
        'Mindestbestellwert nicht erreicht',
        `Der Mindestbestellwert beträgt €${MIN_ORDER_VALUE.toFixed(2)}`
      );
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Save address and phone for next time
    await saveAddressAndPhone();

    // Create order
    const orderNumber = `BL${Date.now().toString().slice(-8)}`;
    const order: Order = {
      id: Date.now().toString(),
      orderNumber,
      items: items.map((item) => ({
        productName: item.product.name,
        quantity: item.quantity,
        totalPrice: item.totalPrice,
        selectedOptions: item.selectedOptions,
      })),
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total,
      deliveryAddress: {
        street,
        city,
        postalCode,
        floor: floor || undefined,
      },
      phone,
      notes: notes || undefined,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date(),
      statusTimestamps: {
        confirmed: new Date(),
      },
    };

    await addOrder(order);
    setCurrentOrder(order);
    clearCart();

    setTimeout(() => {
      setLoading(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/order-confirmation' as any);
    }, 500);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Zur Kasse</Text>
      </View>

      {/* Lieferadresse */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Lieferadresse</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Straße & Hausnummer</Text>
          <TextInput
            style={styles.input}
            placeholder="z.B. Hauptstraße 42"
            placeholderTextColor={Colors.mutedGray}
            value={street}
            onChangeText={setStreet}
          />
        </View>
        <View style={styles.inputRow}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>PLZ</Text>
            <TextInput
              style={styles.input}
              placeholder="91560"
              placeholderTextColor={Colors.mutedGray}
              value={postalCode}
              onChangeText={setPostalCode}
              keyboardType="number-pad"
            />
          </View>
          <View style={[styles.inputGroup, { flex: 2 }]}>
            <Text style={styles.label}>Stadt</Text>
            <TextInput
              style={styles.input}
              placeholder="Heilsbronn"
              placeholderTextColor={Colors.mutedGray}
              value={city}
              onChangeText={setCity}
            />
          </View>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Etage / Tür (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="z.B. 2. OG, Tür 5"
            placeholderTextColor={Colors.mutedGray}
            value={floor}
            onChangeText={setFloor}
          />
        </View>
      </View>

      {/* Kontakt */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📞 Kontakt</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Telefonnummer</Text>
          <TextInput
            style={styles.input}
            placeholder="+49 123 456789"
            placeholderTextColor={Colors.mutedGray}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bemerkungen (optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="z.B. Klingel kaputt, bitte klopfen"
            placeholderTextColor={Colors.mutedGray}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
          />
        </View>
      </View>

      {/* Zahlungsmethode */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💳 Zahlungsmethode</Text>
        <TouchableOpacity
          style={[styles.paymentOption, paymentMethod === 'cash' && styles.paymentOptionSelected]}
          onPress={() => {
            setPaymentMethod('cash');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <View style={styles.paymentOptionContent}>
            <Text style={styles.paymentOptionIcon}>💵</Text>
            <Text style={styles.paymentOptionText}>Bar bei Lieferung</Text>
          </View>
          {paymentMethod === 'cash' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.paymentOption, paymentMethod === 'paypal' && styles.paymentOptionSelected]}
          onPress={() => {
            setPaymentMethod('paypal');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <View style={styles.paymentOptionContent}>
            <Text style={styles.paymentOptionIcon}>🅿️</Text>
            <Text style={styles.paymentOptionText}>PayPal</Text>
            <Text style={styles.comingSoon}>(bald verfügbar)</Text>
          </View>
          {paymentMethod === 'paypal' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.paymentOption, paymentMethod === 'card' && styles.paymentOptionSelected]}
          onPress={() => {
            setPaymentMethod('card');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <View style={styles.paymentOptionContent}>
            <Text style={styles.paymentOptionIcon}>💳</Text>
            <Text style={styles.paymentOptionText}>Kreditkarte</Text>
            <Text style={styles.comingSoon}>(bald verfügbar)</Text>
          </View>
          {paymentMethod === 'card' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
      </View>

      {/* Zusammenfassung */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🧾 Zusammenfassung</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Zwischensumme</Text>
          <Text style={styles.summaryValue}>€{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Liefergebühr</Text>
          <Text style={styles.summaryValue}>€{DELIVERY_FEE.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.summaryRowTotal]}>
          <Text style={styles.summaryLabelTotal}>Gesamt</Text>
          <Text style={styles.summaryValueTotal}>€{total.toFixed(2)}</Text>
        </View>
      </View>

      {/* Bestellen Button */}
      <TouchableOpacity
        style={[styles.orderButton, loading && styles.orderButtonDisabled]}
        onPress={handlePlaceOrder}
        disabled={loading}
        activeOpacity={0.8}
      >
        <Text style={styles.orderButtonText}>
          {loading ? 'Wird bearbeitet...' : 'Jetzt bestellen'}
        </Text>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: Colors.darkTeal,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white,
  },
  section: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.warmBeige,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 15,
    color: Colors.darkText,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    backgroundColor: Colors.warmBeige,
  },
  paymentOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF5ED',
  },
  paymentOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentOptionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  paymentOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
  },
  comingSoon: {
    fontSize: 12,
    color: Colors.mutedGray,
    marginLeft: 8,
    fontStyle: 'italic',
  },
  checkmark: {
    fontSize: 24,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryRowTotal: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  summaryLabel: {
    fontSize: 15,
    color: Colors.mutedGray,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.darkText,
  },
  summaryLabelTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
  },
  summaryValueTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  orderButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  orderButtonDisabled: {
    opacity: 0.6,
  },
  orderButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  spacer: {
    height: 20,
  },
});
