export type SocialLink = {
  label: string;
  href: string;
};

export const restaurant = {
  name: "The Nawaab's Restaurant",
  tagline: "A Legacy of Authentic Hyderabadi Flavours",
  subtitle:
    "Experience the royal Nawabi cuisine of Hyderabad — from slow-cooked Dum Biryani to smoky Sheekh Kebabs, every dish tells a story of heritage.",
  established: 2010,
  hours: {
    summary: "12:00 PM – 11:00 PM · Open Daily",
    days: [
      { day: "Monday", time: "12:00 PM – 11:00 PM" },
      { day: "Tuesday", time: "12:00 PM – 11:00 PM" },
      { day: "Wednesday", time: "12:00 PM – 11:00 PM" },
      { day: "Thursday", time: "12:00 PM – 11:00 PM" },
      { day: "Friday", time: "12:00 PM – 11:00 PM" },
      { day: "Saturday", time: "12:00 PM – 11:00 PM" },
      { day: "Sunday", time: "12:00 PM – 11:00 PM" },
    ],
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/the.nawaabs.restaurant" },
    { label: "Facebook", href: "https://facebook.com/thenawaabsrestaurantofficial" },
    { label: "YouTube", href: "https://youtube.com/@TheNawaabs_Restaurant" },
  ] satisfies SocialLink[],
  url: "https://thenawaabs.com",
} as const;

export const primaryPhone = "9866066673";
export const primaryPhoneHref = `tel:+91${primaryPhone}`;
export const primaryEmail = "info@nawaabs.com";
