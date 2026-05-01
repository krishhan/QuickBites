import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, sizes, radius, shadows } from '../../theme';
import { AppContext } from '../../context/AppContext';

export default function PaymentScreen({ route, navigation }) {
  const { totalAmount } = route.params || { totalAmount: 0 };
  const { clearCart } = useContext(AppContext);
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [isSuccess, setIsSuccess] = useState(false);
  
  const scaleValue = new Animated.Value(0);

  const handlePayment = () => {
    setIsSuccess(true);
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();

    // Clear cart and navigate after delay
    setTimeout(() => {
      clearCart();
      navigation.navigate('Main', { screen: 'Orders' });
    }, 2500);
  };

  if (isSuccess) {
    return (
      <View style={styles.successContainer}>
        <Animated.View style={{ transform: [{ scale: scaleValue }], alignItems: 'center' }}>
          <View style={styles.successIconContainer}>
            <MaterialCommunityIcons name="check" size={80} color={colors.white} />
          </View>
          <Text style={styles.successTitle}>Order Placed!</Text>
          <Text style={styles.successSubtitle}>Your food is on the way.</Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Payment Method</Text>

        <TouchableOpacity 
          style={[styles.paymentOption, selectedMethod === 'card' && styles.paymentOptionSelected]}
          onPress={() => setSelectedMethod('card')}
        >
          <View style={styles.paymentOptionLeft}>
            <MaterialCommunityIcons name="credit-card-outline" size={24} color={selectedMethod === 'card' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.paymentOptionText, selectedMethod === 'card' && styles.paymentOptionTextSelected]}>Credit/Debit Card</Text>
          </View>
          <MaterialCommunityIcons 
            name={selectedMethod === 'card' ? "radiobox-marked" : "radiobox-blank"} 
            size={24} 
            color={selectedMethod === 'card' ? colors.primary : colors.border} 
          />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.paymentOption, selectedMethod === 'cod' && styles.paymentOptionSelected]}
          onPress={() => setSelectedMethod('cod')}
        >
          <View style={styles.paymentOptionLeft}>
            <MaterialCommunityIcons name="cash" size={24} color={selectedMethod === 'cod' ? colors.primary : colors.textSecondary} />
            <Text style={[styles.paymentOptionText, selectedMethod === 'cod' && styles.paymentOptionTextSelected]}>Cash on Delivery</Text>
          </View>
          <MaterialCommunityIcons 
            name={selectedMethod === 'cod' ? "radiobox-marked" : "radiobox-blank"} 
            size={24} 
            color={selectedMethod === 'cod' ? colors.primary : colors.border} 
          />
        </TouchableOpacity>

        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotalText}>Total Amount</Text>
            <Text style={styles.summaryTotalValue}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>Place Order • ₹{totalAmount.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: sizes.m,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.surface,
    borderRadius: radius.round,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  content: {
    padding: sizes.m,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: sizes.l,
    marginBottom: sizes.m,
  },
  paymentOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: sizes.l,
    borderRadius: radius.m,
    marginBottom: sizes.m,
    borderWidth: 1,
    borderColor: colors.border,
  },
  paymentOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.secondaryContainer,
  },
  paymentOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentOptionText: {
    marginLeft: sizes.m,
    fontSize: 16,
    color: colors.text,
  },
  paymentOptionTextSelected: {
    fontWeight: 'bold',
    color: colors.primary,
  },
  summaryContainer: {
    marginTop: sizes.xl,
    backgroundColor: colors.surface,
    padding: sizes.l,
    borderRadius: radius.l,
    ...shadows.small,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: sizes.m,
  },
  summaryTotalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  summaryTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  payButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: sizes.l,
    elevation: 3,
  },
  payButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  successContainer: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIconContainer: {
    width: 120,
    height: 120,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: sizes.l,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: sizes.s,
  },
  successSubtitle: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
  }
});
