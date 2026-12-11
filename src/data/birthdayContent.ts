/**
 * ============================================================================
 * ঊর্মির জন্মদিনের ওয়েবসাইট — ছবি ও অডিও পরিবর্তন করার জায়গা
 * ============================================================================
 * গুগল ড্রাইভ (Google Drive) থেকে ছবি বা অডিও লোড করতে:
 * 1. Google Drive এ ছবি বা MP3 ফাইল আপলোড করে Share -> "Anyone with the link"
 *    (Viewer) সিলেক্ট করে লিংক কপি করুন।
 *    উদাহরণ: "https://drive.google.com/file/d/1AbCdEfG.../view?usp=sharing"
 * 2. সরাসরি ওই পুরো লিংকটাই নিচের `heroImageSrc`, `journeyFeaturedImageSrc`,
 *    `POLAROID_MEMORIES` এর `imageSrc` অথবা `customAudioUrl` এ বসিয়ে দিন।
 *    কোড নিজে থেকেই গুগল ড্রাইভের লিংকটিকে সরাসরি ইমেজ/অডিও ফরম্যাটে রূপান্তর করে নেবে।
 * ============================================================================
 */

export interface TimelineMilestone {
  id: string;
  indexLabel: string;
  dateBn: string;
  titleBn: string;
  descriptionBn: string;
  locationBn: string;
}

export interface PolaroidMemory {
  id: string;
  imageSrc: string;
  imageAlt: string;
  dateBn: string;
  captionBn: string;
  storyBn: string;
  tiltClass: string;
}

