import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, SafeAreaView, StatusBar, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { PROFESSIONAL_TYPES, getContacts, addContact, deleteContact, getWhatsAppUrl, getFacebookUrl } from '../data/contacts';

export default function SettingsScreen({ navigation }) {
  const { theme, mode, setTheme } = useTheme();
  const [addStoreModal, setAddStoreModal] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');
  const [contactModal, setContactModal] = useState(false);
  const [contactListModal, setContactListModal] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '', company: '', whatsapp: '', facebook: '' });

  const handleAddStore = () => {
    if (newStoreName.trim()) {
      Alert.alert('✓ Done', newStoreName + ' added to your stores!');
      setNewStoreName('');
      setAddStoreModal(false);
    }
  };

  const manageContacts = (type) => {
    setSelectedType(type);
    setContacts(getContacts(type.id));
    setContactListModal(true);
  };

  const openAddContact = (type) => {
    setSelectedType(type);
    setNewContact({ name: '', phone: '', company: '', whatsapp: '', facebook: '' });
    setContactModal(true);
  };

  const saveContact = () => {
    if (!newContact.name.trim()) { Alert.alert('Required', 'Please enter a contact name'); return; }
    if (!newContact.phone.trim()) { Alert.alert('Required', 'Please enter a phone number'); return; }
    const saved = addContact(selectedType.id, {
      name: newContact.name.trim(),
      phone: newContact.phone.trim(),
      company: newContact.company.trim(),
      whatsapp: newContact.whatsapp.trim() || newContact.phone.trim(),
      facebook: newContact.facebook.trim() || null,
    });
    setContactModal(false);
    Alert.alert('✓ Added', saved.name + ' has been added as a ' + selectedType.label);
    setContacts(getContacts(selectedType.id));
  };

  const removeContact = (type, id, name) => {
    Alert.alert('Remove Contact', 'Remove ' + name + ' from ' + type.label + '?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => { deleteContact(type.id, id); setContacts(getContacts(type.id)); } },
    ]);
  };

  const generalItems = [
    { icon: 'add-circle-outline', iconBg: theme.accentLight, iconColor: theme.accent, name: 'Add Store', desc: 'Add any hardware store to compare prices', action: () => setAddStoreModal(true) },
    { icon: 'notifications-outline', iconBg: theme.info + '20', iconColor: theme.info, name: 'Price Alerts', desc: 'Get notified when prices drop', action: () => Alert.alert('Coming Soon', 'Price Alerts will be available in the next update!') },
    { icon: 'cash-outline', iconBg: theme.success + '20', iconColor: theme.success, name: 'Currency', desc: 'South African Rand (ZAR)', action: () => Alert.alert('Currency', 'Currently set to ZAR') },
  ];

  const contactItems = PROFESSIONAL_TYPES.map((type) => ({
    icon: type.icon, iconBg: type.color + '20', iconColor: type.color,
    name: type.label + 's', desc: (getContacts(type.id).length || 0) + ' contact(s)',
    action: () => manageContacts(type),
  }));

  const supportItems = [
    { icon: 'logo-whatsapp', iconBg: theme.success + '20', iconColor: '#25D366', name: 'WhatsApp Support', desc: 'Chat with us on WhatsApp', action: () => Linking.openURL('https://wa.me/27721234567?text=Hi%20HardwareWize') },
    { icon: 'help-circle-outline', iconBg: theme.orange + '20', iconColor: theme.orange, name: 'Help & Support', desc: 'FAQs and contact', action: () => Alert.alert('Help Center', 'Coming soon!') },
  ];

  const renderItems = (items) => items.map((item, i) => (
    <View key={i}>
      <TouchableOpacity style={styles.settingsItem} onPress={item.action}>
        <View style={[styles.settingsItemIcon, { backgroundColor: item.iconBg }]}>
          <Ionicons name={item.icon} size={20} color={item.iconColor} />
        </View>
        <View style={styles.settingsItemInfo}>
          <Text style={[styles.settingsItemName, { color: theme.text }]}>{item.name}</Text>
          <Text style={[styles.settingsItemDesc, { color: theme.textSecondary }]}>{item.desc}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={theme.textSecondary} />
      </TouchableOpacity>
      {i < items.length - 1 && <View style={[styles.divider, { backgroundColor: theme.divider }]} />}
    </View>
  ));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBarStyle} backgroundColor={theme.statusBarBg} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.headerBg }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.headerText} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.pageTitle, { color: theme.headerText }]}>
              Hardware<Text style={{ color: theme.accent }}>Wize</Text>
            </Text>
            <Text style={[styles.headerSub, { color: theme.headerText + '99' }]}>Settings</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Theme Toggle */}
        <View style={[styles.themeToggle, { backgroundColor: theme.card }]}>
          <Text style={[styles.themeTitle, { color: theme.text }]}>App Theme</Text>
          <Text style={[styles.themeSubtitle, { color: theme.textSecondary }]}>
            Current: {mode === 'light' ? 'Light' : 'Dark'}
          </Text>
          <View style={styles.themeOptions}>
            <TouchableOpacity style={[styles.themeOption, { backgroundColor: theme.inputBg }, mode === 'light' && { borderColor: theme.accent, borderWidth: 2 }]} onPress={() => setTheme('light')}>
              <Ionicons name="sunny" size={28} color={mode === 'light' ? theme.accent : theme.textSecondary} />
              <Text style={[styles.themeOptionText, { color: theme.text }]}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.themeOption, { backgroundColor: '#2a2a2a' }, mode === 'dark' && { borderColor: theme.accent, borderWidth: 2 }]} onPress={() => setTheme('dark')}>
              <Ionicons name="moon" size={28} color={mode === 'dark' ? theme.accent : '#a0a0a5'} />
              <Text style={[styles.themeOptionText, { color: '#f5f5f7' }]}>Dark</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sections */}
        <View style={[styles.settingsSection, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>GENERAL</Text>
          {renderItems(generalItems)}
        </View>

        <View style={[styles.settingsSection, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>PROFESSIONAL CONTACTS</Text>
          <Text style={[styles.sectionDesc, { color: theme.textSecondary }]}>Manage builders, tilers, plumbers, electricians & architects</Text>
          {renderItems(contactItems)}
        </View>

        <View style={[styles.settingsSection, { backgroundColor: theme.card }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>SUPPORT</Text>
          {renderItems(supportItems)}
        </View>

        <Text style={[styles.footer, { color: theme.textSecondary }]}>
          HardwareWize v1.0.0 - Made in SA
        </Text>
        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Add Store Modal */}
      <Modal animationType="slide" transparent visible={addStoreModal} onRequestClose={() => setAddStoreModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: theme.card }]}>
            <View style={[styles.modalHandle, { backgroundColor: theme.divider }]} />
            <Text style={[styles.modalTitle, { color: theme.text }]}>Add Store</Text>
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="Store name" placeholderTextColor={theme.textSecondary} value={newStoreName} onChangeText={setNewStoreName} />
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.accent }]} onPress={handleAddStore}>
              <Text style={styles.modalBtnText}>Add Store</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalClose} onPress={() => setAddStoreModal(false)}>
              <Text style={[styles.modalCloseText, { color: theme.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Contact List Modal */}
      <Modal animationType="slide" transparent visible={contactListModal} onRequestClose={() => setContactListModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: theme.card, maxHeight: '80%' }]}>
            <View style={[styles.modalHandle, { backgroundColor: theme.divider }]} />
            <View style={styles.modalHeaderRow}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>{selectedType?.label || ''} Contacts</Text>
              <TouchableOpacity onPress={() => setContactListModal(false)}>
                <Ionicons name="close" size={24} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView style={{ maxHeight: 300 }}>
              {contacts.length === 0 ? (
                <View style={styles.emptyContacts}>
                  <Ionicons name="people-outline" size={40} color={theme.textSecondary} />
                  <Text style={[styles.emptyContactsText, { color: theme.textSecondary }]}>No {selectedType?.label?.toLowerCase()} contacts yet</Text>
                </View>
              ) : (contacts.map((contact) => (
                <View key={contact.id} style={[styles.contactCard, { backgroundColor: theme.background }]}>
                  <View style={styles.contactInfo}>
                    <Text style={[styles.contactName, { color: theme.text }]}>{contact.name}</Text>
                    <Text style={[styles.contactCompany, { color: theme.textSecondary }]}>{contact.company}</Text>
                    <Text style={[styles.contactPhone, { color: theme.textSecondary }]}>{contact.phone}</Text>
                  </View>
                  <View style={styles.contactActions}>
                    {contact.whatsapp && (
                      <TouchableOpacity style={styles.whatsappBtn} onPress={() => Linking.openURL(getWhatsAppUrl(contact.whatsapp))}>
                        <Ionicons name="logo-whatsapp" size={18} color="#25D366" />
                      </TouchableOpacity>
                    )}
                    {contact.facebook && (
                      <TouchableOpacity style={styles.facebookBtn} onPress={() => Linking.openURL(getFacebookUrl(contact.facebook))}>
                        <Ionicons name="logo-facebook" size={18} color="#1877F2" />
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => removeContact(selectedType, contact.id, contact.name)}>
                      <Ionicons name="trash-outline" size={16} color={theme.error} />
                    </TouchableOpacity>
                  </View>
                </View>
              )))}
            </ScrollView>
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.accent }]} onPress={() => { setContactListModal(false); setTimeout(() => openAddContact(selectedType), 300); }}>
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.modalBtnText}> Add {selectedType?.label || 'Contact'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalClose} onPress={() => setContactListModal(false)}>
              <Text style={[styles.modalCloseText, { color: theme.textSecondary }]}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add Contact Modal */}
      <Modal animationType="slide" transparent visible={contactModal} onRequestClose={() => setContactModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: theme.card }]}>
            <View style={[styles.modalHandle, { backgroundColor: theme.divider }]} />
            <Text style={[styles.modalTitle, { color: theme.text }]}>Add {selectedType?.label}</Text>
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="Full name *" placeholderTextColor={theme.textSecondary} value={newContact.name} onChangeText={(t) => setNewContact({ ...newContact, name: t })} />
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="Phone number *" placeholderTextColor={theme.textSecondary} keyboardType="phone-pad" value={newContact.phone} onChangeText={(t) => setNewContact({ ...newContact, phone: t })} />
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="Company name" placeholderTextColor={theme.textSecondary} value={newContact.company} onChangeText={(t) => setNewContact({ ...newContact, company: t })} />
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="WhatsApp number" placeholderTextColor={theme.textSecondary} keyboardType="phone-pad" value={newContact.whatsapp} onChangeText={(t) => setNewContact({ ...newContact, whatsapp: t })} />
            <TextInput style={[styles.modalInput, { backgroundColor: theme.inputBg, color: theme.text }]} placeholder="Facebook username" placeholderTextColor={theme.textSecondary} value={newContact.facebook} onChangeText={(t) => setNewContact({ ...newContact, facebook: t })} />
            <TouchableOpacity style={[styles.modalBtn, { backgroundColor: theme.accent }]} onPress={saveContact}>
              <Text style={styles.modalBtnText}>Save Contact</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalClose} onPress={() => setContactModal(false)}>
              <Text style={[styles.modalCloseText, { color: theme.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  pageTitle: { fontSize: 22, fontWeight: '900', letterSpacing: -0.5 },
  headerSub: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  themeToggle: { marginHorizontal: 24, marginTop: 20, marginBottom: 20, borderRadius: 24, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  themeTitle: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  themeSubtitle: { fontSize: 12, marginBottom: 16 },
  themeOptions: { flexDirection: 'row', gap: 12 },
  themeOption: { flex: 1, padding: 16, borderRadius: 18, alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  themeOptionText: { fontSize: 13, fontWeight: '800', marginTop: 8 },
  settingsSection: { marginHorizontal: 24, marginBottom: 20, borderRadius: 24, padding: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  sectionTitle: { fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  sectionDesc: { fontSize: 12, paddingHorizontal: 16, paddingBottom: 8 },
  settingsItem: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  settingsItemIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  settingsItemInfo: { flex: 1 },
  settingsItemName: { fontSize: 15, fontWeight: '600', marginBottom: 2 },
  settingsItemDesc: { fontSize: 12 },
  divider: { height: 1, marginHorizontal: 16 },
  footer: { textAlign: 'center', padding: 20, fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalSheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24 },
  modalHandle: { width: 40, height: 5, borderRadius: 3, alignSelf: 'center', marginBottom: 20 },
  modalHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '800', marginBottom: 4 },
  modalInput: { borderRadius: 16, padding: 16, fontSize: 15, marginBottom: 12 },
  modalBtn: { borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 8, flexDirection: 'row', justifyContent: 'center', gap: 4 },
  modalBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  modalClose: { alignItems: 'center', padding: 12, marginTop: 8 },
  modalCloseText: { fontSize: 14, fontWeight: '600' },
  emptyContacts: { alignItems: 'center', padding: 30, gap: 8 },
  emptyContactsText: { fontSize: 14, textAlign: 'center' },
  contactCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, marginBottom: 8, gap: 10 },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  contactCompany: { fontSize: 12, marginBottom: 2 },
  contactPhone: { fontSize: 11 },
  contactActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  whatsappBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#e6f9ed', alignItems: 'center', justifyContent: 'center' },
  facebookBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#e6f0ff', alignItems: 'center', justifyContent: 'center' },
  deleteBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#ffe6eb', alignItems: 'center', justifyContent: 'center' },
});
