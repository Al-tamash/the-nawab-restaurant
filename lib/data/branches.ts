export type Branch = {
  id: string;
  name: string;
  tag?: string;
  addressLines: string[];
  area: string;
  phone: string;
  phoneHref: string;
  mapEmbedSrc: string;
  mapLink: string;
};

export const branches: Branch[] = [
  {
    id: "banjara-hills",
    name: "Banjara Hills",
    tag: "Main Branch",
    area: "Banjara Hills, Hyderabad",
    addressLines: [
      "Road No. 12, Banjara Hills, Venkateswara Colony,",
      "Opposite Hyderabad City Police Commissionerate,",
      "Hyderabad, Telangana 500034",
    ],
    phone: "9866066673",
    phoneHref: "tel:+919866066673",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.161111623871!2d78.44192661131707!3d17.40400038341604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9746e01a8c3d%3A0xc39f99332e92e59e!2sRoad%20No.%2012%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana%20500034!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin",
    mapLink:
      "https://maps.google.com/?q=Road+No.+12,+Banjara+Hills,+Venkateswara+Colony,+opp.+Hyderabad+City+Police+Commissionerate,+Hyderabad,+Telangana+500034",
  },
  {
    id: "gachibowli",
    name: "Gachibowli",
    tag: "Express",
    area: "Gachibowli, Hyderabad",
    addressLines: ["Gachibowli Main Road, Vinayak Nagar,", "Hyderabad, Telangana 500032"],
    phone: "9866066673",
    phoneHref: "tel:+919866066673",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7570494498305!2d78.34444987595304!3d17.423438902434526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f5ad6c5555%3A0x123456789abcde!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin",
    mapLink: "https://maps.google.com/?q=Gachibowli,+Hyderabad,+Telangana",
  },
  {
    id: "gachibowli-fd",
    name: "Gachibowli, Financial District",
    tag: "Dine-In",
    area: "Financial District, Hyderabad",
    addressLines: ["Financial District, Nanakramguda,", "Hyderabad, Telangana 500032"],
    phone: "9866066673",
    phoneHref: "tel:+919866066673",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.91123456789!2d78.330000!3d17.410000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzM2LjAiTiA3OMKwMTknNDguMCJF!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin",
    mapLink: "https://maps.google.com/?q=Financial+District,+Gachibowli,+Hyderabad",
  },
  {
    id: "near-aig",
    name: "Near AIG Hospital",
    tag: "Express",
    area: "Gachibowli, Hyderabad",
    addressLines: ["Mindspace Road, Near AIG Hospital, Gachibowli,", "Hyderabad, Telangana 500032"],
    phone: "9866066673",
    phoneHref: "tel:+919866066673",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.671000!2d78.368000!3d17.440000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzI0LjAiTiA3OMKwMjInMDQuOCJF!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin",
    mapLink: "https://maps.google.com/?q=AIG+Hospital,+Gachibowli,+Hyderabad",
  },
  {
    id: "dilsukhnagar",
    name: "Dilsukhnagar",
    tag: "Dine-In",
    area: "Dilsukhnagar, Hyderabad",
    addressLines: ["Main Road, Dilsukhnagar,", "Hyderabad, Telangana 500060"],
    phone: "9866066673",
    phoneHref: "tel:+919866066673",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.212000!2d78.528000!3d17.368000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIyJzA0LjgiTiA3OMKwMzEnNDAuOCJF!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin",
    mapLink: "https://maps.google.com/?q=Dilsukhnagar,+Hyderabad,+Telangana",
  },
];
