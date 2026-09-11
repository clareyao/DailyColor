/* ============================================================
   Daily Color — outfit look data
   ============================================================
   This file is the ONLY thing you need to touch to add a new
   hand-drawn outfit card. It has no dependency on the rest of
   the app other than the element codes used inside BRAND_PALETTE.

   TO ADD A NEW LOOK:
   1. Drop the image file into images/ (e.g. images/look10.jpg).
      Any aspect ratio works — the app never crops these, it just
      fits the whole figure into the frame.
   2. If the outfit uses colors not already listed in BRAND_PALETTE
      below, add them (English name, Chinese name, hex, and the
      id of the closest of the app's 48 master colors — "near" —
      used only to plug the color into the five-element matching;
      see COLOR_DATABASE in index.html for the 48 ids/colors).
   3. Add one entry to the LOOK_CARDS array at the bottom with:
        id      - unique string, e.g. 'look10'
        img     - path to the image, e.g. 'images/look10.jpg'
        title   - short outfit name shown on the card
        desc    - one-sentence description
        colors  - array of BRAND_PALETTE keys used in the outfit
        warmth  - which temperature bands this outfit suits:
                  'cold' (寒冷, roughly <14°C), 'cool' (涼爽, ~14-21°C),
                  'mild' (舒適, ~21-27°C), 'hot' (炎熱, >27°C).
                  Pick every band the garment weight works for,
                  e.g. a thin blouse -> ['mild','hot'], a wool
                  coat -> ['cold','cool'].
   That's it — no other file needs to change.
   ============================================================ */

const BRAND_PALETTE = {
  PressedRose:   { en:'Pressed Rose',    zh:'壓縮玫瑰紅/乾燥玫瑰', hex:'#D79B9B', near:'c07' },
  Sharkskin:     { en:'Sharkskin',       zh:'鯊魚灰',       hex:'#838488', near:'c47' },
  Blueberry:     { en:'Blueberry',       zh:'藍莓色',       hex:'#2C3240', near:'c16' },
  Soybean:       { en:'Soybean',         zh:'黃豆',         hex:'#D2C29E', near:'c43' },
  Bluestone:     { en:'Bluestone',       zh:'青石藍',       hex:'#5A768B', near:'c19' },
  Fiesta:        { en:'Fiesta',          zh:'狂歡節',       hex:'#DE4933', near:'c01' },
  TawnyPort:     { en:'Tawny Port',      zh:'陳年波特酒褐', hex:'#6F3241', near:'c04' },
  CremeDePeche:  { en:'Crème de Pêche',  zh:'奶油甜桃',     hex:'#F6D6C7', near:'c09' },
  Grapeade:      { en:'Grapeade',        zh:'葡萄汁紫',     hex:'#86667B', near:'c15' },
  MellowRose:    { en:'Mellow Rose',     zh:'柔粉色',       hex:'#DEA9A3', near:'c07' },
  OrangeTiger:   { en:'Orange Tiger',    zh:'虎橘',         hex:'#FA6815', near:'c38' },
  WarmTaupe:     { en:'Warm Taupe',      zh:'暖灰褐',       hex:'#AF9483', near:'c47' },
  AlmostMauve:   { en:'Almost Mauve',    zh:'淡淡淺紫',     hex:'#E7DCDA', near:'c10' },
  SweetCorn:     { en:'Sweet Corn',      zh:'甜玉米',       hex:'#F4EED8', near:'c45' },
  Eden:          { en:'Eden',            zh:'伊甸園綠',     hex:'#2C533E', near:'c27' },
  BrownGranite:  { en:'Brown Granite',   zh:'花崗岩褐',     hex:'#605551', near:'c48' },
  Turmeric:      { en:'Turmeric',        zh:'薑黃',         hex:'#FF8410', near:'c37' },
  AspenGold:     { en:'Aspen Gold',      zh:'山楊金',       hex:'#FFD859', near:'c35' },
  NavyPeony:     { en:'Navy Peony',      zh:'深牡丹藍',     hex:'#3A486B', near:'c17' },
  PinkPeacock:   { en:'Pink Peacock',    zh:'粉紅孔雀',     hex:'#C62068', near:'c05' },
  GrapeCompote:  { en:'Grape Compote',   zh:'葡萄醬',       hex:'#6B5675', near:'c15' },
  BalletSlipper: { en:'Ballet Slipper',  zh:'芭蕾舞鞋粉紅', hex:'#ECCED6', near:'c10' },
  SpringCrocus:  { en:'Spring Crocus',   zh:'番紅花紫',     hex:'#BC6CA9', near:'c12' },
  ChicoryCoffee: { en:'Chicory Coffee',  zh:'菊苣咖啡',     hex:'#4B342E', near:'c41' },
  Toast:         { en:'Toast',           zh:'焦吐司色',     hex:'#CD9878', near:'c08' },
  AntiqueMoss:   { en:'Antique Moss',    zh:'古舊苔綠',     hex:'#C0A220', near:'c31' },
  RockyRoad:     { en:'Rocky Road',      zh:'石板路褐',     hex:'#5B3E36', near:'c41' },
  LittleBoyBlue: { en:'Little Boy Blue', zh:'小男孩藍',     hex:'#789DBA', near:'c21' },
  Grenadine:     { en:'Grenadine',       zh:'石榴紅',       hex:'#E13C4A', near:'c01' },
  SargassoSea:   { en:'Sargasso Sea',    zh:'藻海藍',       hex:'#3D4550', near:'c27' },
};

