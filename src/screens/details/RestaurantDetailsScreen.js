import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { colors, sizes, radius, shadows } from '../../theme';
import { AppContext } from '../../context/AppContext';

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const { addToCart, cart } = useContext(AppContext);

  const getCartItemCount = (itemId) => {
    const item = cart.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const renderMenuItem = ({ item }) => {
    const count = getCartItemCount(item.id);
    
    return (
      <View style={styles.menuItem}>
        <View style={styles.menuItemImageContainer}>
          <Image source={{ uri: item.image }} style={styles.menuItemImage} />
        </View>
        <View style={styles.menuItemInfo}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemDescription} numberOfLines={2}>{item.description}</Text>
          <View style={styles.menuItemBottom}>
            <Text style={styles.menuItemPrice}>₹{item.price.toFixed(2)}</Text>
            <TouchableOpacity 
              style={[styles.addButton, count > 0 && styles.addButtonActive]}
              onPress={() => addToCart({ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name })}
            >
              {count > 0 ? (
                <>
                  <Text style={styles.addedBadgeText}>{count}</Text>
                  <MaterialCommunityIcons name="check" size={14} color={colors.white} style={{marginLeft: 2}}/>
                </>
              ) : (
                <MaterialCommunityIcons name="plus" size={18} color={colors.primary} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Background Image Header */}
      <View style={styles.imageHeaderWrapper}>
        <Image source={{ uri: restaurant.image }} style={styles.coverImage} />
        <View style={styles.imageGradientOverlay} />
      </View>

      <SafeAreaView style={styles.header} edges={['top']}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <BlurView intensity={80} tint="light" style={styles.glassButtonIcon}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
          </BlurView>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton}>
          <BlurView intensity={80} tint="light" style={styles.glassButtonIcon}>
            <MaterialCommunityIcons name="heart-outline" size={24} color={colors.text} />
          </BlurView>
        </TouchableOpacity>
      </SafeAreaView>

      <FlatList
        data={restaurant.menu}
        renderItem={renderMenuItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        ListHeaderComponent={
          <>
            <View style={styles.restaurantInfoCard}>
              <View style={styles.restaurantInfoHeader}>
                <Text style={styles.title}>{restaurant.name}</Text>
                <View style={styles.ratingInfo}>
                  <MaterialCommunityIcons name="star" size={16} color={colors.white} />
                  <Text style={styles.ratingText}>{restaurant.rating}</Text>
                </View>
              </View>
              <Text style={styles.tags}>{restaurant.tags.join(' • ')}</Text>
              
              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="clock-outline" size={20} color={colors.primary} />
                  <Text style={styles.detailText}>{restaurant.deliveryTime}</Text>
                </View>
                <View style={styles.detailDivider} />
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="currency-usd" size={20} color={colors.primary} />
                  <Text style={styles.detailText}>Free Delivery</Text>
                </View>
              </View>
            </View>

            <View style={styles.listHeader}>
              <Text style={styles.menuTitle}>Popular Items</Text>
            </View>
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageHeaderWrapper: {
    width: '100%',
    height: 300,
    position: 'absolute',
    top: 0,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  imageGradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
    backgroundColor: 'rgba(28, 28, 30, 0.4)', // Fades text better
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: sizes.m,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  glassButtonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  backButton: {
    borderRadius: 22,
    ...shadows.small,
  },
  favoriteButton: {
    borderRadius: 22,
    ...shadows.small,
  },
  scrollContent: {
    paddingTop: 240, // Space to show the image behind
    paddingBottom: sizes.xxxl,
  },
  restaurantInfoCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: sizes.xl,
    paddingBottom: sizes.l,
    ...shadows.medium,
  },
  restaurantInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    flex: 1,
  },
  ratingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: sizes.s,
    paddingVertical: 6,
    borderRadius: radius.s,
    marginLeft: sizes.m,
  },
  ratingText: {
    fontWeight: '800',
    marginLeft: 4,
    color: colors.white,
    fontSize: 14,
  },
  tags: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: 8,
    fontWeight: '500',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: sizes.l,
    backgroundColor: colors.background,
    padding: sizes.m,
    borderRadius: radius.l,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  detailText: {
    marginLeft: sizes.s,
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  listHeader: {
    paddingHorizontal: sizes.l,
    paddingTop: sizes.xl,
    paddingBottom: sizes.m,
    backgroundColor: colors.background,
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  menuItem: {
    flexDirection: 'row',
    marginHorizontal: sizes.l,
    marginBottom: sizes.m,
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    overflow: 'hidden',
    ...shadows.small,
  },
  menuItemImageContainer: {
    width: 110,
    height: 110,
  },
  menuItemImage: {
    width: '100%',
    height: '100%',
  },
  menuItemInfo: {
    flex: 1,
    padding: sizes.m,
    justifyContent: 'space-between',
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  menuItemDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
    marginTop: 4,
  },
  menuItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.background,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonActive: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    width: 'auto',
    paddingHorizontal: sizes.m,
  },
  addedBadgeText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 14,
  }
});
