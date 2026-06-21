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
import { STORES, MATLAND_DEALS } from '../data/stores';
import { useTheme } from '../theme/ThemeContext';

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBarStyle} backgroundColor={theme.headerBg} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.headerBg }]}>
        <View>
          <Text style={styles.pageTitle}>
            Hardware<Text style={styles.titleAccent}>Wize</Text>
          </Text>
          <Text style={styles.headerSub}>Compare & Save on Hardware</Text>
        </View>
        <TouchableOpacity 
          style={styles.settingsBtn}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="settings-outline" size={22} color="#1a1a2e" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
          <View style={styles.profileAvatar}>
            <Text style={styles.avatarText}>🔨</Text>
          </View>
          <View>
            <Text style={[styles.profileName, { color: theme.text }]}>Welcome back!</Text>
            <Text style={[styles.profileSub, { color: theme.textSecondary }]}>Your hardware pricing hub</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SA</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickRow}>
          <TouchableOpacity 
            style={[styles.quickCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('Search')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#fff0e6' }]}>
              <Ionicons name="search" size={22} color="#ff6b35" />
            </View>
            <Text style={styles.quickLabel}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.quickCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('List')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#e6f0ff' }]}>
              <Ionicons name="list" size={22} color="#007aff" />
            </View>
            <Text style={styles.quickLabel}>My List</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.quickCard, { backgroundColor: theme.card }]}
            onPress={() => navigation.navigate('Hire')}
          >
            <View style={[styles.quickIcon, { backgroundColor: '#e6f9ed' }]}>
              <Ionicons name="people" size={22} color="#34c759" />
            </View>
            <Text style={styles.quickLabel}>Hire</Text>
          </TouchableOpacity>
        </View>

        {/* Matland Hardware - Featured Section */}
        <View style={[styles.matlandSection, { backgroundColor: theme.card }]}> 
          <View style={styles.matlandHeader}>
            <View style={styles.matlandLogo}>
              <Text style={styles.matlandLogoText}>M</Text>
            </View>
            <View>
              <Text style={styles.matlandTitle}>Matland Hardware</Text>
              <Text style={styles.matlandSubtitle}>Premium Tools & Building Supplies</Text>
            </View>
          </View>

          <View style={styles.dealCarousel}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingRight: 4 }}>
              {MATLAND_DEALS.map((deal) => (
                <TouchableOpacity key={deal.id} style={styles.dealCard}>
                  <View style={styles.dealEmoji}>
                    <Text style={{ fontSize: 28 }}>{deal.emoji}</Text>
                  </View>
                  <View style={styles.dealInfo}>
                    <Text style={styles.dealName} numberOfLines={2}>{deal.name}</Text>
                    <View style={styles.dealPriceRow}>
                      <Text style={styles.dealPrice}>R{deal.price}</Text>
                      <Text style={styles.dealOriginal}>R{deal.originalPrice}</Text>
                    </View>
                    <View style={styles.dealBadge}>
                      <Text style={styles.dealBadgeText}>
                        Save R{deal.originalPrice - deal.price}
                      </Text>
                    </View>
                    <Text style={styles.dealUnit}>{deal.unit}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Section Title */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>SA Hardware Stores</Text>

        {/* Stores Grid */}
        <View style={styles.storesGrid}>
          {STORES.map((store) => (
            <TouchableOpacity 
              key={store.id} 
              style={[styles.storeCard, { backgroundColor: theme.card }]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('StoreProducts', { store })}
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
              <Text style={[styles.storeName, { color: theme.text }]}>{store.name}</Text>
              <Text style={[styles.storeDesc, { color: theme.textSecondary }]}>{store.description}</Text>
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
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  titleAccent: {
    color: '#ff6b35',
  },
  headerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
    marginTop: 2,
  },
  profileCard: {
    marginHorizontal: 24,
    marginTop: 20,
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
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 26,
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
    fontWeight: '500',
  },
  badge: {
    backgroundColor: '#fff0e6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginLeft: 'auto',
  },
  badgeText: {
    fontSize: 11,
    color: '#ff6b35',
    fontWeight: '800',
  },
  quickRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 10,
    marginBottom: 20,
  },
  quickCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  quickIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  // Matland Hardware Featured Section
  matlandSection: {
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#2E7D32',
  },
  matlandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  matlandLogo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matlandLogoText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
  },
  matlandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2E7D32',
  },
  matlandSubtitle: {
    fontSize: 11,
    color: '#8e8e93',
    fontWeight: '500',
    marginTop: 1,
  },
  dealCarousel: {
    marginBottom: 4,
  },
  dealCard: {
    width: 160,
    backgroundColor: '#f8fffb',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e8f5e9',
    gap: 8,
  },
  dealEmoji: {
    alignItems: 'center',
    marginBottom: 4,
  },
  dealInfo: {
    gap: 4,
  },
  dealName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1a1a2e',
    lineHeight: 16,
  },
  dealPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dealPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2E7D32',
  },
  dealOriginal: {
    fontSize: 11,
    color: '#8e8e93',
    textDecorationLine: 'line-through',
  },
  dealBadge: {
    backgroundColor: '#e6f9ed',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  dealBadgeText: {
    fontSize: 10,
    color: '#34c759',
    fontWeight: '700',
  },
  dealUnit: {
    fontSize: 10,
    color: '#8e8e93',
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
