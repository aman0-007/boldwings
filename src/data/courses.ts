export type Course = {
  title: string;
  summary: string;
  imageId: string;
  duration: string;
  eligibility: string;
  topics: string[];
  careers: string[];
};

export const courses: Course[] = [
  {
    title: 'Aviation Management',
    summary: 'Understand how airlines and airports run, from daily operations to customer experience and planning.',
    imageId: '1464037866556-6812c9d1c72e',
    duration: '12 months',
    eligibility: '10+2 / Graduate',
    topics: [
      'Airline and airport operations',
      'Air cargo and logistics basics',
      'Aviation safety and regulations',
      'Reservations and ticketing concepts',
      'Team leadership and communication',
    ],
    careers: ['Airport operations executive', 'Airline administration', 'Cargo coordinator'],
  },
  {
    title: 'Cabin Crew Training',
    summary: 'Prepare for life on board with safety, service, grooming and first aid practice.',
    imageId: '1540339832862-474599807836',
    duration: '6 months',
    eligibility: '10+2 pass',
    topics: [
      'In-flight safety and emergency procedures',
      'Passenger care and meal service',
      'First aid fundamentals',
      'Grooming and uniform standards',
      'Airline interview and group discussion practice',
    ],
    careers: ['Domestic cabin crew', 'International cabin crew', 'Corporate flight attendant'],
  },
  {
    title: 'Hospitality Management',
    summary: 'Learn how great hotels look after their guests, from the front desk to food and beverage service.',
    imageId: '1566073771259-6a8506099945',
    duration: '10 months',
    eligibility: '10+2 / Graduate',
    topics: [
      'Front office and reservations',
      'Food and beverage service',
      'Housekeeping standards',
      'Guest relations and complaint handling',
      'Event and banquet basics',
    ],
    careers: ['Front office executive', 'Guest relations officer', 'Events coordinator'],
  },
  {
    title: 'Ground Staff Training',
    summary: 'Get ready for the terminal: check-in counters, boarding gates and helping passengers on the move.',
    imageId: '1530521954074-e64f6810b32d',
    duration: '6 months',
    eligibility: '10+2 pass',
    topics: [
      'Check-in and boarding procedures',
      'Baggage rules and tracing',
      'Travel document checks',
      'Special assistance passengers',
      'Announcements and customer service',
    ],
    careers: ['Check-in agent', 'Boarding gate staff', 'Passenger service executive'],
  },
  {
    title: 'Airport Security & Ramp Operations',
    summary: 'Discover what keeps an aircraft turnaround safe and on time, on both sides of the terminal doors.',
    imageId: '1542296332-2e4473faf563',
    duration: '6 months',
    eligibility: '10+2 pass',
    topics: [
      'Apron and ramp safety',
      'Baggage and cargo handling',
      'Aircraft turnaround steps',
      'Security awareness and screening basics',
      'Ground support equipment',
    ],
    careers: ['Ramp agent', 'Baggage operations staff', 'Airside coordinator'],
  },
  {
    title: 'Aviation English & Personality Grooming',
    summary: 'Speak clearly, present yourself well and walk into every interview with confidence.',
    imageId: '1577962917302-cd874c4e31d2',
    duration: '3 months',
    eligibility: 'All enrolled students',
    topics: [
      'Spoken English for aviation',
      'Clear pronunciation and voice control',
      'Body language and etiquette',
      'CV writing',
      'Mock interviews with feedback',
    ],
    careers: ['A strong add-on to any BoldWings course'],
  },
];
