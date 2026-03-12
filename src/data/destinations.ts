import { Destination } from '../types';

export const beachDestinations: Destination[] = [
  {
    id: 'maldives',
    name: 'Maldives',
    category: 'Beach Destinations',
    description: 'Experience paradise on Earth with crystal-clear waters, pristine white sand beaches, and luxurious overwater bungalows. Perfect for honeymooners and beach lovers.',
    image: 'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$2,999',
    duration: '7 Days / 6 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Beach Relaxation',
        activities: [
          'Arrival at Male International Airport',
          'Speedboat transfer to resort',
          'Welcome drinks and check-in',
          'Sunset beach walk',
          'Dinner at beachfront restaurant'
        ]
      },
      {
        day: 2,
        title: 'Water Sports & Snorkeling',
        activities: [
          'Morning snorkeling session at house reef',
          'Jet skiing and parasailing',
          'Lunch at beach bar',
          'Dolphin watching cruise',
          'Romantic beach dinner'
        ]
      },
      {
        day: 3,
        title: 'Island Hopping',
        activities: [
          'Visit local Maldivian island',
          'Traditional lunch with locals',
          'Shopping for souvenirs',
          'Sandbank picnic',
          'Sunset fishing trip'
        ]
      },
      {
        day: 4,
        title: 'Diving & Marine Life',
        activities: [
          'Scuba diving at coral reefs',
          'Swimming with sea turtles',
          'Underwater photography session',
          'Spa and wellness treatments',
          'Private dinner on the beach'
        ]
      }
    ]
  },
  {
    id: 'bali',
    name: 'Bali, Indonesia',
    category: 'Beach Destinations',
    description: 'Discover the island of gods with stunning beaches, ancient temples, lush rice terraces, and vibrant culture. A perfect blend of relaxation and adventure.',
    image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$1,799',
    duration: '6 Days / 5 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Seminyak Beach',
        activities: [
          'Arrival at Ngurah Rai International Airport',
          'Transfer to beach resort',
          'Explore Seminyak Beach',
          'Sunset at beach clubs',
          'Seafood dinner by the ocean'
        ]
      },
      {
        day: 2,
        title: 'Uluwatu Temple & Surfing',
        activities: [
          'Morning surf lessons',
          'Visit Uluwatu Temple',
          'Watch traditional Kecak dance',
          'Cliff-top dining experience',
          'Beach bonfire night'
        ]
      },
      {
        day: 3,
        title: 'Ubud Culture & Nature',
        activities: [
          'Rice terrace trekking',
          'Visit Monkey Forest',
          'Traditional Balinese lunch',
          'Art markets shopping',
          'Sunset at Campuhan Ridge'
        ]
      }
    ]
  },
  {
    id: 'santorini',
    name: 'Santorini, Greece',
    category: 'Beach Destinations',
    description: 'Iconic white-washed buildings, blue-domed churches, and breathtaking sunsets over the Aegean Sea. A romantic Mediterranean paradise.',
    image: 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$2,499',
    duration: '5 Days / 4 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Oia Exploration',
        activities: [
          'Arrival at Santorini Airport',
          'Check-in to cliffside hotel',
          'Walking tour of Oia village',
          'Famous Santorini sunset viewing',
          'Greek dinner with wine tasting'
        ]
      },
      {
        day: 2,
        title: 'Beach Day & Hot Springs',
        activities: [
          'Visit Red Beach and White Beach',
          'Swimming and sunbathing',
          'Boat tour to volcanic islands',
          'Hot springs swimming',
          'Sunset catamaran cruise'
        ]
      },
      {
        day: 3,
        title: 'Fira & Wine Country',
        activities: [
          'Explore Fira town',
          'Cable car or donkey ride',
          'Visit traditional wineries',
          'Wine and cheese tasting',
          'Shopping in boutique stores'
        ]
      }
    ]
  }
];

