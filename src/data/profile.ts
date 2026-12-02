// ============================================================
//  EDIT THIS FILE to change everything on the website.
//
//  Every text has two languages:  { lo: "ພາສາລາວ", en: "English" }
//
//  Photos: copy image files into the /public folder, then write
//  the path here. Example: file public/profile.jpg  ->  "/profile.jpg"
// ============================================================

import type { Text } from "@/components/language";

export type IconName =
  | "facebook"
  | "messenger"
  | "tiktok"
  | "instagram"
  | "whatsapp"
  | "phone";

export type SocialLink = {
  label: string;
  /** Small text under the label */
  note?: Text;
  url: string;
  icon: IconName;
};

export const profile = {
  name: {
    lo: "ຕະວັນ ພົມມະແສງ", // ⚠️ please check the Lao spelling of her name
    en: "Tavanh Phommasaeng",
  },
  tagline: {
    lo: "ໃຊ້ຊີວິດແບບງ່າຍໆ ຍິ້ມໃຫ້ຫຼາຍໆ ✨",
    en: "Living simply, smiling often ✨",
  },
  location: { lo: "ປະເທດລາວ", en: "Laos" },

  // Profile photo, e.g. "/profile.jpg". Leave "" to show her initials.
  photo: "",
  // Cover photo, e.g. "/cover.jpg". Leave "" for a soft gradient.
  cover: "",

  about: [
    {
      lo: "ສະບາຍດີ! 🙏 ຂ້ອຍຊື່ຕະວັນ. ຍິນດີຕ້ອນຮັບສູ່ເວັບໄຊສ່ວນຕົວຂອງຂ້ອຍ.",
      en: "Sabaidee! 🙏 I'm Tavanh. Welcome to my personal website.",
    },
    {
      lo: "ຢູ່ນີ້ເຈົ້າຈະໄດ້ເຫັນຊ່ວງເວລາດີໆ ແລະ ຊ່ອງທາງຕິດຕໍ່ຂ້ອຍ. ຕິດຕາມ Facebook ຂອງຂ້ອຍເພື່ອເບິ່ງຮູບ ແລະ ຂ່າວສານລ່າສຸດ, ແລະ ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍໄດ້ຕະຫຼອດເວລາເດີ້.",
      en: "Here you can find my favourite moments and the best ways to reach me. Follow me on Facebook for my latest photos and updates, and feel free to send me a message anytime.",
    },
  ] as Text[],

  // Small tags shown under the bio, e.g. hobbies or interests.
  tags: [
    { lo: "ລາວ 🇱🇦", en: "Laos 🇱🇦" },
    { lo: "ຖ່າຍຮູບ", en: "Photos" },
    { lo: "ທ່ອງທ່ຽວ", en: "Travel" },
    { lo: "ອາລົມດີ", en: "Good vibes" },
  ] as Text[],

  // Buttons. Delete a block to remove it; un-comment (remove //) to add one.
  links: [
    {
      label: "Facebook",
      note: {
        lo: "facebook.com/tavanh.phommasaeng",
        en: "facebook.com/tavanh.phommasaeng",
      },
      url: "https://www.facebook.com/tavanh.phommasaeng",
      icon: "facebook",
    },
    {
      label: "Messenger",
      note: { lo: "ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍ", en: "Send me a message" },
      url: "https://m.me/tavanh.phommasaeng",
      icon: "messenger",
    },
    // { label: "TikTok", note: { lo: "@username", en: "@username" }, url: "https://www.tiktok.com/@username", icon: "tiktok" },
    // { label: "Instagram", note: { lo: "@username", en: "@username" }, url: "https://www.instagram.com/username", icon: "instagram" },
    // { label: "WhatsApp", note: { lo: "+856 20 XXX XXXX", en: "+856 20 XXX XXXX" }, url: "https://wa.me/85620XXXXXXX", icon: "whatsapp" },
  ] as SocialLink[],

  // Photo gallery. Copy photos into public/gallery/ and list them here.
  // If this list is empty, placeholder boxes are shown instead.
  gallery: [
    // "/gallery/1.jpg",
    // "/gallery/2.jpg",
    // "/gallery/3.jpg",
    // "/gallery/4.jpg",
    // "/gallery/5.jpg",
    // "/gallery/6.jpg",
  ] as string[],
};

// Fixed words used on the page (buttons, headings).
export const ui = {
  followFacebook: { lo: "ຕິດຕາມທາງ Facebook", en: "Follow on Facebook" },
  messageMe: { lo: "ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍ", en: "Message me" },
  aboutMe: { lo: "ກ່ຽວກັບຂ້ອຍ", en: "About me" },
  findMe: { lo: "ຊ່ອງທາງຕິດຕາມຂ້ອຍ", en: "Find me online" },
  moments: { lo: "ຊ່ວງເວລາດີໆ", en: "Moments" },
  photo: { lo: "ຮູບ", en: "Photo" },
  seeMore: { lo: "ເບິ່ງຮູບເພີ່ມເຕີມທີ່", en: "See more photos on" },
  myFacebook: { lo: "Facebook ຂອງຂ້ອຍ", en: "my Facebook" },
  stayConnected: { lo: "ມາຕິດຕໍ່ກັນໄວ້ເດີ້ 💕", en: "Let's stay connected 💕" },
  stayConnectedText: {
    lo: "ຕິດຕາມ Facebook ຂອງຂ້ອຍ ເພື່ອເບິ່ງຮູບພາບ, ເລື່ອງລາວ ແລະ ຂ່າວສານລ່າສຸດ.",
    en: "Follow me on Facebook for my latest photos, stories and updates.",
  },
  visitFacebook: { lo: "ໄປທີ່ Facebook ຂອງຂ້ອຍ", en: "Visit my Facebook" },
  madeWith: { lo: "ສ້າງດ້ວຍ", en: "Made with" },
} satisfies Record<string, Text>;
