export interface Destination {
    id: string;
    name: string;
    category: string;
    description: string;
    image: string;
    itinerary: ItineraryDay[];
    price: string;
    duration: string;
  }
  
  export interface ItineraryDay {
    day: number;
    title: string;
    activities: string[];
  }
  