const LOOK_CARDS = [
  { id:'look01', img:'images/look01.jpg', title:'暖粉大衣 × 灰藍針織', desc:'壓縮玫瑰紅大衣、灰藍毛衣、深藍牛仔褲，暖中帶穩的日常款。', colors:['PressedRose','Sharkskin','Blueberry','Soybean'], warmth:['cold','cool'] },
  { id:'look02', img:'images/look02.jpg', title:'青石藍風衣 × 狂歡節紅裙', desc:'風衣外套配上鮮明紅裙，酒褐靴子收尾，率性又有戲。', colors:['Bluestone','Soybean','Fiesta','TawnyPort'], warmth:['cool','mild'] },
  { id:'look03', img:'images/look03.jpg', title:'碎花襯衫 × 玫瑰壓褶裙', desc:'奶油甜桃碎花上衣配壓縮玫瑰紅百褶裙，浪漫柔美。', colors:['CremeDePeche','Grapeade','PressedRose','MellowRose'], warmth:['mild','hot'] },
  { id:'look04', img:'images/look04.jpg', title:'虎橘毛衣 × 格紋長裙', desc:'搶眼的虎橘高領毛衣，配上暖灰調格紋裙，個性又不失溫柔。', colors:['OrangeTiger','WarmTaupe','AlmostMauve','Soybean','SweetCorn'], warmth:['cold','cool'] },
  { id:'look05', img:'images/look05.jpg', title:'鯊魚灰針織外套 × 伊甸園綠洋裝', desc:'長版針織外套疊穿綠色洋裝，知性簡約的秋日層次。', colors:['Sharkskin','Eden','BrownGranite'], warmth:['cool','mild'] },
  { id:'look06', img:'images/look06.jpg', title:'牛仔外套 × 薑黃毛衣', desc:'深牡丹藍牛仔外套配山楊金高領毛衣，率性又暖心。', colors:['Turmeric','AspenGold','NavyPeony'], warmth:['cold','cool'] },
  { id:'look07', img:'images/look07.jpg', title:'桃紅孔雀毛衣 × 印花長裙', desc:'搶眼桃紅上衣配黑絲絨圍巾與碎花裙，party感十足。', colors:['PinkPeacock','GrapeCompote','BalletSlipper','SpringCrocus','ChicoryCoffee'], warmth:['cold','cool'] },
  { id:'look08', img:'images/look08.jpg', title:'藍莓色上衣 × 古舊苔綠格裙', desc:'深藍蝴蝶結上衣配苔綠格紋澎裙，優雅中帶點復古感。', colors:['Blueberry','Toast','AntiqueMoss','RockyRoad'], warmth:['cool','mild'] },
  { id:'look09', img:'images/look09.jpg', title:'甜玉米風衣 × 石榴紅裙', desc:'卡其風衣疊穿藍色針織衫，配石榴紅裙，清爽好搭。', colors:['SweetCorn','LittleBoyBlue','Grenadine','SargassoSea'], warmth:['mild','cool'] },
];
