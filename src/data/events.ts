export type Category = { id: string; name: string; icon: string; count: number };

export type TicketType = {
  id: string;
  name: string;
  price: number;
  perks: string[];
  left: number;
};

export type Organizer = {
  id: string;
  name: string;
  avatar: string;
  events: number;
  followers: string;
  verified: boolean;
  bio: string;
};

export type Event = {
  id: string;
  name: string;
  tagline: string;
  banner: string;
  gallery: string[];
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  rating: number;
  reviews: number;
  attendees: number;
  trending?: boolean;
  featured?: boolean;
  distanceKm?: number;
  about: string;
  organizerId: string;
  tickets: TicketType[];
  schedule: { time: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const categories: Category[] = [
  { id: "music", name: "Music", icon: "Music", count: 428 },
  { id: "comedy", name: "Comedy", icon: "Mic", count: 164 },
  { id: "tech", name: "Tech", icon: "Cpu", count: 219 },
  { id: "sports", name: "Sports", icon: "Trophy", count: 132 },
  { id: "food", name: "Food & Drink", icon: "UtensilsCrossed", count: 98 },
  { id: "art", name: "Art & Theatre", icon: "Palette", count: 87 },
  { id: "wellness", name: "Wellness", icon: "HeartPulse", count: 74 },
  { id: "workshop", name: "Workshops", icon: "GraduationCap", count: 145 },
];

export const organizers: Organizer[] = [
  {
    id: "o1",
    name: "Nova Live Collective",
    avatar: img("photo-1492562080023-ab3db95bfbce"),
    events: 64,
    followers: "128K",
    verified: true,
    bio: "India's leading live music curator, producing arena-scale tours since 2014.",
  },
  {
    id: "o2",
    name: "StackWorks Labs",
    avatar: img("photo-1461749280684-dccba630e2f6"),
    events: 38,
    followers: "72K",
    verified: true,
    bio: "Developer conferences and hands-on engineering workshops.",
  },
  {
    id: "o3",
    name: "The Laugh Room",
    avatar: img("photo-1585699324551-f6c309eedeca"),
    events: 91,
    followers: "54K",
    verified: true,
    bio: "Stand-up nights, open mics and comedy specials across 12 cities.",
  },
  {
    id: "o4",
    name: "Saffron Table",
    avatar: img("photo-1414235077428-338989a2e8c0"),
    events: 27,
    followers: "31K",
    verified: false,
    bio: "Chef-led tasting menus, wine pairings and street food trails.",
  },
];

const baseTickets = (p: number): TicketType[] => [
  { id: "t1", name: "Early Bird", price: p, perks: ["Standing zone", "Digital pass"], left: 42 },
  {
    id: "t2",
    name: "Gold",
    price: Math.round(p * 1.9),
    perks: ["Reserved seating", "Welcome drink", "Fast-track entry"],
    left: 18,
  },
  {
    id: "t3",
    name: "Platinum VIP",
    price: Math.round(p * 3.4),
    perks: ["Front row", "Lounge access", "Meet & greet", "Merch kit"],
    left: 6,
  },
];

const schedule = [
  { time: "05:30 PM", title: "Doors open", detail: "Security check-in and merch counters go live." },
  { time: "06:15 PM", title: "Opening act", detail: "Local talent warms up the main stage." },
  { time: "07:30 PM", title: "Headline set", detail: "Full production with light and laser show." },
  { time: "10:00 PM", title: "After hours", detail: "DJ set in the garden arena until close." },
];

const faqs = [
  { q: "Is there an age restriction?", a: "Guests aged 16+ are welcome. Under 18s must be accompanied by an adult." },
  { q: "Can I get a refund?", a: "Full refunds are available up to 72 hours before the event start time." },
  {
    q: "Is parking available?",
    a: "Paid on-site parking is available, and the venue is a 6-minute walk from the metro.",
  },
  {
    q: "What can I carry inside?",
    a: "Small bags, sealed water bottles and power banks under 10,000mAh are allowed.",
  },
];

type Seed = {
  id: string;
  name: string;
  tagline: string;
  banner: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  rating: number;
  reviews: number;
  attendees: number;
  organizerId: string;
  trending?: boolean;
  featured?: boolean;
  distanceKm?: number;
};

const seeds: Seed[] = [
  {
    id: "e1",
    name: "Neon Skyline Festival",
    tagline: "Three stages. Twenty artists. One unforgettable night.",
    banner: "photo-1470229722913-7c0e2db1efb2",
    category: "music",
    date: "Sat, 12 Sep 2026",
    time: "5:30 PM",
    venue: "Jio World Garden",
    city: "Mumbai",
    price: 1499,
    rating: 4.9,
    reviews: 2140,
    attendees: 18400,
    organizerId: "o1",
    trending: true,
    featured: true,
    distanceKm: 4.2,
  },
  {
    id: "e2",
    name: "DevStack Summit 2026",
    tagline: "The engineering conference for people who ship.",
    banner: "photo-1540575467063-178a50c2df87",
    category: "tech",
    date: "Fri, 25 Sep 2026",
    time: "9:00 AM",
    venue: "KTPO Convention Centre",
    city: "Bengaluru",
    price: 2999,
    rating: 4.8,
    reviews: 860,
    attendees: 5200,
    organizerId: "o2",
    trending: true,
    distanceKm: 11.8,
  },
  {
    id: "e3",
    name: "Midnight Mic: Comedy Special",
    tagline: "Six comics, zero filters, one very late night.",
    banner: "photo-1503095396549-807759245b35",
    category: "comedy",
    date: "Sun, 30 Aug 2026",
    time: "8:00 PM",
    venue: "Habitat Studio",
    city: "Mumbai",
    price: 699,
    rating: 4.7,
    reviews: 1320,
    attendees: 900,
    organizerId: "o3",
    trending: true,
    distanceKm: 2.1,
  },
  {
    id: "e4",
    name: "Saffron Table Supper Club",
    tagline: "A seven-course journey through regional India.",
    banner: "photo-1555396273-367ea4eb4db5",
    category: "food",
    date: "Thu, 20 Aug 2026",
    time: "7:00 PM",
    venue: "The Glasshouse",
    city: "Delhi",
    price: 3499,
    rating: 4.9,
    reviews: 410,
    attendees: 120,
    organizerId: "o4",
    featured: true,
    distanceKm: 6.9,
  },
  {
    id: "e5",
    name: "Sunrise Yoga on the Bay",
    tagline: "Breathe, stretch and watch the city wake up.",
    banner: "photo-1506126613408-eca07ce68773",
    category: "wellness",
    date: "Sun, 16 Aug 2026",
    time: "6:00 AM",
    venue: "Marine Drive Promenade",
    city: "Mumbai",
    price: 499,
    rating: 4.6,
    reviews: 220,
    attendees: 300,
    organizerId: "o4",
    distanceKm: 1.4,
  },
  {
    id: "e6",
    name: "Champions Clash: Finals",
    tagline: "The league decider under the floodlights.",
    banner: "photo-1461896836934-ffe607ba8211",
    category: "sports",
    date: "Sat, 3 Oct 2026",
    time: "7:30 PM",
    venue: "DY Patil Stadium",
    city: "Navi Mumbai",
    price: 899,
    rating: 4.8,
    reviews: 3120,
    attendees: 42000,
    organizerId: "o1",
    trending: true,
    distanceKm: 18.3,
  },
  {
    id: "e7",
    name: "Brushstrokes: Immersive Art",
    tagline: "Walk inside the paintings you grew up with.",
    banner: "photo-1541961017774-22349e4a1262",
    category: "art",
    date: "Wed, 9 Sep 2026",
    time: "11:00 AM",
    venue: "Kala Ghoda Gallery",
    city: "Mumbai",
    price: 1199,
    rating: 4.5,
    reviews: 190,
    attendees: 2400,
    organizerId: "o4",
    distanceKm: 3.6,
  },
  {
    id: "e8",
    name: "Product Design Bootcamp",
    tagline: "Two days of hands-on craft with senior designers.",
    banner: "photo-1531482615713-2afd69097998",
    category: "workshop",
    date: "Mon, 5 Oct 2026",
    time: "10:00 AM",
    venue: "WeWork Galaxy",
    city: "Bengaluru",
    price: 4499,
    rating: 4.9,
    reviews: 96,
    attendees: 80,
    organizerId: "o2",
    featured: true,
    distanceKm: 9.2,
  },
  {
    id: "e9",
    name: "Indie Acoustic Sessions",
    tagline: "Unplugged sets in a candle-lit courtyard.",
    banner: "photo-1493225457124-a3eb161ffa5f",
    category: "music",
    date: "Fri, 28 Aug 2026",
    time: "8:30 PM",
    venue: "Antisocial Courtyard",
    city: "Pune",
    price: 799,
    rating: 4.7,
    reviews: 540,
    attendees: 450,
    organizerId: "o1",
    distanceKm: 5.5,
  },
  {
    id: "e10",
    name: "AI Builders Night",
    tagline: "Demos, debates and dinner with the people building it.",
    banner: "photo-1518770660439-4636190af475",
    category: "tech",
    date: "Tue, 1 Sep 2026",
    time: "6:30 PM",
    venue: "Startup Hub Lounge",
    city: "Hyderabad",
    price: 0,
    rating: 4.4,
    reviews: 310,
    attendees: 600,
    organizerId: "o2",
    distanceKm: 7.7,
  },
];

export const events: Event[] = seeds.map((s) => ({
  ...s,
  banner: img(s.banner),
  gallery: [
    img(s.banner),
    img("photo-1516450360452-9312f5e86fc7"),
    img("photo-1533174072545-7a4b6ad7a6c3"),
    img("photo-1524368535928-5b5e00ddc76b"),
  ],
  about:
    `${s.name} brings together the best of ${s.city}'s culture scene. ` +
    "Expect a fully produced experience with premium sound, curated food stalls, accessible seating and a dedicated help desk on site. " +
    "Tickets are limited and released in tiers, so earlier tiers are always the best value.",
  tickets: baseTickets(Math.max(s.price, 399)),
  schedule,
  faqs,
}));

export const getEvent = (id: string) => events.find((e) => e.id === id) ?? events[0];
export const getOrganizer = (id: string) => organizers.find((o) => o.id === id) ?? organizers[0];

export const trendingEvents = events.filter((e) => e.trending);
export const featuredEvents = events.filter((e) => e.featured);
export const nearbyEvents = [...events]
  .sort((a, b) => (a.distanceKm ?? 99) - (b.distanceKm ?? 99))
  .slice(0, 4);
export const upcomingEvents = events.slice(3, 9);
export const recentlyViewed = [events[2], events[5], events[8]];

export const reviews = [
  {
    id: "r1",
    name: "Ananya Sharma",
    avatar: img("photo-1494790108377-be9c29b29330"),
    rating: 5,
    date: "2 weeks ago",
    text: "Flawless production. Entry took under four minutes with the QR pass and the sound was incredible.",
  },
  {
    id: "r2",
    name: "Rohit Menon",
    avatar: img("photo-1500648767791-00dcc994a43e"),
    rating: 4,
    date: "1 month ago",
    text: "Great line-up and easy checkout. Food stalls got busy around 9pm but staff handled it well.",
  },
  {
    id: "r3",
    name: "Meera Iyer",
    avatar: img("photo-1534528741775-53994a69daeb"),
    rating: 5,
    date: "1 month ago",
    text: "Bought Platinum and it was worth every rupee. The lounge and the meet & greet were the highlight.",
  },
];

export const testimonials = [
  {
    id: "ts1",
    name: "Kabir Rao",
    role: "Festival regular",
    avatar: img("photo-1507003211169-0a1dd7228f2d"),
    quote: "I have booked eleven events here. The QR tickets have never once failed me at the gate.",
  },
  {
    id: "ts2",
    name: "Sara D'Souza",
    role: "Event organiser",
    avatar: img("photo-1517841905240-472988babdf9"),
    quote: "We sold out a 4,000 capacity show in nine hours. The publisher dashboard is genuinely good.",
  },
  {
    id: "ts3",
    name: "Vikram Patel",
    role: "Community lead",
    avatar: img("photo-1519085360753-af0119f7cbe7"),
    quote: "Refunds, reschedules and check-in all in one place. It replaced three tools for our team.",
  },
];

export const myBookings = [
  {
    id: "BK-2026-8841",
    eventId: "e1",
    ticket: "Platinum VIP",
    qty: 2,
    total: 10193,
    status: "upcoming" as const,
  },
  { id: "BK-2026-8712", eventId: "e2", ticket: "Gold", qty: 1, total: 6716, status: "upcoming" as const },
  { id: "BK-2026-7420", eventId: "e3", ticket: "Early Bird", qty: 3, total: 2474, status: "completed" as const },
  { id: "BK-2026-6198", eventId: "e7", ticket: "Gold", qty: 2, total: 5378, status: "cancelled" as const },
];

export const revenueSeries = [
  { month: "Feb", revenue: 182000, bookings: 320 },
  { month: "Mar", revenue: 246000, bookings: 410 },
  { month: "Apr", revenue: 198000, bookings: 355 },
  { month: "May", revenue: 312000, bookings: 520 },
  { month: "Jun", revenue: 388000, bookings: 610 },
  { month: "Jul", revenue: 461000, bookings: 742 },
  { month: "Aug", revenue: 528000, bookings: 815 },
];

export const publisherBookings = [
  {
    id: "BK-9001",
    customer: "Ananya Sharma",
    event: "Neon Skyline Festival",
    ticket: "Gold",
    amount: 5698,
    payment: "Paid",
    checkin: "Checked in",
  },
  {
    id: "BK-9002",
    customer: "Rohit Menon",
    event: "DevStack Summit 2026",
    ticket: "Early Bird",
    amount: 2999,
    payment: "Paid",
    checkin: "Pending",
  },
  {
    id: "BK-9003",
    customer: "Meera Iyer",
    event: "Neon Skyline Festival",
    ticket: "Platinum VIP",
    amount: 10196,
    payment: "Paid",
    checkin: "Checked in",
  },
  {
    id: "BK-9004",
    customer: "Kabir Rao",
    event: "Midnight Mic",
    ticket: "Gold",
    amount: 1328,
    payment: "Refunded",
    checkin: "Cancelled",
  },
  {
    id: "BK-9005",
    customer: "Sara D'Souza",
    event: "Product Design Bootcamp",
    ticket: "Gold",
    amount: 8548,
    payment: "Pending",
    checkin: "Pending",
  },
  {
    id: "BK-9006",
    customer: "Vikram Patel",
    event: "Champions Clash",
    ticket: "Early Bird",
    amount: 899,
    payment: "Paid",
    checkin: "Pending",
  },
];

export const platformUsers = [
  { id: "U-1042", name: "Ananya Sharma", email: "ananya@mail.com", city: "Mumbai", bookings: 14, status: "Active", joined: "Mar 2024" },
  { id: "U-1043", name: "Rohit Menon", email: "rohit@mail.com", city: "Bengaluru", bookings: 6, status: "Active", joined: "Jul 2024" },
  { id: "U-1044", name: "Meera Iyer", email: "meera@mail.com", city: "Pune", bookings: 22, status: "Suspended", joined: "Jan 2023" },
  { id: "U-1045", name: "Kabir Rao", email: "kabir@mail.com", city: "Delhi", bookings: 11, status: "Active", joined: "Sep 2025" },
  { id: "U-1046", name: "Sara D'Souza", email: "sara@mail.com", city: "Goa", bookings: 3, status: "Active", joined: "Feb 2026" },
];

export const transactions = [
  { id: "TX-77120", user: "Ananya Sharma", event: "Neon Skyline Festival", amount: 10193, method: "UPI", status: "Settled", date: "02 Aug 2026" },
  { id: "TX-77121", user: "Rohit Menon", event: "DevStack Summit", amount: 6716, method: "Card", status: "Settled", date: "02 Aug 2026" },
  { id: "TX-77122", user: "Meera Iyer", event: "Brushstrokes", amount: 5378, method: "Netbanking", status: "Refund requested", date: "01 Aug 2026" },
  { id: "TX-77123", user: "Kabir Rao", event: "Champions Clash", amount: 1798, method: "UPI", status: "Settled", date: "31 Jul 2026" },
  { id: "TX-77124", user: "Sara D'Souza", event: "Supper Club", amount: 3499, method: "Wallet", status: "Failed", date: "30 Jul 2026" },
];