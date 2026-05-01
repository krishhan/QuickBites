import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { colors, radius } from '../../theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SplashScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(150)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Dynamic bouncy entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 12,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(translateYAnim, {
        toValue: 0,
        tension: 15,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.back(2)),
        useNativeDriver: true,
      })
    ]).start(() => {
      // Endless pulse after entrance
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          })
        ])
      ).start();
    });
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-10deg', '0deg']
  });

  return (
    <View style={styles.container}>
      <Animated.View style={styles.backgroundBubbleRight} />
      <Animated.View style={styles.backgroundBubbleLeft} />
      
      <Animated.View style={{ 
          opacity: fadeAnim, 
          transform: [
            { translateY: translateYAnim }, 
            { scale: scaleAnim },
            { rotate: spin },
            { scale: pulseAnim }
          ], 
          alignItems: 'center' 
      }}>
        <Text style={styles.title}>QuickBites</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E', // Very dark apple-esque premium background
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundBubbleRight: {
    position: 'absolute',
    top: 50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primary,
    opacity: 0.1,
  },
  backgroundBubbleLeft: {
    position: 'absolute',
    bottom: 50,
    left: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.accent,
    opacity: 0.1,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: 1.5,
  }
});
