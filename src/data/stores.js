export const STORES = [
  {
    id: '1',
    name: 'Builders',
    fullName: 'Builders Warehouse',
    description: 'Warehouse & DIY\nHardware superstore',
    color: '#FFD700',
    textColor: '#1a1a2e',
    logo: require('../assets/builders.png'),
  },
  {
    id: '2',
    name: 'Build It',
    fullName: 'Build It',
    description: 'Local hardware\nBuilding materials',
    color: '#FF0000',
    textColor: '#ffffff',
    logo: require('../assets/buildit.jpeg'),
  },
  {
    id: '3',
    name: 'Cashbuild',
    fullName: 'Cashbuild',
    description: 'Affordable building\nSupplies & tools',
    color: '#0055A4',
    textColor: '#ffffff',
    logo: require('../assets/cashbuild.jpeg'),
  },
  {
    id: '4',
    name: 'Leroy Merlin',
    fullName: 'Leroy Merlin',
    description: 'Home improvement\nGarden & décor',
    color: '#000000',
    textColor: '#ffffff',
    logo: require('../assets/leroymerlin.png'),
  },
  {
    id: '5',
    name: 'Makro',
    fullName: 'Makro',
    description: 'Wholesale retailer\nElectronics & tools',
    color: '#E31837',
    textColor: '#ffffff',
    logo: null,
  },
  {
    id: '6',
    name: 'Game',
    fullName: 'Game',
    description: 'Electronics & home\nAppliances & tools',
    color: '#ED1C24',
    textColor: '#ffffff',
    logo: null,
  },
  {
    id: '7',
    name: 'Checkers',
    fullName: 'Checkers',
    description: 'Hyper & supermarket\nHousehold essentials',
    color: '#E31837',
    textColor: '#ffffff',
    logo: null,
  },
  {
    id: '8',
    name: 'Matland',
    fullName: 'Matland Hardware',
    description: 'Premium hardware\nTools & building supplies',
    color: '#2E7D32',
    textColor: '#ffffff',
    logo: null,
  },
];

export const SEARCH_RESULTS = [
  {
    id: '1',
    name: 'PPC Cement 50kg',
    emoji: '🧱',
    storesCompared: 6,
    bestPrice: 89.99,
    worstPrice: 119.99,
    savings: 30,
    bestStore: 'Cashbuild',
  },
  {
    id: '2',
    name: 'Dulux Weatherguard 20L',
    emoji: '🎨',
    storesCompared: 5,
    bestPrice: 1199,
    worstPrice: 1499,
    savings: 300,
    bestStore: 'Builders',
  },
  {
    id: '3',
    name: 'Assorted Screws Box (500pc)',
    emoji: '🔩',
    storesCompared: 4,
    bestPrice: 149.99,
    worstPrice: 199.99,
    savings: 50,
    bestStore: 'Build It',
  },
  {
    id: '4',
    name: 'Bosch Circular Saw 1400W',
    emoji: '🪚',
    storesCompared: 7,
    bestPrice: 2299,
    worstPrice: 2899,
    savings: 600,
    bestStore: 'Makro',
  },
];

export const SHOPPING_LIST = [
  {
    storeId: '1',
    storeName: 'Builders Warehouse',
    storeColor: '#FFD700',
    total: 2438,
    items: [
      { id: '1', name: 'PPC Cement 50kg', qty: 5, unitPrice: 89.99, total: 449.95, checked: true },
      { id: '2', name: 'Dulux Weatherguard 20L', qty: 1, unitPrice: 1199, total: 1199, checked: false },
      { id: '3', name: 'Screws Assorted Box', qty: 2, unitPrice: 149.99, total: 299.98, checked: false },
    ],
  },
  {
    storeId: '3',
    storeName: 'Cashbuild',
    storeColor: '#0055A4',
    total: 1789,
    items: [
      { id: '4', name: 'Bosch Circular Saw', qty: 1, unitPrice: 2299, total: 2299, checked: false },
      { id: '5', name: 'Extension Cord 5m', qty: 3, unitPrice: 99.99, total: 299.97, checked: true },
    ],
  },
  {
    storeId: '4',
    storeName: 'Leroy Merlin',
    storeColor: '#000000',
    total: 850,
    items: [
      { id: '6', name: 'Pine Planks 2.4m', qty: 10, unitPrice: 85, total: 850, checked: false },
    ],
  },
  {
    storeId: '8',
    storeName: 'Matland Hardware',
    storeColor: '#2E7D32',
    total: 4200,
    items: [
      { id: '7', name: 'PPC Surebuild Cement 50kg', qty: 10, unitPrice: 95, total: 950, checked: false },
      { id: '8', name: 'Cement Bricks (4000 pack)', qty: 1, unitPrice: 1850, total: 1850, checked: false },
      { id: '9', name: 'Roof Sheeting IBR 2.4m', qty: 5, unitPrice: 165, total: 825, checked: true },
      { id: '10', name: 'M20 Rebar 12mm x 6m', qty: 5, unitPrice: 115, total: 575, checked: false },
    ],
  },
];

