import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/Colors';

const APP_VERSION = '1.0.0';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Heilsbronn');
  const [postalCode, setPostalCode] = useState('91560');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'paypal' | 'card'>('cash');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const [
        savedName,
        savedEmail,
        savedPhone,
        savedAddress,
        savedPaymentMethod,
      ] = await Promise.all([
        AsyncStorage.getItem('@profile_name'),
        AsyncStorage.getItem('@profile_email'),
        AsyncStorage.getItem('@saved_phone'),
        AsyncStorage.getItem('@saved_address'),
        AsyncStorage.getItem('@profile_payment_method'),
      ]);

      if (savedName) setName(savedName);
      if (savedEmail) setEmail(savedEmail);
      if (savedPhone) setPhone(savedPhone);
      if (savedAddress) {
        const address = JSON.parse(savedAddress);
        setStreet(address.street || '');
        setCity(address.city || 'Heilsbronn');
        setPostalCode(address.postalCode || '91560');
      }
      if (savedPaymentMethod) {
        setPaymentMethod(savedPaymentMethod as 'cash' | 'paypal' | 'card');
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    try {
      await Promise.all([
        AsyncStorage.setItem('@profile_name', name),
        AsyncStorage.setItem('@profile_email', email),
        AsyncStorage.setItem('@saved_phone', phone),
        AsyncStorage.setItem(
          '@saved_address',
          JSON.stringify({ street, city, postalCode })
        ),
        AsyncStorage.setItem('@profile_payment_method', paymentMethod),
      ]);

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Erfolg', 'Profil wurde gespeichert');
    } catch (error) {
      console.error('Failed to save profile:', error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Fehler', 'Profil konnte nicht gespeichert werden');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Abmelden',
      'Diese Funktion wird in Phase 2 mit Authentifizierung implementiert',
      [{ text: 'OK' }]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Laden...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>

      {/* Persönliche Daten */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 Persönliche Daten</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Max Mustermann"
            placeholderTextColor={Colors.mutedGray}
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-Mail</Text>
          <TextInput
            style={styles.input}
            placeholder="max@example.com"
            placeholderTextColor={Colors.mutedGray}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Telefon</Text>
          <TextInput
            style={styles.input}
            placeholder="+49 123 456789"
            placeholderTextColor={Colors.mutedGray}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>
      </View>

      {/* Standard-Lieferadresse */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Standard-Lieferadresse</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Straße & Hausnummer</Text>
          <TextInput
            style={styles.input}
            placeholder="Musterstraße 123"
            placeholderTextColor={Colors.mutedGray}
            value={street}
            onChangeText={setStreet}
          />
        </View>
        <View style={styles.inputRow}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>PLZ</Text>
            <TextInput
              style={styles.input}
              placeholder="91560"
              placeholderTextColor={Colors.mutedGray}
              value={postalCode}
              onChangeText={setPostalCode}
              keyboardType="number-pad"
            />
          </View>
          <View style={[styles.inputGroup, { flex: 2 }]}>
            <Text style={styles.label}>Stadt</Text>
            <TextInput
              style={styles.input}
              placeholder="Heilsbronn"
              placeholderTextColor={Colors.mutedGray}
              value={city}
              onChangeText={setCity}
            />
          </View>
        </View>
      </View>

      {/* Zahlungsmethode */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💳 Standard-Zahlungsmethode</Text>
        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'cash' && styles.paymentOptionSelected,
          ]}
          onPress={() => {
            setPaymentMethod('cash');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.paymentOptionText}>💵 Bar bei Lieferung</Text>
          {paymentMethod === 'cash' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'paypal' && styles.paymentOptionSelected,
          ]}
          onPress={() => {
            setPaymentMethod('paypal');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.paymentOptionText}>🅿️ PayPal</Text>
          {paymentMethod === 'paypal' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'card' && styles.paymentOptionSelected,
          ]}
          onPress={() => {
            setPaymentMethod('card');
            Haptics.selectionAsync();
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.paymentOptionText}>💳 Kreditkarte</Text>
          {paymentMethod === 'card' && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
      </View>

      {/* Speichern Button */}
      <TouchableOpacity style={styles.saveButton} onPress={saveProfile} activeOpacity={0.8}>
        <Text style={styles.saveButtonText}>Profil speichern</Text>
      </TouchableOpacity>

      {/* Abmelden */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.7}
      >
        <Text style={styles.logoutButtonText}>Abmelden</Text>
      </TouchableOpacity>

      {/* App Version */}
      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Der Neue Blitz Pizza App</Text>
        <Text style={styles.versionNumber}>Version {APP_VERSION}</Text>
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.warmBeige,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: Colors.mutedGray,
  },
  header: {
    backgroundColor: Colors.darkTeal,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white,
  },
  section: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.darkText,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.warmBeige,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 15,
    color: Colors.darkText,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    backgroundColor: Colors.warmBeige,
  },
  paymentOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF5ED',
  },
  paymentOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.darkText,
  },
  checkmark: {
    fontSize: 20,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.spicyRed,
  },
  logoutButtonText: {
    color: Colors.spicyRed,
    fontSize: 16,
    fontWeight: '600',
  },
  versionContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  versionText: {
    fontSize: 14,
    color: Colors.mutedGray,
    marginBottom: 4,
  },
  versionNumber: {
    fontSize: 12,
    color: Colors.mutedGray,
  },
  spacer: {
    height: 20,
  },
});
