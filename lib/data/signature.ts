export type SignatureDish = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const signatureDishes: SignatureDish[] = [
  {
    id: "zafrani-mutton-biryani",
    name: "Zafrani Mutton Biryani",
    category: "Biryani",
    description:
      "Fragrant basmati rice layered with saffron-infused slow-cooked mutton, prepared in traditional dum method.",
    image: "/restaurant-img/s1.png",
    imageAlt: "A clay pot of fragrant royal Zafrani Mutton Biryani layered with saffron and mint",
  },
  {
    id: "mutton-seekh-kebab",
    name: "Mutton Seekh Kebab",
    category: "Starter",
    description:
      "Minced mutton blended with signature spices and herbs, grilled on skewers to smoky perfection.",
    image: "/restaurant-img/s2.png",
    imageAlt: "Smoky Mutton Seekh Kebabs fresh from the tandoor clay oven",
  },
  {
    id: "murgh-asaf-jahi",
    name: "Murgh Asaf Jahi",
    category: "Main Course",
    description:
      "A signature Hyderabadi chicken preparation slow-cooked to perfection, reflecting the rich flavors of the Nizam's kitchen.",
    image: "/restaurant-img/s3.png",
    imageAlt: "A rich golden Murgh Asaf Jahi curry garnished with fresh herbs",
  },
  {
    id: "garlic-butter-naan",
    name: "Garlic Butter Naan",
    category: "Breads",
    description:
      "Classic tandoori flatbread brushed generously with melted butter and sprinkled with toasted garlic.",
    image: "/restaurant-img/s4.png",
    imageAlt: "Warm garlic butter naan bread served fresh from the clay oven",
  },
  {
    id: "double-ka-meetha",
    name: "Double Ka Meetha",
    category: "Dessert",
    description:
      "Traditional Hyderabadi bread pudding soaked in saffron-infused milk and loaded with fried nuts.",
    image: "/restaurant-img/s5.png",
    imageAlt: "Rich bread pudding dessert styled with saffron and almond slices",
  },
  {
    id: "apricot-delight",
    name: "Apricot Delight",
    category: "Dessert",
    description:
      "A rich and creamy dessert layered with stewed apricots, soft sponge cake, fresh cream, and crunchy dry fruits.",
    image: "/restaurant-img/s6.png",
    imageAlt: "Rich and creamy Apricot Delight dessert layered with sponge cake and stewed apricots",
  },
];
