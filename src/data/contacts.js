/**
 * Contacts data store for hire professionals
 * Each professional type can have multiple contacts with name, phone, and platform links
 */

const DEFAULT_CONTACTS = {
  builder: [{ id: 'b1', name: 'Matland Projects', phone: '+27604163705', company: 'Matland Hardware', whatsapp: '+27604163705', facebook: 'https://www.facebook.com' }],
  tiler: [{ id: 't1', name: 'Matland Projects', phone: '+27604163705', company: 'Matland Hardware', whatsapp: '+27604163705', facebook: 'https://www.facebook.com' }],
  plumber: [{ id: 'p1', name: 'Matland Projects', phone: '+27604163705', company: 'Matland Hardware', whatsapp: '+27604163705', facebook: 'https://www.facebook.com' }],
  electrician: [{ id: 'e1', name: 'Matland Projects', phone: '+27604163705', company: 'Matland Hardware', whatsapp: '+27604163705', facebook: 'https://www.facebook.com' }],
  architect: [{ id: 'a1', name: 'Matland Projects', phone: '+27604163705', company: 'Matland Hardware', whatsapp: '+27604163705', facebook: 'https://www.facebook.com' }],
};

let contactsData = JSON.parse(JSON.stringify(DEFAULT_CONTACTS));

// Load saved contacts from storage if available
try {
  // In a real app, use AsyncStorage. For now, use defaults.
} catch (e) {
  // ignore
}

export function getContacts(type) {
  return contactsData[type] || [];
}

export function getAllContacts() {
  return contactsData;
}

export function addContact(type, contact) {
  if (!contactsData[type]) {
    contactsData[type] = [];
  }
  const newContact = {
    ...contact,
    id: `${type[0]}${Date.now()}`,
  };
  contactsData[type].push(newContact);
  return newContact;
}

export function updateContact(type, contactId, updatedData) {
  const contacts = contactsData[type];
  if (!contacts) return null;
  const index = contacts.findIndex((c) => c.id === contactId);
  if (index === -1) return null;
  contactsData[type][index] = { ...contacts[index], ...updatedData };
  return contactsData[type][index];
}

export function deleteContact(type, contactId) {
  const contacts = contactsData[type];
  if (!contacts) return false;
  const index = contacts.findIndex((c) => c.id === contactId);
  if (index === -1) return false;
  contactsData[type].splice(index, 1);
  return true;
}

export function getWhatsAppUrl(phone, message = '') {
  const cleaned = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleaned}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function getFacebookUrl(username) {
  if (username.startsWith('http')) return username;
  return `https://facebook.com/${username}`;
}

export const PROFESSIONAL_TYPES = [
  { id: 'builder', label: 'Builder', icon: 'construct-outline', color: '#007aff' },
  { id: 'tiler', label: 'Tiler', icon: 'grid-outline', color: '#ff6b35' },
  { id: 'plumber', label: 'Plumber', icon: 'water-outline', color: '#34c759' },
  { id: 'electrician', label: 'Electrician', icon: 'flash-outline', color: '#ff9500' },
  { id: 'architect', label: 'Architect', icon: 'business-outline', color: '#af52de' },
];
