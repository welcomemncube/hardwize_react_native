import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [theme, setTheme] = useState('light');
  const [modalVisible, setModalVisible] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');

  const settingsSections = [
    {
      items: [
        {
          icon: 'add-circle-outline',
          iconBg: '#fff0e6',
          iconColor: '#ff6b35',
          name: 'Add Store',
          desc: 'Add any hardware store to compare prices',
          action: () => setModalVisible(true),
        },
        {
          icon: 'notifications-outline',
          iconBg: '#e6f0ff',
          iconColor: '#007aff',
          name: 'Price Alerts',
          desc: 'Get notified when prices drop',
          action: () => alert('Price Alerts settings coming soon!'),
        },
        {
          icon: 'cash-outline',
          iconBg: '#e6f9ed',
          iconColor: '#34c759',
          name: 'Currency',
          desc: 'South African Rand (ZAR)',
          action: () => alert('Currency settings coming soon!'),
        },
      ],
    },
    {
      items: [
        {
          icon: 'person-outline',
          iconBg: '#f3e6ff',
          iconColor: '#af52de',
          name: 'Account',
          desc: 'Manage your profile',
          action: () => alert('Account settings coming soon!'),
        },
        {
          icon: 'lock-closed-outline',
          iconBg: '#ffe6eb',
          iconColor: '#ff2d55',
          name: 'Privacy',
          desc: 'Data and permissions',
          action: () => alert('Privacy settings coming soon!'),
        },
        {
          icon: 'help-circle-outline',
          iconBg: '#fff5e6',
          iconColor: '#ff9500',
          name: 'Help & Support',
          desc: 'FAQs and contact',
          action: () => alert('Help center coming soon!'),
        },
      ],
    },
  ];

  const handleAddStore = () => {
    if (newStoreName.trim()) {
      alert(`✓ "${newStoreName}" added to your stores!`);
      setNewStoreName('');
      setModalVisible(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f2f3f7" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.pageTitle}>Settings</Text>
        </View>

        {/* Theme Toggle */}
        <View style={styles.themeToggle}>
          <Text style={styles.themeTitle}>🎨 App Theme</Text>
          <View style={styles.themeOptions}>
            <TouchableOpacity 
              style={[styles.themeOption, theme === 'light' && styles.themeOptionActive]}
              onPress={() => setTheme('light')}
            >
              <Text style={styles.themeOptionIcon}>☀️</Text>
              <Text style={styles.themeOptionLabel}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.themeOption, theme === 'dark' && styles.themeOptionActive]}
              onPress={() => setTheme('dark')}
            >
              <Text style={styles.themeOptionIcon}>🌙</Text>
              <Text style={[styles.themeOptionLabel, { color: '#fff' }]}>Dark</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.settingsSection}>
            {section.items.map((item, itemIndex) => (
              <View key={itemIndex}>
                <TouchableOpacity style={styles.settingsItem} onPress={item.action}>
                  <View style={[styles.settingsItemIcon, { backgroundColor: item.iconBg }]}>
                    <Ionicons name={item.icon} size={20} color={item.iconColor} />
                  </View>
                  <View style={styles.settingsItemInfo}>
                    <Text style={styles.settingsItemName}>{item.name}</Text>
                    <Text style={styles.settingsItemDesc}>{item.desc}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#ccc" />
                </TouchableOpacity>
                {itemIndex < section.items.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        ))}

        {/* Footer */}
        <Text style={styles.footer}>Hardwize v1.0.0 · Made in 🇿🇦</Text>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Add Store Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Add Store</Text>
            <Text style={styles.modalSubtitle}>Add any hardware store to compare prices</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Store name (e.g. Buco)"
              placeholderTextColor="#999"
              value={newStoreName}
              onChangeText={setNewStoreName}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Store website (optional)"
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.modalBtn} onPress={handleAddStore}>
              <Text style={styles.modalBtnText}>Add Store</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 15,
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a2e',
  },
  themeToggle: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  themeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  themeOption: {
    flex: 1,
    padding: 16,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  themeOptionActive: {
    borderColor: '#ff6b35',
  },
  themeOptionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  themeOptionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  settingsSection: {
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
  },
  settingsItemIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsItemInfo: {
    flex: 1,
  },
  settingsItemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 2,
  },
  settingsItemDesc: {
    fontSize: 12,
    color: '#8e8e93',
  },
  divider: {
    height: 1,
    backgroundColor: '#f2f3f7',
    marginHorizontal: 16,
  },
  footer: {
    textAlign: 'center',
    padding: 20,
    color: '#8e8e93',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
  },
  modalHandle: {
    width: 40,
    height: 5,
    backgroundColor: '#ddd',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#8e8e93',
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#f2f3f7',
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    marginBottom: 12,
    color: '#1a1a2e',
  },
  modalBtn: {
    backgroundColor: '#ff6b35',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  modalBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  modalClose: {
    alignItems: 'center',
    padding: 12,
    marginTop: 8,
  },
  modalCloseText: {
    color: '#8e8e93',
    fontSize: 14,
    fontWeight: '600',
  },
});