export const mountainDestinations: Destination[] = [
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    category: 'Hills & Mountains',
    description: 'Majestic snow-capped peaks, pristine alpine lakes, and charming mountain villages. Perfect for nature enthusiasts and adventure seekers.',
    image: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$3,499',
    duration: '8 Days / 7 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Zurich & Transfer',
        activities: [
          'Arrival at Zurich Airport',
          'Scenic train journey to Interlaken',
          'Check-in to mountain lodge',
          'Evening walk by Lake Thun',
          'Traditional Swiss fondue dinner'
        ]
      },
      {
        day: 2,
        title: 'Jungfraujoch - Top of Europe',
        activities: [
          'Journey to Jungfraujoch by cogwheel train',
          'Visit Ice Palace',
          'Panoramic views from Sphinx Observatory',
          'Alpine lunch',
          'Return via Lauterbrunnen valley'
        ]
      },
      {
        day: 3,
        title: 'Hiking & Mountain Lakes',
        activities: [
          'Guided hiking trail',
          'Visit Blausee (Blue Lake)',
          'Picnic lunch in alpine meadows',
          'Cable car ride for mountain views',
          'Evening in Grindelwald village'
        ]
      },
      {
        day: 4,
        title: 'Zermatt & Matterhorn',
        activities: [
          'Train journey to Zermatt',
          'Gornergrat railway to viewpoint',
          'Matterhorn glacier paradise visit',
          'Shopping in car-free village',
          'Swiss chocolate tasting'
        ]
      }
    ]
  },
  {
    id: 'himalayas',
    name: 'Himalayas, Nepal',
    category: 'Hills & Mountains',
    description: 'The roof of the world awaits with spectacular mountain vistas, ancient monasteries, and rich Sherpa culture. An unforgettable trekking experience.',
    image: 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$1,999',
    duration: '10 Days / 9 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kathmandu',
        activities: [
          'Arrival at Tribhuvan International Airport',
          'Transfer to hotel',
          'Visit Swayambhunath Temple',
          'Explore Thamel district',
          'Traditional Nepali dinner'
        ]
      },
      {
        day: 2,
        title: 'Kathmandu Sightseeing',
        activities: [
          'Visit Pashupatinath Temple',
          'Boudhanath Stupa exploration',
          'Patan Durbar Square tour',
          'Trek preparation and briefing',
          'Equipment check'
        ]
      },
      {
        day: 3,
        title: 'Flight to Lukla & Trek Start',
        activities: [
          'Scenic flight to Lukla',
          'Trek to Phakding',
          'Walk along Dudh Kosi river',
          'Overnight at tea house',
          'Mountain views and photography'
        ]
      }
    ]
  },
  {
    id: 'patagonia',
    name: 'Patagonia, Chile',
    category: 'Hills & Mountains',
    description: 'Dramatic landscapes of glaciers, turquoise lakes, and rugged peaks. One of the worlds most spectacular wilderness destinations.',
    image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$3,999',
    duration: '9 Days / 8 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Punta Arenas',
        activities: [
          'Arrival at Punta Arenas Airport',
          'Transfer to Puerto Natales',
          'Explore town and waterfront',
          'Trip briefing',
          'Local seafood dinner'
        ]
      },
      {
        day: 2,
        title: 'Torres del Paine National Park',
        activities: [
          'Enter Torres del Paine',
          'Hike to Base Torres viewpoint',
          'Stunning granite towers photography',
          'Wildlife spotting (guanacos, condors)',
          'Camp under the stars'
        ]
      },
      {
        day: 3,
        title: 'Glaciers & Lakes',
        activities: [
          'Visit Grey Glacier',
          'Kayaking on Grey Lake',
          'Ice hiking experience',
          'Perito Moreno Glacier visit',
          'Photography opportunities'
        ]
      }
    ]
  }
];

