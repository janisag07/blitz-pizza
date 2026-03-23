import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/Colors';
import { useOrderStore, Order } from '../store/orderStore';

type StatusStep = 'confirmed' | 'preparing' | 'delivering' | 'delivered';

const STATUS_STEPS: Array<{
  key: StatusStep;
  label: string;
  icon: string;
}> = [
  { key: 'confirmed', label: 'Bestätigt', icon: '✅' },
  { key: 'preparing', label: 'In Zubereitung', icon: '🍳' },
  { key: 'delivering', label: 'Unterwegs', icon: '🛵' },
  { key: 'delivered', label: 'Geliefert', icon: '📦' },
];

export default function OrderTrackingScreen() {
  const { currentOrder, updateOrderStatus } = useOrderStore();
  const [progressAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (!currentOrder) return;

    // Demo mode: Auto-update status every 10 seconds
    const statusOrder: StatusStep[] = ['confirmed', 'preparing', 'delivering', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentOrder.status);

    if (currentIndex < statusOrder.length - 1) {
      const timer = setTimeout(() => {
        const nextStatus = statusOrder[currentIndex + 1];
        updateOrderStatus(currentOrder.id, nextStatus);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [currentOrder]);

  useEffect(() => {
    // Animate progress line
    const statusOrder: StatusStep[] = ['confirmed', 'preparing', 'delivering', 'delivered'];
    const currentIndex = currentOrder
      ? statusOrder.indexOf(currentOrder.status)
      : 0;
    const progress = currentIndex / (statusOrder.length - 1);

    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [currentOrder?.status]);

  if (!currentOrder) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Keine aktuelle Bestellung gefunden</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.backButtonText}>Zurück zur Startseite</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const getStepStatus = (step: StatusStep): 'completed' | 'active' | 'pending' => {
    const statusOrder: StatusStep[] = ['confirmed', 'preparing', 'delivering', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentOrder.status);
    const stepIndex = statusOrder.indexOf(step);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  const formatTime = (date?: Date) => {
    if (!date) return '--:--';
    return new Intl.DateTimeFormat('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bestellung verfolgen</Text>
        <Text style={styles.orderNumber}>#{currentOrder.orderNumber}</Text>
      </View>

      {/* Status Timeline */}
      <View style={styles.timelineContainer}>
        {STATUS_STEPS.map((step, index) => {
          const status = getStepStatus(step.key);
          const timestamp = currentOrder.statusTimestamps[step.key];

          return (
            <View key={step.key} style={styles.timelineStep}>
              {/* Line */}
              {index > 0 && (
                <View style={styles.timelineLineContainer}>
                  <View
                    style={[
                      styles.timelineLine,
                      status === 'completed' && styles.timelineLineCompleted,
                    ]}
                  />
                </View>
              )}

              {/* Step */}
              <View style={styles.stepContainer}>
                {/* Icon Circle */}
                <View
                  style={[
                    styles.stepCircle,
                    status === 'completed' && styles.stepCircleCompleted,
                    status === 'active' && styles.stepCircleActive,
                  ]}
                >
                  <Text style={styles.stepIcon}>{step.icon}</Text>
                </View>

                {/* Content */}
                <View style={styles.stepContent}>
                  <Text
                    style={[
                      styles.stepLabel,
                      status === 'active' && styles.stepLabelActive,
                      status === 'pending' && styles.stepLabelPending,
                    ]}
                  >
                    {step.label}
                  </Text>
                  <Text
                    style={[
                      styles.stepTime,
                      status === 'pending' && styles.stepTimePending,
                    ]}
                  >
                    {formatTime(timestamp)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* Order Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.detailsTitle}>Bestelldetails</Text>

        {currentOrder.items.map((item, index) => (
          <View key={index} style={styles.orderItem}>
            <Text style={styles.orderItemQuantity}>{item.quantity}x</Text>
            <View style={styles.orderItemContent}>
              <Text style={styles.orderItemName}>{item.productName}</Text>
              {Object.keys(item.selectedOptions).length > 0 && (
                <View style={styles.orderItemOptions}>
                  {Object.entries(item.selectedOptions).map(([key, value]) => (
                    <Text key={key} style={styles.orderItemOption}>
                      • {value}
                    </Text>
                  ))}
                </View>
              )}
            </View>
            <Text style={styles.orderItemPrice}>€{item.totalPrice.toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.orderSummary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Zwischensumme</Text>
            <Text style={styles.summaryValue}>€{currentOrder.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Liefergebühr</Text>
            <Text style={styles.summaryValue}>€{currentOrder.deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryRowTotal]}>
            <Text style={styles.summaryLabelTotal}>Gesamt</Text>
            <Text style={styles.summaryValueTotal}>€{currentOrder.total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.addressContainer}>
          <Text style={styles.addressLabel}>📍 Lieferadresse</Text>
          <Text style={styles.addressText}>
            {currentOrder.deliveryAddress.street}
            {'\n'}
            {currentOrder.deliveryAddress.postalCode} {currentOrder.deliveryAddress.city}
            {currentOrder.deliveryAddress.floor && `\n${currentOrder.deliveryAddress.floor}`}
          </Text>
        </View>

        {currentOrder.notes && (
          <View style={styles.notesContainer}>
            <Text style={styles.notesLabel}>💬 Bemerkungen</Text>
            <Text style={styles.notesText}>{currentOrder.notes}</Text>
          </View>
        )}
      </View>

      {/* Back Button */}
      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.replace('/(tabs)');
        }}
        activeOpacity={0.8}
      >
        <Text style={styles.homeButtonText}>Zurück zur Startseite</Text>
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
    marginBottom: 4,
  },
  orderNumber: {
    fontSize: 16,
    color: Colors.white,
    opacity: 0.8,
  },
  timelineContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineStep: {
    position: 'relative',
  },
  timelineLineContainer: {
    position: 'absolute',
    left: 30,
    top: -20,
    width: 2,
    height: 40,
    justifyContent: 'center',
  },
  timelineLine: {
    width: 2,
    height: '100%',
    backgroundColor: '#E5E5E5',
  },
  timelineLineCompleted: {
    backgroundColor: Colors.primary,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  stepCircleCompleted: {
    backgroundColor: '#10B981',
  },
  stepCircleActive: {
    backgroundColor: Colors.primary,
  },
  stepIcon: {
    fontSize: 28,
  },
  stepContent: {
    flex: 1,
  },
  stepLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 2,
  },
  stepLabelActive: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
  stepLabelPending: {
    color: Colors.mutedGray,
  },
  stepTime: {
    fontSize: 14,
    color: Colors.mutedGray,
  },
  stepTimePending: {
    color: '#CCCCCC',
  },
  detailsContainer: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  orderItemQuantity: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.darkText,
    width: 40,
  },
  orderItemContent: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 4,
  },
  orderItemOptions: {
    marginTop: 4,
  },
  orderItemOption: {
    fontSize: 13,
    color: Colors.mutedGray,
    marginBottom: 2,
  },
  orderItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.darkText,
  },
  orderSummary: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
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
  addressContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: Colors.warmBeige,
    borderRadius: 8,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 6,
  },
  addressText: {
    fontSize: 14,
    color: Colors.mutedGray,
    lineHeight: 20,
  },
  notesContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: Colors.warmBeige,
    borderRadius: 8,
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 6,
  },
  notesText: {
    fontSize: 14,
    color: Colors.mutedGray,
    lineHeight: 20,
  },
  homeButton: {
    backgroundColor: Colors.darkTeal,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  spacer: {
    height: 20,
  },
  errorText: {
    fontSize: 16,
    color: Colors.mutedGray,
    textAlign: 'center',
    marginTop: 100,
  },
  backButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: 40,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
