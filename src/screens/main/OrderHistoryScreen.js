import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, sizes, radius, shadows } from '../../theme';

// Dummy past orders
const pastOrders = [
  {
    id: 'o1',
    restaurantName: 'Burger Joint',
    date: 'Apr 20, 2026',
    status: 'Delivered',
    total: 24.97,
    items: ['2x Classic Cheeseburger', '1x Fries']
  },
  {
    id: 'o2',
    restaurantName: 'Pizza Heaven',
    date: 'Apr 15, 2026',
    status: 'Delivered',
    total: 30.97,
    items: ['1x Margherita Pizza', '1x Pepperoni Pizza']
  }
];

export default function OrderHistoryScreen() {
  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View style={styles.orderHeaderLeft}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name="food-variant" size={24} color={colors.primary} />
          </View>
          <View>
            <Text style={styles.restaurantName}>{item.restaurantName}</Text>
            <Text style={styles.orderDate}>{item.date}</Text>
          </View>
        </View>
        <Text style={styles.orderTotal}>₹{item.total.toFixed(2)}</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.orderDetails}>
        <Text style={styles.itemsList}>{item.items.join(', ')}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.reorderButton}>
        <Text style={styles.reorderText}>Reorder</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Order History</Text>
      </View>

      {pastOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="history" size={80} color={colors.border} />
          <Text style={styles.emptyText}>No past orders found.</Text>
        </View>
      ) : (
        <FlatList
          data={pastOrders}
          renderItem={renderOrder}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: sizes.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  listContainer: {
    padding: sizes.m,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    padding: sizes.l,
    marginBottom: sizes.m,
    ...shadows.small,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: colors.secondaryContainer,
    borderRadius: radius.m,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: sizes.s,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  orderDate: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: sizes.m,
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemsList: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 14,
    marginRight: sizes.m,
  },
  statusBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: sizes.s,
    paddingVertical: 4,
    borderRadius: radius.s,
  },
  statusText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
  reorderButton: {
    marginTop: sizes.m,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.round,
    paddingVertical: sizes.s,
    alignItems: 'center',
  },
  reorderText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: sizes.m,
  }
});
