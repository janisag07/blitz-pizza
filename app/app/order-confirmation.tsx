import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/Colors';
import { useOrderStore } from '../store/orderStore';

const { width } = Dimensions.get('window');

export default function OrderConfirmationScreen() {
  const { currentOrder } = useOrderStore();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Success haptic feedback
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Animations
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!currentOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Keine aktuelle Bestellung gefunden</Text>
      </View>
    );
  }

  const estimatedDeliveryTime = '30-45 Min';

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <Animated.View
        style={[
          styles.iconContainer,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.successCircle}>
          <Text style={styles.successIcon}>✓</Text>
        </View>
      </Animated.View>

      {/* Confetti Effect */}
      <View style={styles.confettiContainer}>
        <Text style={styles.confetti}>🎉</Text>
        <Text style={[styles.confetti, { left: '30%' }]}>🎊</Text>
        <Text style={[styles.confetti, { left: '60%' }]}>🎉</Text>
        <Text style={[styles.confetti, { left: '80%' }]}>🎊</Text>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Bestellung erfolgreich!</Text>
        <Text style={styles.subtitle}>
          Vielen Dank für deine Bestellung bei Der Neue Blitz
        </Text>

        {/* Order Number */}
        <View style={styles.orderNumberContainer}>
          <Text style={styles.orderNumberLabel}>Bestellnummer</Text>
          <Text style={styles.orderNumber}>{currentOrder.orderNumber}</Text>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Anzahl Artikel</Text>
            <Text style={styles.summaryValue}>{currentOrder.items.length}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Gesamtsumme</Text>
            <Text style={styles.summaryValue}>€{currentOrder.total.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Zahlungsmethode</Text>
            <Text style={styles.summaryValue}>
              {currentOrder.paymentMethod === 'cash'
                ? 'Bar bei Lieferung'
                : currentOrder.paymentMethod === 'paypal'
                ? 'PayPal'
                : 'Kreditkarte'}
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryRowLast]}>
            <Text style={styles.summaryLabel}>Lieferadresse</Text>
            <Text style={[styles.summaryValue, styles.addressText]}>
              {currentOrder.deliveryAddress.street},{'\n'}
              {currentOrder.deliveryAddress.postalCode} {currentOrder.deliveryAddress.city}
            </Text>
          </View>
        </View>

        {/* Delivery Time */}
        <View style={styles.deliveryTimeContainer}>
          <Text style={styles.deliveryTimeIcon}>🕐</Text>
          <View>
            <Text style={styles.deliveryTimeLabel}>Geschätzte Lieferzeit</Text>
            <Text style={styles.deliveryTime}>{estimatedDeliveryTime}</Text>
          </View>
        </View>

        {/* Track Order Button */}
        <TouchableOpacity
          style={styles.trackButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.replace('/order-tracking' as any);
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.trackButtonText}>Bestellung verfolgen</Text>
        </TouchableOpacity>

        {/* Back to Home Button */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.replace('/(tabs)');
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.homeButtonText}>Zurück zur Startseite</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  successIcon: {
    fontSize: 60,
    color: Colors.white,
    fontWeight: 'bold',
  },
  confettiContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  confetti: {
    fontSize: 40,
    position: 'absolute',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.darkText,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.mutedGray,
    textAlign: 'center',
    marginBottom: 32,
  },
  orderNumberContainer: {
    backgroundColor: Colors.primary,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  orderNumberLabel: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
    marginBottom: 4,
  },
  orderNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: 2,
  },
  summaryContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  summaryRowLast: {
    marginBottom: 0,
  },
  summaryLabel: {
    fontSize: 15,
    color: Colors.mutedGray,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.darkText,
    textAlign: 'right',
  },
  addressText: {
    maxWidth: '60%',
  },
  deliveryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  deliveryTimeIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  deliveryTimeLabel: {
    fontSize: 14,
    color: Colors.mutedGray,
    marginBottom: 4,
  },
  deliveryTime: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  trackButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  trackButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  homeButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: Colors.mutedGray,
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: Colors.mutedGray,
    textAlign: 'center',
  },
});
