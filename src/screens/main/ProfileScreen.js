import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, sizes, radius, shadows } from '../../theme';
import { AppContext } from '../../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(AppContext);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", onPress: logout, style: "destructive" }
      ]
    );
  };

  const renderOption = (icon, title, color = colors.text) => (
    <TouchableOpacity style={styles.optionRow}>
      <View style={styles.optionLeft}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name={icon} size={20} color={color} />
        </View>
        <Text style={[styles.optionTitle, { color }]}>{title}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={colors.border} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Profile Info */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'guest@example.com'}</Text>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.card}>
            {renderOption('map-marker-outline', 'Saved Addresses')}
            <View style={styles.divider} />
            {renderOption('credit-card-outline', 'Payment Methods')}
            <View style={styles.divider} />
            {renderOption('bell-outline', 'Notifications')}
          </View>

          <Text style={styles.sectionTitle}>More</Text>
          <View style={styles.card}>
            {renderOption('help-circle-outline', 'Help & Support')}
            <View style={styles.divider} />
            {renderOption('information-outline', 'About App')}
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={24} color={colors.error} />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>

          <Text style={styles.appVersion}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: sizes.xl,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: sizes.m,
    ...shadows.medium,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.white,
  },
  userEmail: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.8,
    marginTop: 4,
  },
  editButton: {
    marginTop: sizes.m,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: sizes.m,
    paddingVertical: sizes.s,
    borderRadius: radius.round,
  },
  editButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  optionsContainer: {
    padding: sizes.m,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginTop: sizes.l,
    marginBottom: sizes.s,
    marginLeft: sizes.s,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    ...shadows.small,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: sizes.m,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: radius.round,
    backgroundColor: colors.secondaryContainer,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: sizes.m,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: sizes.xl + sizes.m,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: sizes.xl,
    padding: sizes.m,
    backgroundColor: colors.surface,
    borderRadius: radius.l,
    ...shadows.small,
  },
  logoutText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: sizes.s,
  },
  appVersion: {
    textAlign: 'center',
    marginTop: sizes.xl,
    color: colors.textSecondary,
    fontSize: 12,
  }
});
