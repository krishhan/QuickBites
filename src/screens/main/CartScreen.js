import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { colors, sizes, radius, shadows } from '../../theme';
import { AppContext } from '../../context/AppContext';

export default function CartScreen({ navigation }) {
  const { cart, updateQuantity, removeFromCart, cartTotal, clearCart } = useContext(AppContext);

  const deliveryFee = cartTotal > 0 ? 2.99 : 0;
  const totalAmount = cartTotal + deliveryFee;

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemRestaurant}>{item.restaurantName || 'Restaurant'}</Text>
        <Text style={styles.itemPrice}>₹{item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.removeBtn}
          onPress={() => removeFromCart(item.id)}
        >
          <MaterialCommunityIcons name="close" size={18} color={colors.textSecondary} />
        </TouchableOpacity>
        
        <View style={styles.quantityContainer}>
          <TouchableOpacity 
            style={styles.quantityBtn}
            onPress={() => updateQuantity(item.id, -1)}
          >
            <MaterialCommunityIcons name="minus" size={16} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity 
            style={styles.quantityBtn}
            onPress={() => updateQuantity(item.id, 1)}
          >
            <MaterialCommunityIcons name="plus" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (cart.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <View style={styles.emptyIconContainer}>
          <MaterialCommunityIcons name="cart-outline" size={80} color={colors.primary} />
        </View>
        <Text style={styles.emptyTitle}>Cart is Empty</Text>
        <Text style={styles.emptySubtitle}>You haven't ordered anything yet!</Text>
        <TouchableOpacity 
          style={styles.browseBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.browseBtnText}>Start Exploring</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <BlurView intensity={90} tint="light" style={styles.headerGlass}>
        <SafeAreaView edges={['top']} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Cart</Text>
          <TouchableOpacity onPress={clearCart} style={styles.clearBtn}>
            <MaterialCommunityIcons name="trash-can-outline" size={18} color={colors.error} />
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </BlurView>

      <FlatList
        data={cart}
        renderItem={renderCartItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.cartList}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{cartTotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>₹{deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalValue}>₹{totalAmount.toFixed(2)}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.checkoutBtn}
            onPress={() => navigation.navigate('Payment', { totalAmount })}
          >
            <Text style={styles.checkoutBtnText}>Checkout</Text>
            <MaterialCommunityIcons name="arrow-right" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGlass: {
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: sizes.l,
    paddingTop: sizes.m,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    paddingHorizontal: sizes.m,
    paddingVertical: 6,
    borderRadius: radius.round,
  },
  clearText: {
    color: colors.error,
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: sizes.xl,
  },
  emptyIconContainer: {
    width: 140,
    height: 140,
    backgroundColor: 'rgba(229, 57, 53, 0.1)',
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: sizes.xl,
  },
  emptyTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    marginBottom: sizes.s,
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: sizes.xxl,
  },
  browseBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: sizes.xxl,
    paddingVertical: sizes.m,
    borderRadius: radius.xl,
    ...shadows.large,
  },
  browseBtnText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  cartList: {
    padding: sizes.l,
    paddingBottom: 250, // Space for footer
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    padding: sizes.s,
    marginBottom: sizes.m,
    ...shadows.small,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: radius.m,
  },
  itemDetails: {
    flex: 1,
    marginLeft: sizes.m,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 4,
  },
  itemRestaurant: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: sizes.s,
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
  },
  actionsContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: sizes.xs,
  },
  removeBtn: {
    padding: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.m,
    padding: 4,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    backgroundColor: colors.surface,
    borderRadius: radius.s,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  quantityText: {
    width: 24,
    textAlign: 'center',
    fontWeight: '800',
    color: colors.text,
    fontSize: 14,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    ...shadows.large,
  },
  footer: {
    padding: sizes.l,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: sizes.m,
  },
  summaryText: {
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  summaryValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: sizes.m,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: sizes.l,
  },
  totalText: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.text,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.primary,
  },
  checkoutBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.large,
  },
  checkoutBtnText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginRight: sizes.s,
  }
});
