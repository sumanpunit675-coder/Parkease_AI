const generateSlots = (prefix, count, occupiedIdx = [], reservedIdx = []) => {
  return Array.from({ length: count }, (_, i) => {
    const id = `${prefix}${String(i + 1).padStart(2, '0')}`;
    let status = 'available';
    if (occupiedIdx.includes(i)) status = 'occupied';
    else if (reservedIdx.includes(i)) status = 'reserved';
    return { id, status, zone: prefix };
  });
};

export const INITIAL_FACILITIES = [
  {
    id: 'fac-1',
    name: 'Metro Central Smart Hub',
    area: 'Sector 62, Noida',
    address: 'Plot B-14, Electronic City Road, Sector 62, Noida',
    distanceKm: 0.8,
    pricePerHour: 40,
    rating: 4.7,
    hours: '06:00 AM - 11:30 PM',
    vehicleTypes: ['Car', 'SUV', 'Bike'],
    amenities: ['EV Charging', 'CCTV', 'Covered', '24x7 Guard'],
    mapPos: { top: '34%', left: '28%' },
    slots: generateSlots('A', 16, [1, 3, 6, 9, 12], [2, 11]),
  },
  {
    id: 'fac-2',
    name: 'TechPark Basement Plaza',
    area: 'Sector 18, Noida',
    address: 'Tower 2 Underground Deck, Sector 18, Noida',
    distanceKm: 2.1,
    pricePerHour: 50,
    rating: 4.5,
    hours: 'Open 24 Hours',
    vehicleTypes: ['Car', 'SUV'],
    amenities: ['Valet', 'CCTV', 'Covered', 'Washroom'],
    mapPos: { top: '58%', left: '52%' },
    slots: generateSlots('B', 16, [0, 4, 5, 7, 8, 10, 14], [3, 13]),
  },
  {
    id: 'fac-3',
    name: 'City Mall Express Deck',
    area: 'Indirapuram, Ghaziabad',
    address: 'Gate 3 Multi-Level Lot, Habitat Centre Road',
    distanceKm: 3.4,
    pricePerHour: 30,
    rating: 4.3,
    hours: '08:00 AM - 11:00 PM',
    vehicleTypes: ['Car', 'Bike', 'EV'],
    amenities: ['EV Charging', 'Lift Access', 'CCTV'],
    mapPos: { top: '28%', left: '72%' },
    slots: generateSlots('C', 16, [2, 6, 9], [5]),
  },
  {
    id: 'fac-4',
    name: 'Riverfront Two-Wheeler & Car Lot',
    area: 'Sector 125, Noida',
    address: 'Amity Link Road, Sector 125, Noida',
    distanceKm: 4.6,
    pricePerHour: 25,
    rating: 4.1,
    hours: '07:00 AM - 10:00 PM',
    vehicleTypes: ['Car', 'Bike'],
    amenities: ['Open Air', 'CCTV', 'Digital Pass'],
    mapPos: { top: '72%', left: '76%' },
    slots: generateSlots('D', 12, [1, 4, 8], [2]),
  },
];

export const INITIAL_VEHICLES = [
  { id: 'veh-1', nickname: 'Daily Sedan', regNumber: 'UP16AB4521', type: 'Car' },
  { id: 'veh-2', nickname: 'Commuter Bike', regNumber: 'DL05CD8890', type: 'Bike' },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'PK-2026-1042',
    facilityId: 'fac-1',
    facilityName: 'Metro Central Smart Hub',
    address: 'Plot B-14, Electronic City Road, Sector 62, Noida',
    slotId: 'A05',
    vehicleReg: 'UP16AB4521',
    vehicleType: 'Car',
    date: '2026-12-27',
    startTime: '10:00',
    durationHours: 3,
    amount: 120,
    status: 'upcoming',
  },
  {
    id: 'PK-2026-1039',
    facilityId: 'fac-2',
    facilityName: 'TechPark Basement Plaza',
    address: 'Tower 2 Underground Deck, Sector 18, Noida',
    slotId: 'B02',
    vehicleReg: 'UP16AB4521',
    vehicleType: 'Car',
    date: '2026-12-26',
    startTime: '14:00',
    durationHours: 2,
    amount: 100,
    status: 'active',
  },
  {
    id: 'PK-2026-1015',
    facilityId: 'fac-3',
    facilityName: 'City Mall Express Deck',
    address: 'Gate 3 Multi-Level Lot, Habitat Centre Road',
    slotId: 'C08',
    vehicleReg: 'DL05CD8890',
    vehicleType: 'Bike',
    date: '2026-12-20',
    startTime: '17:30',
    durationHours: 2,
    amount: 60,
    status: 'completed',
  },
];

export const INITIAL_DETECTIONS = [
  { id: 'det-1', camera: 'CAM-01 Entry Gate', plate: 'UP16AB4521', vehicleType: 'Car', confidence: '98.2%', slot: 'A05', time: '2 mins ago', event: 'Entry Detected' },
  { id: 'det-2', camera: 'CAM-03 Deck B', plate: 'DL09XY1120', vehicleType: 'SUV', confidence: '96.5%', slot: 'B04', time: '7 mins ago', event: 'Occupied' },
  { id: 'det-3', camera: 'CAM-02 Exit Gate', plate: 'HR26MN4402', vehicleType: 'Car', confidence: '97.8%', slot: 'A09', time: '12 mins ago', event: 'Slot Freed' },
  { id: 'det-4', camera: 'CAM-04 Bike Zone', plate: 'UP14KP7731', vehicleType: 'Bike', confidence: '94.9%', slot: 'C03', time: '19 mins ago', event: 'Occupied' },
];