export const SITE_CONFIG = {
  recipientNameBn: 'ঊর্মি',
  recipientNameEn: 'Urmy',
  turningAge: 22,
  turningAgeBn: '২২',
  // জন্মদিনের তারিখ: ৩ জানুয়ারী ২০২৭ (স্থানীয় সময় রাত ১২:০০)
  birthdayIso: '2027-01-03T00:00:00',
  birthdayDisplayBn: '৩ জানুয়ারী ২০২৭',
  birthdayDisplayEn: 'January 3, 2027',
  // সম্পর্কের শুরুর তারিখ: ১৫ অক্টোবর ২০২৬
  relationshipStartIso: '2026-10-15T00:00:00',
  relationshipStartDisplayBn: '১৫ অক্টোবর ২০২৬',
  relationshipStartDisplayEn: 'October 15, 2026',

  // Google Drive থেকে MP3 গানের Share লিংক এখানে দিন (খালি রাখলে বিল্ট-ইন মিউজিক বাজবে)
  customAudioUrl: '',

  // হিরো সেকশনের ছবি (Google Drive এর Share লিংক সরাসরি বসাতে পারেন)
  heroImageSrc: '/src/assets/images/hero_urmi_roses_1796674640560.jpg',
  heroImageAlt: 'ঊর্মির জন্য গোলাপি গোলাপ ও সকালের মিষ্টি রোদ',

  // গল্প সেকশনের প্রধান ছবি (Google Drive এর Share লিংক সরাসরি বসাতে পারেন)
  journeyFeaturedImageSrc: '/src/assets/images/memory_first_meet_1796674640362.jpg',
  journeyFeaturedImageAlt: '১৫ অক্টোবর ২০২৬ এর প্রথম কফি আড্ডার স্মৃতি',
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'start',
    indexLabel: '০১.',
    dateBn: '১৫ অক্টোবর ২০২৬',
    titleBn: 'আমাদের পথচলার শুরু',
    descriptionBn:
      'এই দিনেই আমাদের গল্পের প্রথম পাতা লেখা হয়েছিল। সাধারণ একটা দিন হঠাৎ করেই আমার জীবনের সবচেয়ে সুন্দর অধ্যায়ে বদলে গেল।',
    locationBn: 'প্রথম প্রতিশ্রুতি',
  },
  {
    id: 'first-meet',
    indexLabel: '০২.',
    dateBn: '০৯ নভেম্বর ২০২৬',
    titleBn: 'আমাদের প্রথম দেখা',
    descriptionBn:
      'অবশেষে অপেক্ষার অবসান ঘটিয়ে সামনাসামনি প্রথম দেখা। প্রথম মুহূর্তের সেই লাজুক হাসি আর মুগ্ধতা আজও চোখের সামনে ভাসে।',
    locationBn: 'প্রথম সাক্ষাৎ',
  },
  {
    id: 'december-moments',
    indexLabel: '০৩.',
    dateBn: '০৮ ডিসেম্বর ২০২৬',
    titleBn: 'শীতের বিকেল ও প্রিয় মুহূর্ত',
    descriptionBn:
      'ডিসেম্বরের মিষ্টি বিকেলে একসাথে কাটানো কিছু অবিস্মরণীয় সময়। তোমার পাশে থাকলে শীতের বিকেলও যেন উষ্ণ হয়ে ওঠে।',
    locationBn: 'একসাথে কাটানো দিন',
  },
  {
    id: 'birthday',
    indexLabel: '০৪.',
    dateBn: '৩ জানুয়ারী ২০২৭',
    titleBn: 'ঊর্মির ২২তম জন্মদিন',
    descriptionBn:
      'একসাথে থাকা আমাদের প্রথম জন্মদিন উদযাপন। তোমার ২২তম বছরে পা রাখার প্রতিটি মুহূর্ত হোক ভালোবাসা আর আলোয় ভরা।',
    locationBn: 'নতুন বছরের প্রথম আলো',
  },
];

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'mem-1',
    imageSrc:
      'https://drive.google.com/file/d/1yascjMJAbMAH69XuYFnE5Jl4QjM_DQvJ/view?usp=drivesdk',
    imageAlt: '৯ নভেম্বর ২০২৬ আমাদের প্রথম দেখার স্মৃতি',
    dateBn: '০৯ নভেম্বর ২০২৬',
    captionBn: 'প্রথম দেখার সেই জাদুকরী মুহূর্ত',
    storyBn:
      '৯ নভেম্বর ২০২৬—যেদিন প্রথমবার সামনাসামনি তোমাকে দেখলাম। বুকের ভেতর অদ্ভুত এক ভালোলাগা আর চোখের সামনে আমার সবচেয়ে প্রিয় মানুষটা।',
    tiltClass: '-rotate-2',
  },
  {
    id: 'mem-2',
    imageSrc:
      'https://drive.google.com/file/d/1dxfGDYEGiu3-4ofmmtvtagDPuOqbv4yj/view?usp=drivesdk',
    imageAlt: '৯ নভেম্বর ২০২৬ একসাথে কাটানো সুন্দর সময়',
    dateBn: '০৯ নভেম্বর ২০২৬',
    captionBn: 'তোমার হাসিতে থেমে যাওয়া বিকেল',
    storyBn:
      'প্রথম দেখার দিনেই মনে হয়েছিল যেন কত চেনা তুমি। ছোট ছোট কথা, তোমার মিষ্টি হাসি আর সময় ভুলে যাওয়ার মতো এক সুন্দর বিকেল।',
    tiltClass: 'rotate-1',
  },
  {
    id: 'mem-3',
    imageSrc:
      'https://drive.google.com/file/d/1Rs7clBt3kMmzKFwa4Bqb8lS29UfIIECU/view?usp=drivesdk',
    imageAlt: '৮ ডিসেম্বর ২০২৬ শীতের বিকেলের স্মৃতি',
    dateBn: '০৮ ডিসেম্বর ২০২৬',
    captionBn: 'ডিসেম্বরের মিষ্টি রোদে একসাথে',
    storyBn:
      '৮ ডিসেম্বরের এই দিনটি হৃদয়ের খুব কাছের। শীতের হালকা হাওয়ায় পাশে হাঁটা আর ফ্রেমে বন্দী আমাদের আরেকটি প্রিয় গল্প।',
    tiltClass: '-rotate-1',
  },
  {
    id: 'mem-4',
    imageSrc:
      'https://drive.google.com/file/d/1HsQntYhleI5ZaoEKSfZdo4oh36Q0c61X/view?usp=drivesdk',
    imageAlt: '৮ ডিসেম্বর ২০২৬ ভালোবাসার প্রিয় ফ্রেম',
    dateBn: '০৮ ডিসেম্বর ২০২৬',
    captionBn: 'আমার সবসময়ের প্রিয় ফ্রেম',
    storyBn:
      'কিছু মুহূর্ত কখনো পুরোনো হয় না—প্রতিবার এই ছবির দিকে তাকালে ঠিক সেই দিনের মতোই মনটা ভালো হয়ে যায়, ঊর্মি।',
    tiltClass: 'rotate-2',
  },
];