export const AI_SUGGESTIONS = [
  { id: '1', name: 'Cement (50kg x 5 bags)', price: 450 },
  { id: '2', name: 'Pine Planks (10 pieces)', price: 850 },
  { id: '3', name: 'Screws & Nails Set', price: 180 },
  { id: '4', name: 'Paint (20L exterior)', price: 1200 },
  { id: '5', name: 'Extension Cords (3x 5m)', price: 320 },
  { id: '6', name: 'Tool Set (Basic)', price: 1450 },
];

// Matland Hardware - Real South African products & prices
export const MATLAND_PRODUCTS = [
  // Building Materials
  { id: 'm1', name: 'PPC Surebuild Cement 50kg', category: 'Building', price: 95.00, inStock: true, popular: true },
  { id: 'm2', name: 'Cement Bricks (4000 pack)', category: 'Building', price: 1850.00, inStock: true, popular: true },
  { id: 'm3', name: 'M20 Rebar 12mm x 6m', category: 'Building', price: 115.00, inStock: true },
  { id: 'm4', name: 'Roof Sheeting IBR 2.4m', category: 'Building', price: 165.00, inStock: true, popular: true },
  { id: 'm5', name: 'BZ 150 Building Sand per m³', category: 'Building', price: 450.00, inStock: true },
  { id: 'm6', name: 'Plaster Sand per m³', category: 'Building', price: 380.00, inStock: true },
  { id: 'm7', name: '19mm Crush Stone per m³', category: 'Building', price: 420.00, inStock: true },
  { id: 'm8', name: 'M6 Wire Mesh 2.4m x 3.6m', category: 'Building', price: 285.00, inStock: true },

  // Paint & Finishing
  { id: 'm9', name: 'Dulux Weatherguard 20L White', category: 'Paint', price: 1299.00, inStock: true, popular: true },
  { id: 'm10', name: 'Plascon Wall & All 20L', category: 'Paint', price: 899.00, inStock: true, popular: true },
  { id: 'm11', name: 'PVA Primer 5L', category: 'Paint', price: 189.00, inStock: true },
  { id: 'm12', name: 'Turpentine 500ml', category: 'Paint', price: 45.00, inStock: true },
  { id: 'm13', name: 'Paint Brush Set 5pc', category: 'Paint', price: 129.00, inStock: true },
  { id: 'm14', name: 'Paint Roller 9inch with Tray', category: 'Paint', price: 89.00, inStock: true },

  // Power Tools
  { id: 'm15', name: 'Bosch GSB 13RE Hammer Drill', category: 'Power Tools', price: 1599.00, inStock: true, popular: true },
  { id: 'm16', name: 'Bosch GWS 7-115 Angle Grinder', category: 'Power Tools', price: 899.00, inStock: true, popular: true },
  { id: 'm17', name: 'Makita 18V Cordless Drill', category: 'Power Tools', price: 2499.00, inStock: true },
  { id: 'm18', name: 'Circular Saw 1600W', category: 'Power Tools', price: 1899.00, inStock: true },
  { id: 'm19', name: 'Jigsaw 650W Variable Speed', category: 'Power Tools', price: 799.00, inStock: false },
  { id: 'm20', name: 'Sander Orbital 300W', category: 'Power Tools', price: 649.00, inStock: true },

  // Plumbing
  { id: 'm21', name: 'PVC Pipe 110mm x 3m Class 6', category: 'Plumbing', price: 169.00, inStock: true, popular: true },
  { id: 'm22', name: 'PVC Pipe 50mm x 3m', category: 'Plumbing', price: 89.00, inStock: true },
  { id: 'm23', name: 'Geyserwise 150L Heat Pump', category: 'Plumbing', price: 8999.00, inStock: false },
  { id: 'm24', name: 'Copper Pipe 15mm x 5m', category: 'Plumbing', price: 245.00, inStock: true },
  { id: 'm25', name: 'Ball Valve 15mm Brass', category: 'Plumbing', price: 79.00, inStock: true },
  { id: 'm26', name: 'Tap Mixer Kitchen Chrome', category: 'Plumbing', price: 599.00, inStock: true },

  // Tools & Hardware
  { id: 'm27', name: 'Stanley FatMax Hammer 16oz', category: 'Tools', price: 249.00, inStock: true, popular: true },
  { id: 'm28', name: 'Stanley Tape Measure 5m', category: 'Tools', price: 89.00, inStock: true },
  { id: 'm29', name: 'Spirit Level 1.2m Aluminium', category: 'Tools', price: 179.00, inStock: true },
  { id: 'm30', name: 'Shovel Round Point', category: 'Tools', price: 149.00, inStock: true, popular: true },
  { id: 'm31', name: 'Wheelbarrow 85L Heavy Duty', category: 'Tools', price: 699.00, inStock: true, popular: true },
  { id: 'm32', name: 'Pick Handle 80cm', category: 'Tools', price: 59.00, inStock: true },

  // Electrical
  { id: 'm33', name: 'Surge Protector 6-Way', category: 'Electrical', price: 249.00, inStock: true },
  { id: 'm34', name: 'Extension Cord 10m Heavy Duty', category: 'Electrical', price: 199.00, inStock: true, popular: true },
  { id: 'm35', name: 'LED Floodlight 50W', category: 'Electrical', price: 179.00, inStock: true },
  { id: 'm36', name: 'Load Shedding Light 200W', category: 'Electrical', price: 399.00, inStock: true, popular: true },

  // Safety & Protection
  { id: 'm37', name: 'Hard Hat Standard', category: 'Safety', price: 89.00, inStock: true },
  { id: 'm38', name: 'Safety Goggles Clear', category: 'Safety', price: 49.00, inStock: true },
  { id: 'm39', name: 'Work Gloves Leather Pair', category: 'Safety', price: 69.00, inStock: true },
  { id: 'm40', name: 'Dust Mask N95 Box 20', category: 'Safety', price: 129.00, inStock: true, popular: true },

  // Ladders & Access
  { id: 'm41', name: 'Extension Ladder 3m Aluminium', category: 'Ladders', price: 1899.00, inStock: true },
  { id: 'm42', name: 'Step Ladder 1.5m Folding', category: 'Ladders', price: 499.00, inStock: true, popular: true },

  // Gardening
  { id: 'm43', name: 'Hosepipe 20m Premium', category: 'Garden', price: 299.00, inStock: true },
  { id: 'm44', name: 'Spade Garden Stainless', category: 'Garden', price: 179.00, inStock: true },
  { id: 'm45', name: 'Push Lawnmower 40cm', category: 'Garden', price: 1499.00, inStock: false },
];

// Matland specials/deals (home page featured)
export const MATLAND_DEALS = [
  { id: 'd1', name: 'PPC Surebuild Cement 50kg', price: 95.00, originalPrice: 110.00, emoji: '🧱', unit: 'per bag' },
  { id: 'd2', name: 'Bosch GSB 13RE Hammer Drill', price: 1599.00, originalPrice: 1899.00, emoji: '🛠️', unit: 'each' },
  { id: 'd3', name: 'Dulux Weatherguard 20L', price: 1299.00, originalPrice: 1499.00, emoji: '🎨', unit: 'each' },
  { id: 'd4', name: 'Wheelbarrow 85L Heavy Duty', price: 699.00, originalPrice: 899.00, emoji: '🛞', unit: 'each' },
  { id: 'd5', name: 'Load Shedding Light 200W', price: 399.00, originalPrice: 549.00, emoji: '💡', unit: 'each' },
  { id: 'd6', name: 'Cement Bricks (4000 pack)', price: 1850.00, originalPrice: 2200.00, emoji: '🧱', unit: 'per pallet' },
];