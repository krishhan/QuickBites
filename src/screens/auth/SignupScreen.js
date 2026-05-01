import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, sizes, radius, shadows } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const validateForm = () => {
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }

    // Minimum 8 chars, 1 number
    const passwordRegex = /^(?=.*[0-9]).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError("Password must be at least 8 characters long and contain a number.");
      return false;
    }

    return true;
  };

  const handleSignup = async () => {
    setError(null);
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      // Create Base Account
      const userCredentials = await createUserWithEmailAndPassword(auth, email.trim(), password);
      
      // Map User Data in Firestore DB securely
      await setDoc(doc(db, "users", userCredentials.user.uid), {
        name: name.trim(),
        email: email.trim(),
        createdAt: new Date().toISOString()
      });
      
    } catch (err) {
      let friendlyError = "An error occurred during sign up.";
      
      switch (err.code) {
        case 'auth/email-already-in-use':
          friendlyError = "An account with this email already exists.";
          break;
        case 'auth/invalid-email':
          friendlyError = "The email address is improperly formatted.";
          break;
        case 'auth/weak-password':
          friendlyError = "The password you provided is too weak.";
          break;
        default:
          friendlyError = err.message;
      }
      
      setError(friendlyError);
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.bubbleRight} />
      <View style={styles.bubbleLeft} />

      <BlurView intensity={80} tint="light" style={styles.glassContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <View style={styles.headerContainer}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>Sign up to start your journey</Text>
            </View>

            {error && (
              <View style={styles.errorContainer}>
                <MaterialCommunityIcons name="alert-circle-outline" size={20} color={colors.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="account-outline" size={22} color={colors.textSecondary} style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="John Doe"
                  placeholderTextColor={colors.textSecondary}
                  value={name}
                  onChangeText={(text) => { setName(text); setError(null); }}
                  autoCapitalize="words"
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="email-outline" size={22} color={colors.textSecondary} style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="john@example.com"
                  placeholderTextColor={colors.textSecondary}
                  value={email}
                  onChangeText={(text) => { setEmail(text); setError(null); }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="lock-outline" size={22} color={colors.textSecondary} style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Create a strong password"
                  placeholderTextColor={colors.textSecondary}
                  value={password}
                  onChangeText={(text) => { setPassword(text); setError(null); }}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                  <MaterialCommunityIcons 
                    name={showPassword ? "eye-off-outline" : "eye-outline"} 
                    size={22} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputWrapper}>
              <Text style={styles.inputLabel}>Confirm Password</Text>
              <View style={styles.inputContainer}>
                <MaterialCommunityIcons name="shield-check-outline" size={22} color={colors.textSecondary} style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder="Repeat your password"
                  placeholderTextColor={colors.textSecondary}
                  value={confirmPassword}
                  onChangeText={(text) => { setConfirmPassword(text); setError(null); }}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
                  <MaterialCommunityIcons 
                    name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                    size={22} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.signupButton}
              onPress={handleSignup}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.signupButtonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.loginText}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </BlurView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  bubbleRight: {
    position: 'absolute',
    top: 50,
    right: -100,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255, 152, 0, 0.15)', // Accent color
  },
  bubbleLeft: {
    position: 'absolute',
    bottom: -100,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(229, 57, 53, 0.12)', // Primary
  },
  glassContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: sizes.xl,
  },
  content: {
    backgroundColor: colors.glassBackground,
    borderRadius: radius.xl,
    padding: sizes.xl,
    ...shadows.medium,
  },
  headerContainer: {
    marginBottom: sizes.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: sizes.xs,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    padding: sizes.m,
    borderRadius: radius.m,
    marginBottom: sizes.m,
  },
  errorText: {
    color: colors.error,
    marginLeft: sizes.s,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  inputWrapper: {
    marginBottom: sizes.m,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: sizes.s,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.m,
    height: 56,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: sizes.m,
  },
  icon: {
    marginRight: sizes.s,
  },
  eyeIcon: {
    padding: sizes.xs,
  },
  input: {
    flex: 1,
    height: '100%',
    color: colors.text,
    fontSize: 16,
  },
  signupButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: sizes.m,
    ...shadows.large,
  },
  signupButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: sizes.xl,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  loginText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 15,
  }
});