export const CAKE_WISH_CONTENT = {
  buttonBlowBn: 'মোমবাতি নেভাও ও উইশ করো',
  buttonRelightBn: 'আবার মোমবাতি জ্বালাও',
  revealedTitleBn: 'শুভ ২২তম জন্মদিন, ঊর্মি!',
  revealedNoteBn:
    'চোখ বন্ধ করে যা চেয়েছো, প্রার্থনা করি তোমার জীবনের প্রতিটি স্বপ্ন পূরণ হোক। ২২ বছরের এই নতুন অধ্যায়ে তোমার প্রতিটি সকাল শুরু হোক প্রশান্তি নিয়ে, আর প্রতিটি সন্ধ্যা কাটুক হাসিতে। আমি সবসময় তোমার পাশে আছি।',
};

// ভালোবাসার চিঠির লেখা ও প্রেরকের নাম এখান থেকে পরিবর্তন করুন
export const LOVE_LETTER_CONTENT = {
  envelopeTitleBn: 'ঊর্মির জন্য',
  envelopeSubtitleBn: 'একটি বিশেষ জন্মদিনের চিঠি · ৩ জানুয়ারী ২০২৭',
  salutationBn: 'প্রিয়তম ঊর্মি,',
  paragraphsBn: [
    'আজকের এই বিশেষ দিনে তোমাকে কীভাবে শুভেচ্ছা জানাবো, ভাবতে গিয়ে দেখি শব্দগুলো যেন কম পড়ে যাচ্ছে। ১৫ অক্টোবর ২০২৬ থেকে আমাদের পথচলা শুরু—হয়তো ক্যালেন্ডারের পাতায় সময়টা খুব দীর্ঘ নয়, কিন্তু আমার হৃদয়ে তোমার উপস্থিতি আজ পুরো পৃথিবীর সমান।',
    'তুমি আমার জীবনের সেই মিষ্টি সকাল, যা সমস্ত ক্লান্তি দূর করে দেয়। তোমার ছোট্ট হাসি, অভিমান, আর আমার প্রতিটি কথায় মন দিয়ে সাড়া দেওয়া—সবকিছুই আমাকে নতুন করে ভালোবাসতে শেখায়।',
    '৩ জানুয়ারী ২০২৭—তুমি জীবনের ২২তম বছরে পা রাখছো। আমার একটাই চাওয়া, তোমার এই নতুন বয়স যেন তোমাকে অফুরন্ত সুখ, সুস্থতা আর সাফল্য এনে দেয়। জীবনে যত ঝড়ই আসুক, আমার হাতটা তোমার হাতের ওপর সবসময় শক্ত হয়েই থাকবে।',
    'শুভ ২২তম জন্মদিন, আমার ভালোবাসা। ভালো থেকো, আনন্দে থেকো, আর সারাজীবন এভাবেই আমার পাশে থেকো।',
  ],
  closingBn: 'চিরকাল শুধু তোমারই,',
  // এখানে নিচে আপনার নিজের নাম লিখে দিন
  signatureBn: 'তোমার ভালোবাসার মানুষ',
};
