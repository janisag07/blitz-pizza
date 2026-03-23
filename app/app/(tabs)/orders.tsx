import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/Colors';
import { useOrderStore, Order } from '../../store/orderStore';
import { useCartStore } from '../../store/cartStore';

export default function OrdersScreen() {
  const { orders, loadOrders, setCurrentOrder } = useOrderStore();
  const { addItem } = useCartStore();

  useEffect(() => {
    loadOrders();
  }, []);

  const handleViewOrder = (order: Order) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentOrder(order);
    router.push('/order-tracking' as any);
  };

  const handleReorder = (order: Order) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Add all items from the order back to cart
    // Note: We need to reconstruct the Product objects
    // For now, we'll just show a success message
    // In a real app, you'd fetch the actual product data
    alert(`"Erneut bestellen" wird in Phase 2 mit dem Backend implementiert`);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getStatusText = (status: Order['status']): string => {
    switch (status) {
      case 'confirmed':
        return 'Bestätigt';
      case 'preparing':
        return 'In Zubereitung';
      case 'delivering':
        return 'Unterwegs';
      case 'delivered':
        return 'Geliefert';
    }
  };

  const getStatusColor = (status: Order['status']): string => {
    switch (status) {
      case 'confirmed':
        return '#3B82F6';
      case 'preparing':
        return Colors.primary;
      case 'delivering':
        return '#8B5CF6';
      case 'delivered':
        return '#10B981';
    }
  };

  if (orders.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📦</Text>
        <Text style={styles.emptyTitle}>Noch keine Bestellungen</Text>
        <Text style={styles.emptySubtitle}>
          Deine Bestellhistorie wird hier angezeigt
        </Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => router.push('/(tabs)/menu')}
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
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.orderCard}
            onPress={() => handleViewOrder(item)}
            activeOpacity={0.7}
          >
            {/* Header */}
            <View style={styles.orderHeader}>
              <View>
                <Text style={styles.orderNumber}>#{item.orderNumber}</Text>
                <Text style={styles.orderDate}>{formatDate(item.createdAt)}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(item.status) },
                ]}
              >
                <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
              </View>
            </View>

            {/* Items Summary */}
            <View style={styles.orderItems}>
              <Text style={styles.orderItemsText}>
                {item.items.length} Artikel • €{item.total.toFixed(2)}
              </Text>
            </View>

            {/* Footer */}
            <View style={styles.orderFooter}>
              <TouchableOpacity
                style={styles.reorderButton}
                onPress={() => handleReorder(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.reorderButtonText}>🔄 Erneut bestellen</Text>
              </TouchableOpacity>
              <Text style={styles.viewDetailsText}>Details ansehen →</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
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
    backgroundColor: Colors.warmBeige,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.mutedGray,
    textAlign: 'center',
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
  },
  orderCard: {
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    color: Colors.mutedGray,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  orderItems: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  orderItemsText: {
    fontSize: 15,
    color: Colors.darkText,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reorderButton: {
    backgroundColor: Colors.warmBeige,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  reorderButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
  },
  viewDetailsText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
});
