export type CourseModule = { title: string; points: string[] };

export type Course = {
  /** Used in the page address: /courses/<slug> */
  slug: string;
  title: string;
  summary: string;
  imageId: string;
  duration: string;
  eligibility: string;
  fee: string;
  nextBatch: string;
  overview: string;
  modules: CourseModule[];
  careers: string[];
};

// PLACEHOLDER DATA: replace with the real fee and start date (these can also be set per course below).
const FEE = '₹XX,XXX';
const NEXT_BATCH = 'To be announced';

// The course pages, home page, enquiry form and PDF brochures are all built from this list.
export const courses: Course[] = [
  {
    slug: 'aviation-management',
    title: 'Aviation Management',
    summary: 'Understand how airlines and airports run, from daily operations to customer experience and planning.',
    imageId: '1464037866556-6812c9d1c72e',
    duration: '12 months',
    eligibility: '10+2 / Graduate',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'This is our broadest aviation course. It suits you if you enjoy organising, solving problems and seeing how all the parts of an airport fit together.',
    modules: [
      { title: 'Introduction to aviation', points: ['How airlines and airports work', 'Aviation terms and codes', 'Roles across the industry'] },
      { title: 'Airport operations', points: ['Terminal and passenger flow', 'Airside and landside areas', 'Working with ground handlers'] },
      { title: 'Airline business basics', points: ['Reservations and ticketing concepts', 'Air cargo and logistics', 'Costs, schedules and routes'] },
      { title: 'Safety and regulations', points: ['Safety culture', 'Security awareness', 'The role of aviation regulators'] },
      { title: 'Leadership and career skills', points: ['Team leadership', 'Business communication', 'Project work and presentations'] },
    ],
    careers: ['Airport operations executive', 'Airline administration', 'Cargo coordinator'],
  },
  {
    slug: 'cabin-crew-training',
    title: 'Cabin Crew Training',
    summary: 'Prepare for life on board with safety, service, grooming and first aid practice.',
    imageId: '1540339832862-474599807836',
    duration: '6 months',
    eligibility: '10+2 pass',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'Cabin crew keep passengers safe first and comfortable second. This course builds both sides of the job, along with the confidence to do well at airline interviews.',
    modules: [
      { title: 'The cabin crew role', points: ['A day in the life of cabin crew', 'Aircraft types and cabin layout', 'Teamwork on board'] },
      { title: 'Safety and emergencies', points: ['Safety demonstrations', 'Evacuation procedures', 'Handling fire and turbulence'] },
      { title: 'Passenger care', points: ['Meal and beverage service', 'Special assistance passengers', 'Handling difficult situations'] },
      { title: 'First aid', points: ['Basic life support awareness', 'Common in-flight medical issues', 'Using a first aid kit'] },
      { title: 'Grooming and interviews', points: ['Uniform, hair and make-up standards', 'Group discussions', 'Mock airline interviews'] },
    ],
    careers: ['Domestic cabin crew', 'International cabin crew', 'Corporate flight attendant'],
  },
  {
    slug: 'hospitality-management',
    title: 'Hospitality Management',
    summary: 'Learn how great hotels look after their guests, from the front desk to food and beverage service.',
    imageId: '1566073771259-6a8506099945',
    duration: '10 months',
    eligibility: '10+2 / Graduate',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'If you love meeting people and making them feel welcome, hospitality can take you almost anywhere. You will learn how each hotel department works and how they work together.',
    modules: [
      { title: 'Introduction to hospitality', points: ['Hotel types and departments', 'Service standards', 'The guest journey'] },
      { title: 'Front office', points: ['Reservations and check-in', 'Billing and check-out', 'Concierge service'] },
      { title: 'Food and beverage', points: ['Table settings and service styles', 'Menu knowledge', 'Food hygiene'] },
      { title: 'Housekeeping', points: ['Room preparation', 'Inspection standards', 'Laundry and linen'] },
      { title: 'Events and guest relations', points: ['Banquet and event basics', 'Handling complaints', 'Interview preparation'] },
    ],
    careers: ['Front office executive', 'Guest relations officer', 'Events coordinator'],
  },
  {
    slug: 'ground-staff-training',
    title: 'Ground Staff Training',
    summary: 'Get ready for the terminal: check-in counters, boarding gates and helping passengers on the move.',
    imageId: '1530521954074-e64f6810b32d',
    duration: '6 months',
    eligibility: '10+2 pass',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'Ground staff are the first people passengers meet at the airport. Learn to handle check-in, boarding and questions calmly, even on the busiest days.',
    modules: [
      { title: 'Airport essentials', points: ['Terminal layout', 'Airline and airport codes', 'Passenger types'] },
      { title: 'Check-in', points: ['Travel document checks', 'Seat allocation', 'Baggage rules'] },
      { title: 'Boarding and arrivals', points: ['Boarding procedures', 'Gate announcements', 'Delayed and missed flights'] },
      { title: 'Passenger support', points: ['Special assistance', 'Lost baggage tracing', 'Handling complaints'] },
      { title: 'Career skills', points: ['Spoken English', 'Grooming standards', 'Mock interviews'] },
    ],
    careers: ['Check-in agent', 'Boarding gate staff', 'Passenger service executive'],
  },
  {
    slug: 'airport-security-ramp-operations',
    title: 'Airport Security & Ramp Operations',
    summary: 'Discover what keeps an aircraft turnaround safe and on time, on both sides of the terminal doors.',
    imageId: '1542296332-2e4473faf563',
    duration: '6 months',
    eligibility: '10+2 pass',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'Between landing and take-off, a skilled team has only minutes to get an aircraft ready. This course shows you how that work is done safely.',
    modules: [
      { title: 'Working airside', points: ['Apron layout and markings', 'Protective equipment', 'Hazard awareness'] },
      { title: 'Aircraft turnaround', points: ['Steps from arrival to departure', 'Marshalling signals', 'Working to time'] },
      { title: 'Baggage and cargo', points: ['Sorting and loading', 'Weight and balance awareness', 'Dangerous goods awareness'] },
      { title: 'Security basics', points: ['Access control', 'Screening concepts', 'Reporting concerns'] },
      { title: 'Equipment and teamwork', points: ['Ground support equipment', 'Radio communication', 'Shift handovers'] },
    ],
    careers: ['Ramp agent', 'Baggage operations staff', 'Airside coordinator'],
  },
  {
    slug: 'aviation-english-grooming',
    title: 'Aviation English & Personality Grooming',
    summary: 'Speak clearly, present yourself well and walk into every interview with confidence.',
    imageId: '1577962917302-cd874c4e31d2',
    duration: '3 months',
    eligibility: 'All enrolled students',
    fee: FEE,
    nextBatch: NEXT_BATCH,
    overview: 'Strong communication makes every other skill easier to show. Take this course alongside your main programme to become a more confident speaker and candidate.',
    modules: [
      { title: 'Everyday spoken English', points: ['Clear sentences', 'Listening skills', 'Common grammar fixes'] },
      { title: 'Aviation English', points: ['Announcements', 'Passenger conversations', 'Industry vocabulary'] },
      { title: 'Voice and presence', points: ['Pronunciation', 'Body language', 'Etiquette'] },
      { title: 'Grooming', points: ['Professional dress', 'Hair and skin care', 'First impressions'] },
      { title: 'Interview practice', points: ['CV writing', 'Group discussions', 'Mock interviews with feedback'] },
    ],
    careers: ['A strong add-on to any BoldWings course'],
  },
];
