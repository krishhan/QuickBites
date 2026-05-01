import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Listen to Firebase Auth state globally
  useEffect(() => {
    const fetchUserData = async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch additional profile data (like Full Name) from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser({ ...firebaseUser, ...userDoc.data() });
          } else {
            setUser(firebaseUser); // fallback if no specific doc
          }
        } catch (error) {
          console.error("Failed to fetch user data", error);
          setUser(firebaseUser); // at least assign base auth
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      fetchUserData(firebaseUser);
    });

    return () => unsubscribe();
  }, []);

  // Sync Cart manually on initialization independently of Auth
  useEffect(() => {
    const loadCart = async () => {
      try {
        const storedCart = await AsyncStorage.getItem('@cart');
        if (storedCart) setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error("Failed to load cart", e);
      }
    };
    loadCart();
  }, []);

  // Now logout just hits Firebase directly
  const logout = async () => {
    try {
      await signOut(auth);
      setCart([]);
      await AsyncStorage.removeItem('@cart');
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // Cart operations
  const addToCart = async (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(i => i.id === item.id);
      let newCart;
      if (existingItem) {
        newCart = prevCart.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        newCart = [...prevCart, { ...item, quantity: 1 }];
      }
      
      AsyncStorage.setItem('@cart', JSON.stringify(newCart)).catch(e => console.error(e));
      return newCart;
    });
  };

  const removeFromCart = async (itemId) => {
    setCart((prevCart) => {
      const newCart = prevCart.filter(i => i.id !== itemId);
      AsyncStorage.setItem('@cart', JSON.stringify(newCart)).catch(e => console.error(e));
      return newCart;
    });
  };

  const updateQuantity = async (itemId, change) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(i => i.id === itemId);
      if (!existingItem) return prevCart;

      const newQuantity = existingItem.quantity + change;
      let newCart;

      if (newQuantity <= 0) {
        newCart = prevCart.filter(i => i.id !== itemId);
      } else {
        newCart = prevCart.map(i => 
          i.id === itemId ? { ...i, quantity: newQuantity } : i
        );
      }

      AsyncStorage.setItem('@cart', JSON.stringify(newCart)).catch(e => console.error(e));
      return newCart;
    });
  };

  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem('@cart');
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <AppContext.Provider value={{
      user,
      logout,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};
