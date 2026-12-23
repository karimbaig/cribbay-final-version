import home1 from "@/assets/home-1.jpg";
import home2 from "@/assets/home-2.jpg";
import home3 from "@/assets/home-3.jpg";
import home4 from "@/assets/home-4.jpg";

export const photos = { home1, home2, home3, home4 };

export type Listing = {
  id: string;
  title: string;
  area: string;
  price: string;
  period: string;
  beds: number;
  baths: number;
  sqm: number;
  image: string;
  badge: "direct" | "agent";
};

export const listings: [Listing, Listing, Listing, Listing] = [
  {
    id: "1",
    title: "4-Bed Semi-Detached Duplex",
    area: "Lekki Phase 1, Lagos",
    price: "8,500,000",
    period: "/year",
    beds: 4,
    baths: 5,
    sqm: 320,
    image: home1,
    badge: "direct",
  },
  {
    id: "2",
    title: "3-Bed Serviced Apartment",
    area: "Wuse II, Abuja",
    price: "6,200,000",
    period: "/year",
    beds: 3,
    baths: 3,
    sqm: 180,
    image: home2,
    badge: "agent",
  },
  {
    id: "3",
    title: "2-Bed Flat, The Verdant",
    area: "GRA Ikeja, Lagos",
    price: "3,500,000",
    period: "/year",
    beds: 2,
    baths: 2,
    sqm: 120,
    image: home3,
    badge: "agent",
  },
  {
    id: "4",
    title: "5-Bed Detached Home",
    area: "Gwarinpa, Abuja",
    price: "12,000,000",
    period: "/year",
    beds: 5,
    baths: 6,
    sqm: 450,
    image: home4,
    badge: "direct",
  },
];
