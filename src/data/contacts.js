/**
 * Contacts data store for hire professionals
 * Each professional type can have multiple contacts with name, phone, and platform links
 */

const DEFAULT_CONTACTS = {
  builder: [
    { id: 'b1', name: 'Sipho Khumalo', phone: '+27721234567', company: 'Khumalo Construction', whatsapp: '+27721234567', facebook: 'sipho.khumalo' },
    { id: 'b2', name: 'Thabo Mokoena', phone: '+27722345678', company: 'Mokoena Builders', whatsapp: '+27722345678', facebook: null },
  ],
  tiler: [
    { id: 't1', name: 'Maria Ndlovu', phone: '+27723456789', company: 'Ndlovu Tiling', whatsapp: '+27723456789', facebook: null },
  ],
  plumber: [
    { id: 'p1', name: 'Bongani Dlamini', phone: '+27724567890', company: 'Dlamini Plumbing', whatsapp: '+27724567890', facebook: 'bongani.dlamini' },
  ],
  electrician: [
    { id: 'e1', name: 'Lindiwe Zulu', phone: '+27725678901', company: 'Zulu Electrical', whatsapp: '+27725678901', facebook: null },
    { id: 'e2', name: 'Nomsa Buthelezi', phone: '+27726789012', company: 'Buthelezi Electric', whatsapp: '+27726789012', facebook: 'nomsa.buthelezi' },
  ],
  architect: [
    { id: 'a1', name: 'David van der Merwe', phone: '+27727890123', company: 'Van der Merwe Designs', whatsapp: '+27727890123', facebook: 'david.vandermerwe' },
  ],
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

export function getWhatsAppUrl(phone) {
  const cleaned = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleaned}`;
}

export function getFacebookUrl(username) {
  return `https://facebook.com/${username}`;
}

export const PROFESSIONAL_TYPES = [
  { id: 'builder', label: 'Builder', icon: 'construct-outline', color: '#007aff' },
  { id: 'tiler', label: 'Tiler', icon: 'grid-outline', color: '#ff6b35' },
  { id: 'plumber', label: 'Plumber', icon: 'water-outline', color: '#34c759' },
  { id: 'electrician', label: 'Electrician', icon: 'flash-outline', color: '#ff9500' },
  { id: 'architect', label: 'Architect', icon: 'business-outline', color: '#af52de' },
];