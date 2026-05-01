import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TextInput, Image, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { colors, sizes, radius, shadows } from '../../theme';
import { categories, restaurants } from '../../utils/dummyData';
import { AppContext } from '../../context/AppContext';
import * as Location from 'expo-location';

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AppContext);
  const [locationName, setLocationName] = React.useState('Current Location');

  React.useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationName('Permission denied');
        return;
      }
      try {
        let location = await Location.getCurrentPositionAsync({});
        let reverseGeocode = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        });
        if (reverseGeocode.length > 0) {
          const place = reverseGeocode[0];
          setLocationName(`${place.city || place.name || 'Unknown'}, ${place.region || 'Loc'}`);
        } else {
          setLocationName('Unknown Location');
        }
      } catch (error) {
        setLocationName('Location error');
      }
    })();
  }, []);

  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={styles.categoryImageContainer}>
        <Text style={styles.categoryEmoji}>{item.image}</Text>
      </View>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderRestaurant = ({ item }) => (
    <TouchableOpacity 
      style={styles.restaurantCard}
      onPress={() => navigation.navigate('RestaurantDetails', { restaurant: item })}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.restaurantImage} />
      <View style={styles.deliveryBadge}>
        <Text style={styles.deliveryBadgeText}>{item.deliveryTime}</Text>
      </View>
      <View style={styles.restaurantInfo}>
        <View style={styles.restaurantHeader}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <View style={styles.ratingContainer}>
            <MaterialCommunityIcons name="star" size={14} color={colors.white} />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        <Text style={styles.restaurantTags}>{item.tags.join(' • ')}</Text>
        
        <View style={styles.deliveryInfo}>
          <MaterialCommunityIcons name="bike" size={16} color={colors.primary} />
          <Text style={styles.deliveryText}>Free Delivery</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <BlurView intensity={90} tint="light" style={styles.headerGlass}>
        <SafeAreaView edges={['top']} />
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Deliver to</Text>
            <TouchableOpacity style={styles.locationContainer}>
              <Text style={styles.location}>{locationName}</Text>
              <MaterialCommunityIcons name="chevron-down" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.profileAvatar} onPress={() => navigation.navigate('Profile')}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() || 'U'}</Text>
          </TouchableOpacity>
        </View>
      </BlurView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <MaterialCommunityIcons name="magnify" size={24} color={colors.textSecondary} style={styles.searchIcon} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search restaurants, dishes..."
              placeholderTextColor={colors.textSecondary}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialCommunityIcons name="tune-vertical" size={22} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Premium Banner */}
        <View style={styles.bannerContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80' }} 
            style={styles.bannerImage} 
          />
          <BlurView intensity={60} tint="dark" style={styles.bannerOverlay}>
            <View style={styles.bannerContent}>
              <View style={styles.bannerBadge}>
                <Text style={styles.bannerBadgeText}>PROMO</Text>
              </View>
              <Text style={styles.bannerTitle}>Free Delivery</Text>
              <Text style={styles.bannerSubtitle}>On your first 3 orders today</Text>
            </View>
          </BlurView>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />

        {/* Popular Restaurants */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Restaurants</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {restaurants.map(restaurant => (
          <View key={restaurant.id}>
            {renderRestaurant({item: restaurant})}
          </View>
        ))}
        
        <View style={{height: 40}} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGlass: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: sizes.l,
    paddingBottom: sizes.m,
    paddingTop: sizes.s,
  },
  greeting: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  location: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginRight: 4,
  },
  profileAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
  },
  avatarText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 20,
  },
  scrollContent: {
    paddingTop: 110, // Avoid glass header
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: sizes.l,
    marginTop: sizes.s,
    marginBottom: sizes.m,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    paddingHorizontal: sizes.m,
    marginRight: sizes.m,
    ...shadows.small,
  },
  searchIcon: {
    marginRight: sizes.s,
  },
  searchInput: {
    flex: 1,
    height: 52,
    fontSize: 15,
    color: colors.text,
  },
  filterButton: {
    width: 52,
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: radius.l,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
  bannerContainer: {
    marginHorizontal: sizes.l,
    marginVertical: sizes.m,
    borderRadius: radius.xl,
    overflow: 'hidden',
    height: 160,
    ...shadows.large,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: sizes.l,
  },
  bannerContent: {
    zIndex: 2,
  },
  bannerBadge: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
    paddingHorizontal: sizes.s,
    paddingVertical: 4,
    borderRadius: radius.s,
    marginBottom: sizes.s,
  },
  bannerBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: 26,
    fontWeight: '900',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: sizes.l,
    marginTop: sizes.l,
    marginBottom: sizes.m,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  categoriesList: {
    paddingHorizontal: sizes.l,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 22,
  },
  categoryImageContainer: {
    width: 65,
    height: 65,
    backgroundColor: colors.surface,
    borderRadius: radius.round,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.small,
    marginBottom: sizes.s,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  restaurantCard: {
    backgroundColor: colors.surface,
    marginHorizontal: sizes.l,
    marginBottom: sizes.l,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadows.medium,
  },
  restaurantImage: {
    width: '100%',
    height: 180,
  },
  deliveryBadge: {
    position: 'absolute',
    top: sizes.m,
    right: sizes.m,
    backgroundColor: colors.glassBackground,
    paddingHorizontal: sizes.m,
    paddingVertical: 6,
    borderRadius: radius.round,
  },
  deliveryBadgeText: {
    fontWeight: '800',
    fontSize: 12,
    color: colors.text,
  },
  restaurantInfo: {
    padding: sizes.l,
  },
  restaurantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: sizes.s,
    paddingVertical: 4,
    borderRadius: radius.s,
    marginLeft: sizes.m,
  },
  ratingText: {
    marginLeft: 4,
    fontWeight: 'bold',
    color: colors.white,
    fontSize: 13,
  },
  restaurantTags: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 6,
    fontWeight: '500',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: sizes.m,
    paddingTop: sizes.m,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  deliveryText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  }
});
