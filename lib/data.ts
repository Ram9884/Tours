export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDesc: string;
  heroImage: string;
  gallery: string[];
  idealDuration: string;
  bestTimeToVisit: string;
  highlights: string[];
  experiences: { title: string; desc: string; image: string }[];
  suggestedItinerary: { day: string; title: string; desc: string }[];
}

export interface PackageItem {
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string;
  category: "Hills" | "Nature" | "Backwaters" | "Beaches" | "Romance";
  tags: string[];
  image: string;
  overview: string;
  highlights: string[];
  included: string[];
  itinerary: { day: string; title: string; desc: string }[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: "munnar",
    slug: "munnar",
    name: "Munnar",
    tagline: "Tea plantations. Misty mornings. Mountain roads.",
    shortDesc: "Endless rolling tea estates wrapped in cool morning fog, winding mountain passes, and waterfalls tumbling down emerald slopes.",
    heroImage: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616388969587-8196f32388b4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "September to May",
    highlights: ["Tea Gardens of Mattupetty", "Top Station Panorama", "Eravikulam Wilderness", "Attukal Waterfalls"],
    experiences: [
      { title: "Sunrise over the Tea Estates", desc: "Watch the mist lift above emerald valleys with fresh estate-brewed tea.", image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=600" },
      { title: "Off-Road Kolukkumalai Safari", desc: "Ascend to one of the world's highest organic tea plantations in a 4x4 jeep.", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Gap Road Drive", desc: "Check-in to resort, visit scenic viewpoints along Gap Road, and unwind." },
      { day: "Day 02", title: "Tea Plantations & Top Station", desc: "Guided plantation walk, visit Mattupetty Dam, Echo Point, and sunset at Top Station." },
      { day: "Day 03", title: "Waterfalls & Departure", desc: "Morning visit to Attukal Waterfalls and spice shopping before onward travel." }
    ]
  },
  {
    id: "kodaikanal",
    slug: "kodaikanal",
    name: "Kodaikanal",
    tagline: "Escape into the clouds and pine forests.",
    shortDesc: "The Princess of Hill Stations, known for star-shaped lakes, misty cliffs, silent pine woods, and cool mountain breezes.",
    heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "Throughout the year",
    highlights: ["Pillar Rocks Mist Views", "Pine Forest Trails", "Coaker's Walk Valley Stroll", "Vattakanal Waterfalls"],
    experiences: [
      { title: "Vattakanal Cliff Hikes", desc: "Walk the scenic trail leading to Dolphin's Nose for sweeping valley views.", image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=600" },
      { title: "Rowing on Kodai Lake", desc: "Classic morning boating in the heart of the misty town.", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Ascent & Lake Walk", desc: "Scenic mountain drive, check-in, and leisurely stroll around Kodai Lake." },
      { day: "Day 02", title: "Pillar Rocks & Pines", desc: "Morning viewpoints, Pine forest exploration, and cafe stops." },
      { day: "Day 03", title: "Guna Caves & Return", desc: "Explore heritage viewpoints and shop for artisan chocolates." }
    ]
  },
  {
    id: "kerala",
    slug: "kerala",
    name: "Kerala Backwaters & Hills",
    tagline: "Backwaters, beaches, and tranquil waterways.",
    shortDesc: "Glide through the quiet canals of Alleppey, breathe in spice plantations, and experience God's Own Country in total comfort.",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "4 Days · 3 Nights",
    bestTimeToVisit: "September to March",
    highlights: ["Alleppey Houseboat Stays", "Varkala Cliff Sunset", "Kumarakom Bird Sanctuary", "Traditional Kerala Meals"],
    experiences: [
      { title: "Private Houseboat Cruise", desc: "Float along emerald palms while authentic coastal delicacies are prepared onboard.", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Alleppey Boarding", desc: "Transfer to Alleppey, check in to private houseboat, sunset cruise." },
      { day: "Day 02", title: "Kumarakom & Lake Resorts", desc: "Village canoe tours, coconut groves, and tranquil backwater stay." },
      { day: "Day 03", title: "Coastal Varkala", desc: "Relax on pristine white sand beaches and indulge in local seafood." },
      { day: "Day 04", title: "Kochi Walk & Departure", desc: "Fort Kochi colonial walk and airport/station transfer." }
    ]
  },
  {
    id: "ooty",
    slug: "ooty",
    name: "Ooty & Coonoor",
    tagline: "Cool air. Green valleys. Slow mornings.",
    shortDesc: "Colonial charm, Nilgiri mountain railway heritage, vast botanical gardens, and lush tea slopes of Coonoor.",
    heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop"
    ],
    idealDuration: "3 Days · 2 Nights",
    bestTimeToVisit: "October to June",
    highlights: ["Nilgiri Toy Train Ride", "Doddabetta Peak", "Sim's Park Coonoor", "Avalanche Lake"],
    experiences: [
      { title: "Heritage Toy Train", desc: "Ride the historic UNESCO steam train through tunnels and breathtaking bridges.", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & Lake Stroll", desc: "Check-in, Ooty Lake boating, and Doddabetta Peak." },
      { day: "Day 02", title: "Coonoor Day Escape", desc: "Toy Train to Coonoor, tea factory tour, and Dolphin's Nose." },
      { day: "Day 03", title: "Gardens & Departure", desc: "Botanical gardens and chocolate shopping before departure." }
    ]
  },
  {
    id: "pondicherry",
    slug: "pondicherry",
    name: "Pondicherry",
    tagline: "Coastal streets. French cafes. Yellow villas.",
    shortDesc: "Cobblestone alleys lined with mustard yellow villas, serene beaches, artisan bakeries, and spiritual Auroville tranquility.",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop"],
    idealDuration: "2 Days · 1 Night",
    bestTimeToVisit: "October to March",
    highlights: ["White Town Heritage Walk", "Promenade Beachfront", "Auroville Matrimandir", "French Quarter Cafes"],
    experiences: [
      { title: "White Town Cycling", desc: "Glide past heritage French colonial architecture and oceanfront promenades.", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "French Colony & Promenade", desc: "Explore heritage quarters, cafes, and breezy sea promenade." },
      { day: "Day 02", title: "Auroville & Paradise Beach", desc: "Visit Auroville Matrimandir gardens and backwater beach." }
    ]
  },
  {
    id: "goa",
    slug: "goa",
    name: "Goa Coastline",
    tagline: "Sun, golden sands, and soulful coastal escapes.",
    shortDesc: "Beyond the parties: Portuguese heritage quarters, quiet South Goa bays, cliffside sunsets, and coastal gastronomy.",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1600&auto=format&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop"],
    idealDuration: "4 Days · 3 Nights",
    bestTimeToVisit: "November to April",
    highlights: ["Palolem Beach Serenity", "Fontainhas Latin Quarter", "Dudhsagar Waterfall Trip", "Sunset Catamaran"],
    experiences: [
      { title: "South Goa Secret Bays", desc: "Discover tranquil coves like Cola and Butterfly beach free from the rush.", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600" }
    ],
    suggestedItinerary: [
      { day: "Day 01", title: "Arrival & North Coast", desc: "Check-in to coastal stay, sunset drinks by Anjuna or Vagator." },
      { day: "Day 02", title: "Old Goa & Fontainhas", desc: "Explore Latin quarters, heritage cathedrals, and artisan eateries." },
      { day: "Day 03", title: "South Goa Relaxation", desc: "Pristine white sands of Palolem and Agonda." },
      { day: "Day 04", title: "Water Sports & Departure", desc: "Morning beach walk, local spice market, and flight connection." }
    ]
  }
];

export const PACKAGES: PackageItem[] = [
  {
    id: "munnar-escape",
    slug: "munnar-escape",
    title: "Munnar Misty Hills Escape",
    destination: "Munnar, Kerala",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Misty Valleys", "Tea Gardens", "Scenic Drive"],
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=1000&auto=format&fit=crop",
    overview: "A refreshing holiday through the lush hills and cool mist of Munnar. Perfect for couples, friends, and families seeking a calm hill-station break.",
    highlights: ["Mattupetty Dam & Eco Point", "Guided Tea Estate Stroll", "Attukal Waterfall Excursion", "Private Comfortable Cab"],
    included: ["Comfortable Hotel / Resort Stay", "Daily Breakfast", "Private Sightseeing Vehicle", "Driver Allowances & Tolls", "24/7 WhatsApp Assistance"],
    itinerary: [
      { day: "Day 01", title: "Scenic Ascent to Munnar", desc: "Pickup and drive through scenic ghat roads. Resort check-in and leisure evening." },
      { day: "Day 02", title: "Munnar Deep Sightseeing", desc: "Explore Eravikulam National Park, tea museum, and sunset at Top Station." },
      { day: "Day 03", title: "Spice Trails & Departure", desc: "Visit fragrant spice plantations, local market, and return drop-off." }
    ]
  },
  {
    id: "kodaikanal-mist",
    slug: "kodaikanal-mist",
    title: "Kodaikanal Cloud Haven",
    destination: "Kodaikanal, Tamil Nadu",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Pine Forest", "Lake Boating", "Cliff Views"],
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1000&auto=format&fit=crop",
    overview: "Walk beneath towering pine trees, gaze over mist-covered drop-offs, and enjoy the cozy atmosphere of Kodaikanal.",
    highlights: ["Pillar Rocks & Guna Caves", "Pine Forest Photo Walk", "Kodai Lake Boat Ride", "Coaker's Walk Valley Panorama"],
    included: ["Cozy Valley Resort Accommodation", "Daily Breakfast", "Dedicated Private Transport", "Sightseeing Coordination"],
    itinerary: [
      { day: "Day 01", title: "Welcome to Kodai Hills", desc: "Mountain climb, check-in, evening leisure walk along Kodai Lake." },
      { day: "Day 02", title: "Cliffs, Caves & Pines", desc: "Visit Pillar Rocks, Moir Point, and scenic Pine forest trail." },
      { day: "Day 03", title: "Vattakanal & Return", desc: "Explore Vattakanal falls, shop for artisan chocolates, and departure." }
    ]
  },
  {
    id: "kerala-backwaters",
    slug: "kerala-backwaters",
    title: "Kerala Backwaters & Coast",
    destination: "Alleppey & Kochi, Kerala",
    duration: "4 Days · 3 Nights",
    category: "Backwaters",
    tags: ["Houseboat", "Canal Cruise", "Seafood Delight"],
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop",
    overview: "Immerse yourself in the tranquility of Kerala's backwaters with private houseboat cruising, local village life, and coastal culture.",
    highlights: ["Alleppey Houseboat Stay", "Traditional Kerala Meals", "Fort Kochi Colonial Walk", "Vembanad Lake Breeze"],
    included: ["Houseboat + Premium Hotel Stay", "All Meals during Houseboat Stay", "Air-conditioned Private Vehicle", "Dedicated Local Driver"],
    itinerary: [
      { day: "Day 01", title: "Kochi & Alleppey Boarding", desc: "Pickup from Kochi, transfer to Alleppey, board traditional houseboat." },
      { day: "Day 02", title: "Backwater Serenity to Kumarakom", desc: "Cruising palm-fringed canals, resort check-in." },
      { day: "Day 03", title: "Marari Beach Relaxation", desc: "Spend a rejuvenating day at peaceful Marari beach." },
      { day: "Day 04", title: "Fort Kochi & Farewell", desc: "Explore heritage art cafes, Chinese nets, and station transfer." }
    ]
  },
  {
    id: "ooty-coonoor-retreat",
    slug: "ooty-coonoor-retreat",
    title: "Nilgiri Highlights: Ooty & Coonoor",
    destination: "Ooty, Tamil Nadu",
    duration: "3 Days · 2 Nights",
    category: "Hills",
    tags: ["Toy Train", "Tea Estates", "Valley Views"],
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
    overview: "Experience the timeless allure of the Blue Mountains, colonial estates, and the world-famous UNESCO toy train.",
    highlights: ["Heritage Toy Train Journey", "Sim's Park in Coonoor", "Tea Factory Experience", "Doddabetta Viewpoint"],
    included: ["Comfortable Hill Stay", "Breakfast Included", "Private Sightseeing Cab", "Personal WhatsApp Assistant"],
    itinerary: [
      { day: "Day 01", title: "Ascent via Nilgiri Ghats", desc: "Arrival, scenic tea plantation stops, Ooty Lake boating." },
      { day: "Day 02", title: "Coonoor Heritage Tour", desc: "Toy train ride to Coonoor, Dolphin's Nose, tea tasting." },
      { day: "Day 03", title: "Gardens & Departure", desc: "Botanical gardens, chocolate shopping, and departure." }
    ]
  }
];