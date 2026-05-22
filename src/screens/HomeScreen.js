import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { STORES } from '../data/stores';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f3f7" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.settingsBtn}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="settings-outline" size={22} color="#1a1a2e" />
        </TouchableOpacity>
        <Text style={styles.pageTitle}>
          Hard<Text style={styles.titleAccent}>wize</Text>
        </Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View>
            <Text style={styles.profileName}>Welcome back!</Text>
            <Text style={styles.profileSub}>Compare & Save on Hardware</Text>
          </View>
        </View>

        {/* Section Title */}
        <Text style={styles.sectionTitle}>South African Stores</Text>

        {/* Stores Grid */}
        <View style={styles.storesGrid}>
          {STORES.map((store) => (
            <TouchableOpacity 
              key={store.id} 
              style={styles.storeCard}
              activeOpacity={0.8}
              onPress={() => {}}
            >
              <View style={[styles.storeLogo, { backgroundColor: store.color }]}>
                {store.logo ? (
                  <Image source={store.logo} style={styles.logoImage} resizeMode="cover" />
                ) : (
                  <Text style={[styles.logoPlaceholder, { color: store.textColor }]}>
                    {store.name[0]}
                  </Text>
                )}
              </View>
              <Text style={styles.storeName}>{store.name}</Text>
              <Text style={styles.storeDesc}>{store.description}</Text>
            </TouchableOpacity>
          ))}

          {/* Add Store Card */}
          <TouchableOpacity 
            style={styles.storeCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Settings')}
          >
            <View style={[styles.storeLogo, { backgroundColor: '#fff0e6' }]}>
              <Text style={[styles.logoPlaceholder, { color: '#ff6b35', fontSize: 28 }]}>+</Text>
            </View>
            <Text style={styles.storeName}>Add Store</Text>
            <Text style={styles.storeDesc}>{'Add any hardware\nstore you want'}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f3f7',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a2e',
    letterSpacing: -0.5,
  },
  titleAccent: {
    color: '#ff6b35',
  },
  profileCard: {
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#667eea',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 3,
  },
  profileSub: {
    fontSize: 12,
    color: '#8e8e93',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  sectionTitle: {
    paddingHorizontal: 24,
    paddingBottom: 14,
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  storesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 14,
  },
  storeCard: {
    width: '47%',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  storeLogo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    overflow: 'hidden',
  },
  logoImage: {
    width: 80,
    height: 80,
    borderRadius: 20,
  },
  logoPlaceholder: {
    fontSize: 32,
    fontWeight: '800',
  },
  storeName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
    textAlign: 'center',
  },
  storeDesc: {
    fontSize: 11,
    color: '#8e8e93',
    textAlign: 'center',
    lineHeight: 16,
  },
});