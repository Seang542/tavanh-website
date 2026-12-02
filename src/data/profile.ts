// ============================================================
//  EDIT THIS FILE to change everything on the website.
//
//  Every text has two languages:  { lo: "ພາສາລາວ", en: "English" }
//
//  Photos: copy image files into the /public folder, then write
//  the path here. Example: file public/profile.jpg  ->  "/profile.jpg"
// ============================================================

import type { Text } from "@/components/language";
import type { Photo } from "@/components/gallery";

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
    lo: "ຕາວັນ ພົມມະແສງ", // ⚠️ please check the Lao spelling of her surname
    en: "Tavanh Phommaseng",
  },
  tagline: {
    lo: "ນັກສ້າງເນື້ອຫາ ✨ ໃຊ້ຊີວິດແບບງ່າຍໆ ຍິ້ມໃຫ້ຫຼາຍໆ",
    en: "Digital creator ✨ Living simply, smiling often",
  },
  location: { lo: "ນະຄອນຫຼວງວຽງຈັນ, ລາວ", en: "Vientiane, Laos" },

  // Profile photo, e.g. "/profile.jpg". Leave "" to show her initials.
  photo: "/Image/profile.jpg",
  // Cover photo, e.g. "/cover.jpg". Leave "" for a soft gradient.
  cover: "/Image/background.jpg",

  about: [
    {
      lo: "ສະບາຍດີ! 🙏 ຂ້ອຍຊື່ ຕາວັນ — ຍິນດີຕ້ອນຮັບສູ່ພື້ນທີ່ນ້ອຍໆຂອງຂ້ອຍເດີ້ 💕",
      en: "Sabaidee! 🙏 I'm Tavanh — welcome to my little corner of the internet 💕",
    },
    {
      lo: "ຂ້ອຍເປັນຄົນວຽງຈັນ ເປັນຄົນງ່າຍໆ ອາລົມດີ ມັກຖ່າຍຮູບ ແລະ ມັກແບ່ງປັນເລື່ອງລາວດີໆໃນແຕ່ລະມື້ 📸",
      en: "I'm from Vientiane — easygoing, cheerful, and I love taking photos and sharing the good moments of every day 📸",
    },
    {
      lo: "ຂອບໃຈທີ່ແວະມາຢ້ຽມຢາມເດີ້ 💕 ຢາກລົມກັນ ທັກມາທາງ Facebook ຫຼື Instagram ໄດ້ເລີຍ 😊",
      en: "Thanks for stopping by 💕 Want to chat? Just message me on Facebook or Instagram 😊",
    },
  ] as Text[],

  // Small tags shown under the bio, e.g. hobbies or interests.
  // (Flag emoji like 🇱🇦 show as letters on Windows, so they are avoided here.)
  tags: [
    { lo: "📍 ວຽງຈັນ", en: "📍 Vientiane" },
    { lo: "✨ ນັກສ້າງເນື້ອຫາ", en: "✨ Digital creator" },
    { lo: "📚 ພາສາຕ່າງປະເທດ", en: "📚 Foreign languages" },
    { lo: "📸 ຖ່າຍຮູບ", en: "📸 Photos" },
    { lo: "👨‍👩‍👧 ຄອບຄົວ ແລະ ໝູ່ເພື່ອນ", en: "👨‍👩‍👧 Family & friends" },
    { lo: "😊 ອາລົມດີ", en: "😊 Good vibes" },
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
    {
      label: "Instagram",
      note: { lo: "@K_Tavanh1107", en: "@K_Tavanh1107" },
      url: "https://www.instagram.com/K_Tavanh1107",
      icon: "instagram",
    },
    // { label: "TikTok", note: { lo: "@username", en: "@username" }, url: "https://www.tiktok.com/@username", icon: "tiktok" },
    // { label: "WhatsApp", note: { lo: "+856 20 XXX XXXX", en: "+856 20 XXX XXXX" }, url: "https://wa.me/85620XXXXXXX", icon: "whatsapp" },
  ] as SocialLink[],

  // Photo gallery. Copy photos into public/Image/ and list them here.
  //   w, h    = size of the photo in pixels
  //   caption = small text on the photo (optional)
  //   focus   = which part to keep in the small tile, e.g. "50% 80%" (optional)
  // If this list is empty, placeholder boxes are shown instead.
  gallery: [
    {
      src: "/Image/1.jpg", w: 1770, h: 2048,
      caption: { lo: "ວັນຮັບປະລິນຍາ 🎓", en: "Graduation day 🎓" },
    },
    {
      src: "/Image/3.jpg", w: 1242, h: 1759,
      caption: { lo: "ຄຣິສມາສກັບໝູ່ໆ 🎄", en: "Christmas with friends 🎄" },
    },
    {
      src: "/Image/5.jpg", w: 1536, h: 2048,
      caption: { lo: "ໃບປະກາດ ແລະ ດອກກຸຫຼາບ 🌹", en: "Diploma & a rose 🌹" },
    },
    {
      src: "/Image/4.jpg", w: 2048, h: 1536,
      caption: { lo: "ຮຽນຈົບພ້ອມກັນ 💙", en: "Graduating together 💙" },
    },
    {
      src: "/Image/6.jpg", w: 1522, h: 2048,
      caption: { lo: "ໄປວັດ 🙏", en: "At the temple 🙏" },
    },
    {
      src: "/Image/2.jpg", w: 1518, h: 2048,
      caption: { lo: "ຮຸ່ນປີ 2026 ✨", en: "Class of 2026 ✨" },
    },
  ] as Photo[],
};

// Fixed words used on the page (buttons, headings).
export const ui = {
  followFacebook: { lo: "ຕິດຕາມທາງ Facebook", en: "Follow on Facebook" },
  messageMe: { lo: "ສົ່ງຂໍ້ຄວາມຫາຂ້ອຍ", en: "Message me" },
  sendLove: { lo: "ສົ່ງຄວາມຮັກ", en: "Send love" },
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
