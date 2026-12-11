export interface ClientItem {
  id: number;
  title: string;
  category:
    | "Hospitality"
    | "Travel"
    | "Brand Identity"
    | "Retail"
    | "Healthcare"
    | "Sports"
    | "Automotive";
  image: string;
}

export const CLIENT_LOGOS: ClientItem[] = [
  { id: 1, title: "DS Customer Solutions", category: "Brand Identity", image: "DS Customer Solutions.jpeg" },
  { id: 2, title: "Mine Labour Protection Campaign", category: "Brand Identity", image: "Mine Labour Protection Campaign.jpeg" },
  { id: 3, title: "Shivaay International", category: "Hospitality", image: "WhatsApp Image 2026-08-22 at 21.01.07.jpeg" },
  { id: 4, title: "BAGDOGRA CAB SERVICE", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.02.01.jpeg" },
  { id: 5, title: "Sneha Tour & Travels", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.02.23.jpeg" },
  { id: 6, title: "ROYal SIKKIM", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.03.03.jpeg" },
  { id: 7, title: "Premium Beauty Spa", category: "Brand Identity", image: "WhatsApp Image 2026-08-22 at 21.04.17.jpeg" },
  { id: 8, title: "CT India Cosmetica", category: "Retail", image: "WhatsApp Image 2026-08-22 at 21.05.25.jpeg" },
  { id: 9, title: "SIKKIM CABS", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.06.46.jpeg" },
  { id: 10, title: "Ozzy Tours & Travels", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.08.42.jpeg" },
  { id: 11, title: "SURE CURE", category: "Healthcare", image: "WhatsApp Image 2026-08-22 at 21.11.06.jpeg" },
  { id: 12, title: "Polymummy Healthcare", category: "Healthcare", image: "WhatsApp Image 2026-08-22 at 21.32.55.jpeg" },
  { id: 13, title: "KSO STAR", category: "Brand Identity", image: "WhatsApp Image 2026-08-22 at 21.33.37.jpeg" },
  { id: 14, title: "IBL 3X3 LEAGUE", category: "Sports", image: "WhatsApp Image 2026-08-22 at 21.36.32.jpeg" },
  { id: 15, title: "ashma", category: "Brand Identity", image: "WhatsApp Image 2026-08-22 at 21.37.24.jpeg" },
  { id: 16, title: "BAGDOGRA BIKE RENTAL", category: "Automotive", image: "WhatsApp Image 2026-08-22 at 21.40.33.jpeg" },
  { id: 17, title: "SADDIYATRA", category: "Travel", image: "WhatsApp Image 2026-08-22 at 21.51.35.jpeg" },
  { id: 18, title: "BETHEL RESIDENCY", category: "Hospitality", image: "WhatsApp Image 2026-08-22 at 21.53.39.jpeg" },
  { id: 19, title: "CRESTOVA HOLIDAYS", category: "Travel", image: "WhatsApp Image 2026-08-22 at 22.07.42.jpeg" },
  { id: 20, title: "TNW", category: "Brand Identity", image: "WhatsApp Image 2026-08-22 at 22.12.51.jpeg" },
  { id: 21, title: "SWASTIK TRIPLINE", category: "Travel", image: "WhatsApp Image 2026-08-24 at 23.22.34.jpeg" },
  { id: 22, title: "Himalayan Vintage Holidays", category: "Travel", image: "project4.jpeg" },
  { id: 23, title: "Mahakal Bus Services", category: "Travel", image: "project3.jpeg" },
  { id: 24, title: "Whistling Wind Resort", category: "Hospitality", image: "project6.jpeg" },
  { id: 25, title: "Quick Trip Now", category: "Travel", image: "QuickTripNow.png" },
  { id: 26, title: "Etripzo", category: "Travel", image: "project8.jpeg" },
  { id: 27, title: "Take a Trip Make Memories", category: "Travel", image: "project7.jpeg" },
  { id: 28, title: "Siliguri Institute of Nursing", category: "Brand Identity", image: "Siliguri.jpeg" },
  { id: 29, title: "Gajagamini Forest Resort", category: "Travel", image: "project5.jpeg" },
  { id: 30, title: "HOTEL TSA", category: "Hospitality", image: "Screenshot 2026-08-25 120051.png" },
  { id: 31, title: "99 BIKE RIDERS", category: "Automotive", image: "Screenshot 2026-08-25 120143.png" },
  { id: 32, title: "NORTH EAST HIMALAYAN TRAVELS", category: "Travel", image: "Screenshot 2026-08-25 120216.png" },
  { id: 33, title: "Wonder Marble", category: "Retail", image: "Screenshot 2026-08-25 120308.png" },
  { id: 34, title: "CAFE AFFAIR", category: "Hospitality", image: "Screenshot 2026-08-25 120339.png" },
  { id: 35, title: "ARAV SIKKIM TRAVELS", category: "Travel", image: "Screenshot 2026-08-25 120413.png" },
  { id: 36, title: "MOONLIGHT INSTITUTE OF MANAGEMENT", category: "Brand Identity", image: "Screenshot 2026-08-25 120452.png" },
  { id: 37, title: "Siliguri CAR Booking", category: "Travel", image: "Screenshot 2026-08-25 120519.png" },
  { id: 38, title: "Yes Doctor", category: "Healthcare", image: "Yes Doctor.png" },
  { id: 39, title: "The Reserve Gorumara", category: "Hospitality", image: "The Reserve Gorumara.jpeg" },
  { id: 40, title: "Darjeeling Residency", category: "Hospitality", image: "Darjeeling Residency.jpeg" },
  { id: 41, title: "Silk Rout Doma Hotel", category: "Hospitality", image: "Silk Rout Doma Hotel.jpeg" },
  { id: 42, title: "The Salt", category: "Hospitality", image: "The Salt.jpeg" },
  { id: 43, title: "Greenwood Academy", category: "Brand Identity", image: "Greenwood Academy.jpeg" },
  { id: 44, title: "Father Leblond School", category: "Brand Identity", image: "Father Leblond School.jpeg" },
  { id: 45, title: "Shree Poddar Travels", category: "Travel", image: "Shree Poddar Travels.jpeg" },
  { id: 46, title: "Viyonka Travels", category: "Travel", image: "Viyonka Travels.jpeg" },
  { id: 47, title: "Bike Rental Bagdogra", category: "Automotive", image: "Bike Rental Bagdogra Badge.jpeg" },
  { id: 48, title: "L Compass", category: "Brand Identity", image: "L Compass.jpeg" },
  { id: 49, title: "Santi Sangha", category: "Brand Identity", image: "Santi Sangha.jpeg" },
  { id: 50, title: "SIS", category: "Brand Identity", image: "SIS.jpeg" },
  { id: 51, title: "Noir & Nuts", category: "Retail", image: "Noir and Nuts.jpeg" },
  { id: 52, title: "Notun Sokal", category: "Brand Identity", image: "Notun Sokal.jpeg" },
  { id: 53, title: "DERS", category: "Brand Identity", image: "DERS.jpeg" },
  { id: 54, title: "Vera Developers", category: "Brand Identity", image: "Vera Developers.jpeg" },
  { id: 55, title: "Juhu Developer", category: "Brand Identity", image: "Juhu Developer.jpeg" },
  { id: 56, title: "Goa Real Estate", category: "Brand Identity", image: "Goa Real Estate.jpeg" },
  { id: 57, title: "Kailash Textile", category: "Retail", image: "Kailash Textile.jpeg" },
  { id: 58, title: "City Developer", category: "Brand Identity", image: "City Developer.jpeg" },
  { id: 59, title: "St. Andrew's Institute", category: "Brand Identity", image: "St Andrews Institute.jpeg" },
  { id: 60, title: "The Ardee School Goa", category: "Brand Identity", image: "The Ardee School Goa.jpeg" },
];
