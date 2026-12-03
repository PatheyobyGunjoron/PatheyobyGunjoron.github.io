// শুধু পাবলিক তথ্য। service_role key কখনো এখানে দেবেন না।
window.PATHEYO={
  SITE_URL:"https://patheyo.gunjoron.com",
  GITHUB_REPO:"PatheyobyGunjoron/PatheyobyGunjoron.github.io", // GitHub Releases থেকে ভার্সন ও ডাউনলোড সংখ্যা আসে
  APP_PACKAGE:"com.gunjoron.patheyo",   // অ্যাপের package নাম — "অ্যাপ আপডেট করুন" অ্যাপের নিজের আপডেটার খোলে
  APP_SCHEME:"patheyo", // অ্যাপের ডিপ-লিংক স্কিম (patheyo://update)
  SOCIAL:{facebook:"https://www.facebook.com/gonjoron",instagram:"",youtube:"https://www.youtube.com/@GunjoronStudio"}, // খালি রাখলে সেই আইকন দেখাবে না
  CONTACT_EMAIL:"", // ঐচ্ছিক: সাপোর্ট ইমেইল দিলে যোগাযোগ পেজে দেখাবে (যেমন "support@example.com")

  // স্ক্রিনশট: screenshots/ ফোল্ডারে Dark-1..30 ও Light-1..30 (PNG/JPG/JPEG/WEBP/GIF)
  SHOTS_DIR:"screenshots",
  HERO_SHOTS:[1,4,7],            // হিরোর তিনটি ফোনে কোন নম্বরের ছবি
  SHOT_CAPTIONS:{14:["হোম স্ক্রিন উইজেট","ক্লাসিক, মিনিমাল ও এসেনশিয়াল — হোম স্ক্রিনেই নামাজের সময়"],15:["উইজেট হাব","থিম ও ডিজাইন নিজের মতো বেছে নিন"],16:["যাকাত ক্যালকুলেটর","সোনা, রুপা, নগদ ও ব্যবসার হিসাব"]},              // গ্যালারির ক্যাপশন বদলাতে: {4:["কুরআন","সূরা ও পারার তালিকা"], 14:["নতুন স্ক্রিন","ছোট বিবরণ"]}

  // হোমের "আজকের নামাজের সময়" অ্যাপের হুবহু একই উৎস ও হিসাবে চলে (assets/app-sync.js):
  // হিজরি তারিখ = aladhan + Firebase prayer_config (hijri_adjustment / hijri_override) — Firebase-এ বদলালেই ওয়েবসাইটেও বদলায়;
  // নামাজ = বাংলাদেশে ইসলামিক ফাউন্ডেশনের সূচি, বাইরে aladhan; মাযহাব হানাফি; মাগরিবে +৩ মিনিট।

  // দান (ডোনেশন): অ্যাপের পেমেন্ট সার্ভার (server/payments, Vercel) — বিকাশ · নগদ · রকেট · ব্যাংক। খালি রাখলে দানের বাটন "শীঘ্রই" দেখায়।
  PAY_API_URL:"https://patheyo-pay-delta.vercel.app",

  SUPABASE_URL:"https://zullugdawmkajmzxwrwx.supabase.co",       // সক্রিয় ব্যবহারকারী, ডাউনলোড গণনা, যোগাযোগ বার্তা ও অ্যাডমিন প্যানেলের জন্য
  SUPABASE_ANON_KEY:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp1bGx1Z2Rhd21rYWptenh3cnd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzNjIyOTQsImV4cCI6MjEwNjkzODI5NH0.CUrhF4YHcVuxgvvXeSbY2SExI2rbiTdHiIgynPIBZmc"
};
