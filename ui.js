export const labels = {
  library: ["Exercise Library", "مكتبة التمارين"], saved: ["Saved", "المحفوظات"],
  map: ["Muscle Map", "خريطة العضلات"], search: ["Search exercises", "ابحث عن تمرين"],
  results: ["Search results", "نتائج البحث"], clear: ["Clear search", "مسح البحث"],
  frontView: ["Front", "أمام"], backView: ["Back", "خلف"],
  grid: ["Grid view", "عرض شبكي"], list: ["List view", "عرض قائمة"],
  light: ["Light mode", "وضع النهار"], dark: ["Dark mode", "وضع الليل"],
  next: ["Next video", "الفيديو التالي"], previous: ["Previous video", "الفيديو السابق"],
  close: ["Close", "إغلاق"], top: ["Back to top", "إلى الأعلى"],
  none: ["No matching exercises", "لا توجد تمارين مطابقة"],
  noSaved: ["No saved exercises yet", "لم تحفظ أي تمرين بعد"],
  reset: ["Reset filters", "إلغاء التصفية"], retry: ["Open video directly", "فتح الفيديو مباشرة"],
  play: ["Play", "تشغيل"], save: ["Save", "حفظ"], remove: ["Remove from saved", "إزالة من المحفوظات"],
  chest: ["Chest", "الصدر"], back: ["Back", "الظهر"], shoulders: ["Shoulders", "الأكتاف"],
  core: ["Core", "البطن"], arms: ["Arms", "الذراعان"], legs: ["Legs", "الساقان"],
  all: ["All", "الكل"], upper: ["Upper Chest", "أعلى الصدر"], middle: ["Middle Chest", "منتصف الصدر"],
  lower: ["Lower Chest", "أسفل الصدر"], "middle-back": ["Middle Back", "منتصف الظهر"],
  lats: ["Lats", "الظهرية العريضة"], "lower-back": ["Lower Back", "أسفل الظهر"],
  front: ["Front Delts", "الكتف الأمامي"], side: ["Side Delts", "الكتف الجانبي"], rear: ["Rear Delts", "الكتف الخلفي"],
  biceps: ["Biceps", "بايسبس"], triceps: ["Triceps", "ترايسبس"], forearms: ["Forearms", "السواعد"],
  abs: ["Abs", "المستقيمة البطنية"], obliques: ["Obliques", "العضلات المائلة"],
  quads: ["Quads", "الفخذ الأمامي"], hamstrings: ["Hamstrings", "الفخذ الخلفي"], calves: ["Calves", "السمانة"],
  equipment: ["Equipment", "المعدات"], barbell: ["Barbell", "بار"], dumbbells: ["Dumbbell", "دمبل"],
  machine: ["Machine", "جهاز"], cable: ["Cable", "كابل"], bench: ["Bench", "مقعد"],
  plates: ["Weight plate", "قرص وزن"], roller: ["Wrist roller", "أسطوانة المعصم"],
  bodyweight: ["Bodyweight", "وزن الجسم"],
};

const paths = {
  library: '<path d="m6 6 12 12M4 11l-2-2 7-7 2 2m2 16 2 2 7-7-2-2M3 6l-1-1 3-3 1 1m12 18 1 1 3-3-1-1M6 13l7-7m-2 12 7-7"/>',
  save: '<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4z"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  globe: '<circle cx="12" cy="12" r="9.7"/><ellipse cx="12" cy="12" rx="4.4" ry="9.7"/><path d="M2 12h20"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6m12.8-12.8L20 4"/>',
  dark: '<path d="M20.7 14A9.1 9.1 0 1 1 10 3.3 8 8 0 0 0 20.7 14Z"/>',
  focus: '<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="8.5" r="2.3"/><path d="M7.5 17c0-5 9-5 9 0"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  sliders: '<circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="17" r="2.5"/><path d="M3 7h2.5m5 0H21M3 17h10.5m5 0H21"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.8" r=".5"/>',
  play: '<path d="M6 4a1 1 0 0 1 1.6-.9l13 8a1 1 0 0 1 0 1.8l-13 8A1 1 0 0 1 6 20z" fill="currentColor" stroke="none"/>',
  previous: '<path d="m15 6-6 6 6 6"/>', next: '<path d="m9 6 6 6-6 6"/>',
  up: '<path d="m5 11 7-7 7 7M12 5v15"/>', down: '<path d="m6 9 6 6 6-6"/>',
};

export function icon(name) {
  return `<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${paths[name]}</svg>`;
}
