import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Linking,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getContacts, getWhatsAppUrl, getFacebookUrl, PROFESSIONAL_TYPES } from '../data/contacts';

export default function HireScreen() {
  const [selectedType, setSelectedType] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleHire = (option) => {
    const typeContacts = getContacts(option.id);
    setSelectedType(option);
    setContacts(typeContacts);

    if (typeContacts.length === 0) {
      Alert.alert(
        'No Contacts',
        `No ${option.label.toLowerCase()} contacts available yet. Go to Settings to add contacts.`,
        [{ text: 'OK' }]
      );
      return;
    }

    if (typeContacts.length === 1) {
      // Single contact - show quick actions
      const contact = typeContacts[0];
      Alert.alert(
        contact.name,
        contact.company,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'WhatsApp', 
            onPress: () => Linking.openURL(getWhatsAppUrl(contact.whatsapp || contact.phone))
          },
          { 
            text: 'Call', 
            onPress: () => Linking.openURL(`tel:${contact.phone}`)
          },
          ...(contact.facebook ? [{
            text: 'Facebook',
            onPress: () => Linking.openURL(getFacebookUrl(contact.facebook))
          }] : []),
        ]
      );
    } else {
      // Multiple contacts - show modal list
      setModalVisible(true);
    }
  };

  const handleContactAction = (contact, action) => {
    setModalVisible(false);
    ActionSheet.alert(
      contact.name,
      contact.company,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'WhatsApp', onPress: () => Linking.openURL(getWhatsAppUrl(contact.whatsapp || contact.phone)) },
        { text: 'Call', onPress: () => Linking.openURL(`tel:${contact.phone}`) },
        ...(contact.facebook ? [{ text: 'Facebook', onPress: () => Linking.openURL(getFacebookUrl(contact.facebook)) }] : []),
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.pageTitle}>
              Hardware<Text style={styles.titleAccent}>Wize</Text>
            </Text>
            <Text style={styles.headerSub}>Find trusted professionals</Text>
          </View>
        </View>

        {/* Professionals Grid */}
        <View style={styles.grid}>
          {PROFESSIONAL_TYPES.map((option) => {
            const contactCount = getContacts(option.id).length;
            return (
              <TouchableOpacity
                key={option.id}
                style={styles.card}
                activeOpacity={0.8}
                onPress={() => handleHire(option)}
              >
                <View style={[styles.cardIcon, { backgroundColor: option.color + '20' }]}>
                  <Ionicons name={option.icon} size={28} color={option.color} />
                </View>
                <Text style={styles.cardTitle}>Hire {option.label}</Text>
                <Text style={styles.cardDesc}>
                  {contactCount > 0 
                    ? `${contactCount} professional(s) available` 
                    : 'No contacts yet'}
                </Text>
                {contactCount > 0 && (
                  <View style={styles.rateBadge}>
                    <Ionicons name="logo-whatsapp" size={12} color="#25D366" />
                    <Text style={styles.rateText}> Contact</Text>
                  </View>
                )}
                {contactCount === 0 && (
                  <View style={[styles.rateBadge, { backgroundColor: '#f2f3f7' }]}>
                    <Ionicons name="add" size={12} color="#8e8e93" />
                    <Text style={[styles.rateText, { color: '#8e8e93' }]}> Add</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoHeader}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#ff6b35" />
            <Text style={styles.infoTitle}>Why choose our professionals?</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={18} color="#34c759" />
            <Text style={styles.infoText}>Vetted & verified experts</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={18} color="#34c759" />
            <Text style={styles.infoText}>Contact via WhatsApp directly</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={18} color="#34c759" />
            <Text style={styles.infoText}>Manage contacts in Settings</Text>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Contact List Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>
              Available {selectedType?.label || ''}s
            </Text>
            <Text style={styles.modalSubtitle}>
              Tap a contact to message on WhatsApp or call
            </Text>

            <ScrollView style={{ maxHeight: 300, marginBottom: 16 }}>
              {contacts.map((contact) => (
                <TouchableOpacity
                  key={contact.id}
                  style={styles.contactCard}
                  onPress={() => {
                    setModalVisible(false);
                    Alert.alert(
                      contact.name,
                      contact.company,
                      [
                        { text: 'Cancel', style: 'cancel' },
                        { 
                          text: '💬 WhatsApp', 
                          onPress: () => Linking.openURL(getWhatsAppUrl(contact.whatsapp || contact.phone))
                        },
                        { 
                          text: '📞 Call', 
                          onPress: () => Linking.openURL(`tel:${contact.phone}`)
                        },
                        ...(contact.facebook ? [{
                          text: '📘 Facebook',
                          onPress: () => Linking.openURL(getFacebookUrl(contact.facebook))
                        }] : []),
                      ]
                    );
                  }}
                >
                  <View style={styles.contactAvatar}>
                    <Ionicons name="person" size={22} color="#fff" />
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    <Text style={styles.contactCompany}>{contact.company}</Text>
                    <Text style={styles.contactPhone}>{contact.phone}</Text>
                  </View>
                  <View style={styles.contactActions}>
                    {contact.whatsapp && (
                      <View style={styles.whatsappBadge}>
                        <Ionicons name="logo-whatsapp" size={16} color="#25D366" />
                      </View>
                    )}
                    <Ionicons name="chevron-forward" size={18} color="#ccc" />
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity style={styles.modalBtn} onPress={() => setModalVisible(false)}>
              <Text style={styles.modalBtnText}>Close</Text>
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
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    marginTop: 20,
    gap: 14,
  },
  card: {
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
  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 6,
    textAlign: 'center',
  },
  cardDesc: {
    fontSize: 11,
    color: '#8e8e93',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 10,
  },
  rateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff0e6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  rateText: {
    fontSize: 11,
    color: '#ff6b35',
    fontWeight: '700',
  },
  infoSection: {
    marginHorizontal: 24,
    marginTop: 24,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  // Modal styles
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
    maxHeight: '70%',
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
    marginBottom: 16,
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
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8fa',
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  contactAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ff6b35',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 2,
  },
  contactCompany: {
    fontSize: 12,
    color: '#555',
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 11,
    color: '#8e8e93',
  },
  contactActions: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  whatsappBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#e6f9ed',
    alignItems: 'center',
    justifyContent: 'center',
  },
});