export const heritageDestinations: Destination[] = [
  {
    id: 'rome',
    name: 'Rome, Italy',
    category: 'Heritage Destinations',
    description: 'Walk through 2,000 years of history in the Eternal City. Marvel at ancient ruins, Renaissance art, and baroque fountains.',
    image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$2,299',
    duration: '6 Days / 5 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Ancient Rome',
        activities: [
          'Arrival and hotel check-in',
          'Visit the Colosseum',
          'Explore Roman Forum',
          'Palatine Hill walk',
          'Authentic Italian dinner in Trastevere'
        ]
      },
      {
        day: 2,
        title: 'Vatican City',
        activities: [
          'Early entry to Vatican Museums',
          'Sistine Chapel viewing',
          "St. Peter's Basilica tour",
          'Climb to the dome for panoramic views',
          'Papal audience (if available)'
        ]
      },
      {
        day: 3,
        title: 'Baroque Rome',
        activities: [
          'Trevi Fountain visit',
          'Spanish Steps',
          'Pantheon exploration',
          'Piazza Navona',
          'Gelato tasting tour'
        ]
      },
      {
        day: 4,
        title: 'Renaissance Art & Culture',
        activities: [
          'Borghese Gallery tour',
          'Villa Borghese gardens walk',
          'Campo de Fiori market',
          'Jewish Ghetto exploration',
          'Traditional Roman cooking class'
        ]
      }
    ]
  },
  {
    id: 'petra',
    name: 'Petra, Jordan',
    category: 'Heritage Destinations',
    description: 'Discover the rose-red city carved into rock faces. One of the New Seven Wonders of the World and a UNESCO World Heritage Site.',
    image: 'https://images.pexels.com/photos/4350032/pexels-photo-4350032.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$2,799',
    duration: '7 Days / 6 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Amman',
        activities: [
          'Arrival at Queen Alia Airport',
          'Transfer to Amman hotel',
          'Visit Amman Citadel',
          'Roman Theater exploration',
          'Traditional Jordanian dinner'
        ]
      },
      {
        day: 2,
        title: 'Journey to Petra',
        activities: [
          'Drive along Kings Highway',
          'Stop at Madaba for Byzantine mosaics',
          'Visit Mount Nebo',
          'Arrive in Petra',
          'Evening walk in Wadi Musa'
        ]
      },
      {
        day: 3,
        title: 'Petra - The Treasury',
        activities: [
          'Walk through the Siq canyon',
          'First glimpse of the Treasury',
          'Explore ancient Nabatean city',
          'Visit Royal Tombs',
          'Petra by Night candlelit experience'
        ]
      },
      {
        day: 4,
        title: 'Monastery & High Places',
        activities: [
          'Hike to the Monastery (Al-Deir)',
          'Panoramic views from High Place of Sacrifice',
          'Explore lesser-known tombs',
          'Bedouin tea experience',
          'Sunset photography'
        ]
      }
    ]
  },
  {
    id: 'angkor-wat',
    name: 'Angkor Wat, Cambodia',
    category: 'Heritage Destinations',
    description: 'Explore the largest religious monument in the world and the magnificent temples of the Khmer Empire hidden in the jungle.',
    image: 'https://images.pexels.com/photos/2062314/pexels-photo-2062314.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$1,599',
    duration: '5 Days / 4 Nights',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Siem Reap',
        activities: [
          'Arrival at Siem Reap Airport',
          'Check-in to boutique hotel',
          'Explore Pub Street and night markets',
          'Apsara dance show with dinner',
          'Trip briefing for temple tours'
        ]
      },
      {
        day: 2,
        title: 'Angkor Wat Sunrise',
        activities: [
          'Pre-dawn departure for sunrise at Angkor Wat',
          'Explore Angkor Wat temple complex',
          'Visit Angkor Thom and Bayon Temple',
          'Lunch at local restaurant',
          'Ta Prohm temple (Tomb Raider location)'
        ]
      },
      {
        day: 3,
        title: 'Remote Temples',
        activities: [
          'Visit Banteay Srei (pink sandstone temple)',
          'Explore Beng Mealea jungle temple',
          'Photography in atmospheric ruins',
          'Village visit',
          'Traditional Khmer cooking class'
        ]
      },
      {
        day: 4,
        title: 'Tonle Sap & Culture',
        activities: [
          'Boat tour of Tonle Sap floating villages',
          'Visit Artisans Angkor workshops',
          'Cambodian Landmine Museum',
          'Sunset at Phnom Bakheng',
          'Farewell dinner'
        ]
      }
    ]
  }
];
