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

  // -- added along with look10~look24 --
  EveningBlue:    { en:'Evening Blue',    zh:'暮藍',         hex:'#2A293E', near:'c16' },
  GalaxyBlue:     { en:'Galaxy Blue',     zh:'銀河藍',       hex:'#2A4B7C', near:'c17' },
  CherryTomato:   { en:'Cherry Tomato',   zh:'櫻桃番茄紅',   hex:'#E34132', near:'c01' },
  ShadedSpruce:   { en:'Shaded Spruce',   zh:'暗雲杉綠',     hex:'#005960', near:'c25' },
  ClassicBlue:    { en:'Classic Blue',    zh:'經典藍',       hex:'#0F4A82', near:'c17' },
  Lark:           { en:'Lark',            zh:'雲雀',         hex:'#B59A6D', near:'c39' },
  PeachPink:      { en:'Peach Pink',      zh:'蜜桃粉',       hex:'#F99584', near:'c08' },
  NebulasBlue:    { en:'Nebulas Blue',    zh:'星雲藍',       hex:'#2F62A4', near:'c18' },
  AiryBlue:       { en:'Airy Blue',       zh:'空氣藍',       hex:'#97B8DB', near:'c22' },
  FadedDenim:     { en:'Faded Denim',     zh:'褪色丹寧',     hex:'#798EA9', near:'c47' },
  CoconutMilk:    { en:'Coconut Milk',    zh:'椰奶白',       hex:'#F0EDE6', near:'c45' },
  Blossom:        { en:'Blossom',         zh:'花簇粉',       hex:'#EFAFB0', near:'c07' },
  Chive:          { en:'Chive',           zh:'韭菜蔥綠',     hex:'#4C5236', near:'c28' },
  Butterum:       { en:'Butterum',        zh:'奶油蘭姆酒棕', hex:'#C98F67', near:'c39' },
  VanillaCustard: { en:'Vanilla Custard', zh:'香草卡士達',   hex:'#F1E2BB', near:'c44' },
  JesterRed:      { en:'Jester Red',      zh:'小丑紅',       hex:'#982439', near:'c03' },
  Guacamole:      { en:'Guacamole',       zh:'鱷梨綠',       hex:'#7B7B3D', near:'c29' },
  AlmondBuff:     { en:'Almond Buff',     zh:'杏黃色',       hex:'#D3B694', near:'c43' },
  Tofu:           { en:'Tofu',            zh:'豆腐白',       hex:'#EAE6DA', near:'c45' },
  TerrariumMoss:  { en:'Terrarium Moss',  zh:'玻璃盆栽苔綠', hex:'#616247', near:'c28' },
  PottersClay:    { en:"Potter's Clay",   zh:'陶土棕',       hex:'#9E4624', near:'c40' },
  Meerkat:        { en:'Meerkat',         zh:'貓鼬褐',       hex:'#A57046', near:'c39' },
  WarmSand:       { en:'Warm Sand',       zh:'暖柔沙色',     hex:'#C1AA8B', near:'c43' },
  BrilliantWhite: { en:'Brilliant White', zh:'鮮明白',       hex:'#EDF0FF', near:'c45' },
  NavyBlazer:     { en:'Navy Blazer',     zh:'海軍西裝藍',   hex:'#282E3C', near:'c16' },
  Emperador:      { en:'Emperador',       zh:'峰石褐',       hex:'#684833', near:'c42' },
  CeylonYellow:   { en:'Ceylon Yellow',   zh:'錫蘭黃',       hex:'#D3AB32', near:'c32' },
  Rutabaga:       { en:'Rutabaga',        zh:'蕪菁甘藍',     hex:'#EDE3C0', near:'c44' },
  Paloma:         { en:'Paloma',          zh:'鴿子灰',       hex:'#A09C9B', near:'c47' },
  Greenery:       { en:'Greenery',        zh:'草木綠',       hex:'#88B04D', near:'c29' },
  Sunlight:       { en:'Sunlight',        zh:'日光黃',       hex:'#EFD6A0', near:'c34' },
  ImperialPurple: { en:'Imperial Purple', zh:'帝王紫', hex:'#542C5D', near:'c15' },
  Moonbeam: { en:'Moonbeam', zh:'月光白', hex:'#CDC6BD', near:'c46' },
  JetBlack: { en:'Jet Black', zh:'墨黑', hex:'#2D2C2F', near:'c16' },
  UltraViolet: { en:'Ultra Violet', zh:'紫外光', hex:'#5F4B8B', near:'c15' },
  PoppyRed: { en:'Poppy Red', zh:'罌粟紅', hex:'#D34245', near:'c01' },
  GossamerGreen: { en:'Gossamer Green', zh:'薄紗綠', hex:'#AFC5B6', near:'c23' },
  Marsala: { en:'Marsala', zh:'瑪薩拉酒紅', hex:'#964F4C', near:'c02' },
  EstateBlue: { en:'Estate Blue', zh:'莊園藍', hex:'#233658', near:'c16' },
  BachelorButton: { en:'Bachelor Button', zh:'矢車菊藍', hex:'#4ABBD5', near:'c22' },
  LimePunch: { en:'Lime Punch', zh:'萊姆潘趣綠', hex:'#C9DE5B', near:'c30' },
  BurnishedLilac: { en:'Burnished Lilac', zh:'煙燻淡紫', hex:'#C5AEB1', near:'c10' },
  MossGray: { en:'Moss Gray', zh:'苔灰綠', hex:'#B5B395', near:'c23' },
  CashmereBlue: { en:'Cashmere Blue', zh:'喀什米爾藍', hex:'#A9BDD0', near:'c21' },
  TobaccoBrown: { en:'Tobacco Brown', zh:'菸草棕', hex:'#8A6048', near:'c42' },
  BurntSienna: { en:'Burnt Sienna', zh:'焦赭紅', hex:'#C0604A', near:'c02' },
  Otter: { en:'Otter', zh:'水獺棕', hex:'#88745F', near:'c42' },
  LilacGray: { en:'Lilac Gray', zh:'丁香灰', hex:'#C2BDC6', near:'c46' },
  DriedHerb: { en:'Dried Herb', zh:'乾燥香草綠', hex:'#8E8453', near:'c28' },
  DarkestSpruce: { en:'Darkest Spruce', zh:'深雲杉綠', hex:'#303D3C', near:'c28' },
  GoldenBrown: { en:'Golden Brown', zh:'金棕', hex:'#B47C38', near:'c39' },
  ChineseRed: { en:'Chinese Red', zh:'中國紅', hex:'#BE2B2E', near:'c02' },
  DustyBlue: { en:'Dusty Blue', zh:'灰霧藍', hex:'#8DAFC3', near:'c21' },
  Peapod: { en:'Peapod', zh:'豌豆綠', hex:'#8BBA7A', near:'c23' },
};

const LOOK_CARDS = [
  { id:'look01', img:'images/look01.jpg', title:'暖粉大衣 × 灰藍針織', desc:'壓縮玫瑰紅大衣、灰藍毛衣、深藍牛仔褲，暖中帶穩的日常款。', colors:['PressedRose','Sharkskin','Blueberry','Soybean'], areas:[0.402,0.186,0.31,0.102], warmth:['cold','cool'] },
  { id:'look02', img:'images/look02.jpg', title:'青石藍風衣 × 狂歡節紅裙', desc:'風衣外套配上鮮明紅裙，酒褐靴子收尾，率性又有戲。', colors:['Bluestone','Soybean','Fiesta','TawnyPort'], areas:[0.309,0.242,0.33,0.119], warmth:['cool','mild'] },
  { id:'look03', img:'images/look03.jpg', title:'碎花襯衫 × 玫瑰壓褶裙', desc:'奶油甜桃碎花上衣配壓縮玫瑰紅百褶裙，浪漫柔美。', colors:['CremeDePeche','Grapeade','PressedRose','MellowRose'], areas:[0.292,0.292,0.616,0.092], warmth:['mild','hot'] },
  { id:'look04', img:'images/look04.jpg', title:'虎橘毛衣 × 格紋長裙', desc:'搶眼的虎橘高領毛衣，配上暖灰調格紋裙，個性又不失溫柔。', colors:['OrangeTiger','WarmTaupe','AlmostMauve','Soybean','SweetCorn'], areas:[0.517,0.294,0.294,0.294,0.19], warmth:['cold','cool'] },
  { id:'look05', img:'images/look05.jpg', title:'鯊魚灰針織外套 × 伊甸園綠洋裝', desc:'長版針織外套疊穿綠色洋裝，知性簡約的秋日層次。', colors:['Sharkskin','Eden','BrownGranite'], areas:[0.398,0.502,0.1], warmth:['cool','mild'] },
  { id:'look06', img:'images/look06.jpg', title:'牛仔外套 × 薑黃毛衣', desc:'深牡丹藍牛仔外套配山楊金高領毛衣，率性又暖心。', colors:['Turmeric','AspenGold','NavyPeony'], areas:[0.093,0.355,0.552], warmth:['cold','cool'] },
  { id:'look07', img:'images/look07.jpg', title:'桃紅孔雀毛衣 × 印花長裙', desc:'搶眼桃紅上衣配黑絲絨圍巾與碎花裙，party感十足。', colors:['PinkPeacock','GrapeCompote','BalletSlipper','SpringCrocus','ChicoryCoffee'], areas:[0.566,0.334,0.334,0.334,0.101], warmth:['cold','cool'] },
  { id:'look08', img:'images/look08.jpg', title:'藍莓色上衣 × 古舊苔綠格裙', desc:'深藍蝴蝶結上衣配苔綠格紋澎裙，優雅中帶點復古感。', colors:['Blueberry','Toast','AntiqueMoss','RockyRoad'], areas:[0.535,0.109,0.182,0.175], warmth:['cool','mild'] },
  { id:'look09', img:'images/look09.jpg', title:'甜玉米風衣 × 石榴紅裙', desc:'卡其風衣疊穿藍色針織衫，配石榴紅裙，清爽好搭。', colors:['SweetCorn','LittleBoyBlue','Grenadine','SargassoSea'], areas:[0.22,0.16,0.53,0.09], warmth:['mild','cool'] },

  { id:'look10', img:'images/look10.jpg', title:'暮藍V領上衣 × 星空蕾絲紗裙', desc:'深藍V領上衣配上銀河藍漸層蕾絲紗裙，宴會感十足的優雅穿搭。', colors:['EveningBlue','GalaxyBlue','SargassoSea'], areas:[0.447,0.554,0.554], warmth:['mild','hot'] },
  { id:'look11', img:'images/look11.jpg', title:'番茄紅毛衣 × 暗雲杉格紋裙', desc:'亮眼番茄紅七分袖毛衣配深藍格紋裙，紳士帽點綴率性個性。', colors:['CherryTomato','NavyPeony','ShadedSpruce'], areas:[0.45,0.55,0.55], warmth:['cold','cool'] },
  { id:'look12', img:'images/look12.jpg', title:'經典藍澎袖上衣 × 花崗岩褐短裙', desc:'寶藍澎袖上衣配花崗岩褐短裙，雲雀色短靴收尾，率性有型。', colors:['ClassicBlue','BrownGranite','Lark'], areas:[0.539,0.293,0.168], warmth:['cold','cool'] },
  { id:'look13', img:'images/look13.jpg', title:'條紋上衣 × 星雲藍開衩裙', desc:'海軍條紋上衣配星雲藍開衩窄裙，蜜桃粉托特包提亮整體造型。', colors:['PeachPink','NebulasBlue','AiryBlue'], areas:[0.304,0.541,0.155], warmth:['mild','hot'] },
  { id:'look14', img:'images/look14.jpg', title:'蜜桃粉西裝外套 × 褪色丹寧褲', desc:'蜜桃粉落肩西裝外套疊搭褪色丹寧喇叭褲，草帽增添度假感。', colors:['PeachPink','FadedDenim','CoconutMilk'], areas:[0.422,0.447,0.131], warmth:['cool','mild'] },
  { id:'look15', img:'images/look15.jpg', title:'韭菜綠上衣 × 椰奶白寬褲', desc:'素色韭菜綠上衣配椰奶白寬褲，花簇粉西裝外套隨性披肩，春夏出遊必備。', colors:['Blossom','Chive','Butterum','CoconutMilk'], areas:[0.323,0.189,0.087,0.401], warmth:['mild','hot'] },
  { id:'look16', img:'images/look16.jpg', title:'香草卡士達綁帶上衣 × 小丑紅圍裹裙', desc:'香草色綁帶上衣配小丑紅圍裹長裙，氣質又不失亮眼焦點。', colors:['VanillaCustard','JesterRed','AlmostMauve'], areas:[0.324,0.61,0.066], warmth:['mild','hot'] },
  { id:'look17', img:'images/look17.jpg', title:'鱷梨綠襯衫洋裝', desc:'鱷梨綠排釦襯衫洋裝配運動鞋，率性中帶點文青感的日常穿搭。', colors:['Guacamole','AlmondBuff','Tofu'], areas:[0.811,0.051,0.138], warmth:['mild','hot'] },
  { id:'look18', img:'images/look18.jpg', title:'椰奶白襯衫 × 苔綠綁帶裙', desc:'椰奶白排釦襯衫配玻璃盆栽苔綠綁帶裙，貓鼬褐提籃包增添秋日暖意。', colors:['CoconutMilk','TerrariumMoss','PottersClay','Meerkat'], areas:[0.284,0.425,0.092,0.199], warmth:['cool','mild'] },
  { id:'look19', img:'images/look19.jpg', title:'暖沙色西裝外套 × 印花襯衫', desc:'暖沙色寬肩西裝外套配藍白印花襯衫，黑色窄管褲俐落收尾，通勤最百搭。', colors:['WarmSand','Bluestone','BrilliantWhite','NavyBlazer'], areas:[0.3,0.26,0.26,0.44], warmth:['cold','cool'] },
  { id:'look20', img:'images/look20.jpg', title:'峰石褐西裝外套 × 錫蘭黃高領上衣', desc:'深咖啡西裝外套內搭錫蘭黃高領上衣，甜玉米短裙點亮秋冬層次感。', colors:['Emperador','CeylonYellow','SweetCorn'], areas:[0.441,0.272,0.287], warmth:['cold','cool'] },
  { id:'look21', img:'images/look21.jpg', title:'甜玉米襯衫 × 青石藍寬褲', desc:'甜玉米色系開襟襯衫配青石藍打褶寬褲，涼鞋收尾清爽有型。', colors:['SweetCorn','Bluestone','AlmostMauve'], areas:[0.264,0.665,0.071], warmth:['cool','mild'] },
  { id:'look22', img:'images/look22.jpg', title:'奶油甜桃罩衫 × 椰奶白寬褲', desc:'奶油甜桃色開襟罩衫配椰奶白垂墜寬褲，蛇紋高跟鞋畫龍點睛。', colors:['CremeDePeche','CoconutMilk','BrownGranite'], areas:[0.3,0.675,0.026], warmth:['mild','cool'] },
  { id:'look23', img:'images/look23.jpg', title:'日光黃圓領上衣 × 格紋短裙', desc:'日光黃圓領針織衫配棕黃格紋短裙，秋日校園感穿搭。', colors:['Sunlight','Emperador','SweetCorn','Rutabaga'], areas:[0.449,0.201,0.208,0.142], warmth:['cold','cool'] },
  { id:'look24', img:'images/look24.jpg', title:'鴿子灰針織外套 × 草木綠削肩上衣', desc:'鴿子灰針織外套配草木綠削肩上衣與香草色A字裙，異材質配色清新耐看。', colors:['Paloma','Greenery','VanillaCustard'], areas:[0.23,0.15,0.62], warmth:['cool','mild'] },
  { id:'look25', img:'images/look25.jpg', title:'帝王紫針織背心 × 墨黑燈籠裙', desc:'帝王紫V領針織背心疊穿月光白高領上衣，墨黑燈籠長裙配豹紋平底鞋，秋冬知性又有個性。', colors:['ImperialPurple','Moonbeam','JetBlack','Emperador'], areas:[0.217,0.24,0.464,0.079], warmth:['cold','cool'] },
  { id:'look26', img:'images/look26.jpg', title:'紫外光高領毛衣 × 藍莓色紗裙', desc:'紫外光高領泡泡袖毛衣搭藍莓色百褶長紗裙，黑色毛帽與厚底靴收尾，冬日溫柔又帶點酷。', colors:['JetBlack','UltraViolet','Blueberry'], areas:[0.199,0.367,0.434], warmth:['cold','cool'] },
  { id:'look27', img:'images/look27.jpg', title:'空氣藍綁結襯衫 × 藍莓色直筒牛仔褲', desc:'空氣藍襯衫下擺打結，搭深色高腰直筒牛仔褲與黑色編織涼鞋，輕鬆的週末咖啡時光。', colors:['AiryBlue','Blueberry','JetBlack'], areas:[0.368,0.548,0.085], warmth:['mild','hot'] },
  { id:'look28', img:'images/look28.jpg', title:'罌粟紅條紋Polo衫 × 藍莓色A字裙', desc:'罌粟紅寬條紋Polo衫披上鴿子灰針織衫，搭藍莓色A字長裙、焦吐司色水桶包與瑪莉珍鞋，學院風又俏皮。', colors:['Paloma','PoppyRed','Blueberry','Toast'], areas:[0.174,0.247,0.503,0.076], warmth:['cool','mild'] },
  { id:'look29', img:'images/look29.jpg', title:'薄紗綠羅紋開衫 × 石板路褐褲裙', desc:'薄紗綠羅紋喇叭袖開衫配石板路褐打褶褲裙，白色堆堆襪與豹紋瑪莉珍鞋，復古文青感。', colors:['GossamerGreen','RockyRoad','CoconutMilk'], areas:[0.423,0.482,0.095], warmth:['cool','mild'] },
  { id:'look30', img:'images/look30.jpg', title:'杏黃色針織外套 × 藻海藍寬褲', desc:'杏黃色羅紋Polo領針織外套疊荷葉邊高領，搭水洗藻海藍寬褲與菊苣咖啡色托特包，溫柔慵懶。', colors:['AlmondBuff','SargassoSea','ChicoryCoffee'], areas:[0.393,0.518,0.088], warmth:['cool','mild'] },
  { id:'look31', img:'images/look31.jpg', title:'暮藍刺繡襯衫 × 月光白格紋裙', desc:'暮藍細褶刺繡襯衫綁結露腰，搭月光白格紋開衩中長裙、黑色皮帶與樂福鞋，知性復古。', colors:['EveningBlue','Moonbeam','JetBlack'], areas:[0.423,0.482,0.095], warmth:['mild','cool'] },
  { id:'look32', img:'images/look32.jpg', title:'石板路褐毛領背心 × 韭菜蔥綠寬褲', desc:'石板路褐羊羔毛領背心內搭深咖啡長袖，配韭菜蔥綠寬褲與黑色厚底鞋，秋冬大地色層次。', colors:['RockyRoad','Tofu','Chive','JetBlack'], areas:[0.243,0.135,0.546,0.076], warmth:['cold','cool'] },
  { id:'look33', img:'images/look33.jpg', title:'暖柔沙色西裝外套 × 花崗岩褐長裙', desc:'暖柔沙色寬版西裝外套內搭椰奶白羅紋上衣，花崗岩褐不對稱長裙配瑪薩拉酒紅襪，低調又有亮點。', colors:['WarmSand','CoconutMilk','BrownGranite','Marsala'], areas:[0.418,0.155,0.352,0.076], warmth:['cool','mild'] },
  { id:'look34', img:'images/look34.jpg', title:'椰奶白羊羔毛背心 × 黃豆色長裙', desc:'椰奶白捲毛短背心疊暖灰褐荷葉邊上衣，搭黃豆色直筒長裙與瑪莉珍鞋，奶茶色系溫柔又保暖。', colors:['CoconutMilk','WarmTaupe','Soybean'], areas:[0.257,0.165,0.577], warmth:['cold','cool'] },
  { id:'look35', img:'images/look35.jpg', title:'暖灰褐長版開衫 × 莊園藍碎花裙', desc:'暖灰褐長版開衫配杏黃色方領上衣，莊園藍碎花荷葉長裙與貓鼬褐尖頭鞋，優雅浪漫。', colors:['WarmTaupe','AlmondBuff','EstateBlue','Meerkat'], areas:[0.299,0.154,0.471,0.076], warmth:['mild','cool'] },
  { id:'look36', img:'images/look36.jpg', title:'矢車菊藍高領毛衣 × 椰奶白百褶裙', desc:'矢車菊藍高領毛衣搭椰奶白百褶長裙，手挽同色系圍巾，焦吐司色長靴收尾，冬日清新亮眼。', colors:['BachelorButton','CoconutMilk','Toast'], areas:[0.43,0.485,0.084], warmth:['cold','cool'] },
  { id:'look37', img:'images/look37.jpg', title:'萊姆潘趣綠毛衣 × 奶油蘭姆酒棕寬褲', desc:'萊姆潘趣綠寬版毛海毛衣搭奶油蘭姆酒棕打褶寬褲，菊苣咖啡色短靴配圓框墨鏡，亮色也能穿得很有型。', colors:['LimePunch','Butterum','ChicoryCoffee'], areas:[0.438,0.478,0.085], warmth:['cold','cool'] },
  { id:'look38', img:'images/look38.jpg', title:'暖灰褐吊帶洋裝 × 椰奶白蕾絲上衣', desc:'椰奶白蕾絲高領上衣疊穿暖灰褐細肩長洋裝，石板路褐麻花褲襪、馬鞍包與奶白樂福鞋，溫柔復古。', colors:['CoconutMilk','WarmTaupe','RockyRoad'], areas:[0.206,0.662,0.132], warmth:['cool','mild'] },
  { id:'look39', img:'images/look39.jpg', title:'煙燻淡紫荷葉襯衫 × 椰奶白蛋糕裙', desc:'煙燻淡紫暈染花卉荷葉領襯衫，搭椰奶白層次蛋糕長裙與菊苣咖啡色長靴，甜美又浪漫。', colors:['BurnishedLilac','CoconutMilk','ChicoryCoffee'], areas:[0.368,0.548,0.084], warmth:['cool','mild'] },
  { id:'look40', img:'images/look40.jpg', title:'苔灰綠蕾絲上衣 × 墨黑傘裙', desc:'苔灰綠蕾絲高領上衣搭墨黑高腰傘裙與奶白平底鞋，簡約中帶點柔美。', colors:['MossGray','JetBlack','CoconutMilk'], areas:[0.368,0.548,0.085], warmth:['mild','cool'] },
  { id:'look41', img:'images/look41.jpg', title:'芭蕾舞鞋粉紅荷葉袖上衣 × 喀什米爾藍牛仔短裙', desc:'芭蕾舞鞋粉紅荷葉袖羅紋上衣配同色棒球帽，搭淺色牛仔短裙、民族風織帶與厚底球鞋，夏日甜美又有活力。', colors:['BalletSlipper','CashmereBlue','CoconutMilk'], areas:[0.489,0.397,0.114], warmth:['hot','mild'] },
  { id:'look42', img:'images/look42.jpg', title:'香草卡士達上衣 × 小男孩藍牛仔長裙', desc:'香草卡士達短袖針織疊穿白襯衫，搭小男孩藍開衩牛仔長裙、峰石褐德訓鞋與帆布托特包，輕鬆文青風。', colors:['VanillaCustard','LittleBoyBlue','Emperador'], areas:[0.368,0.548,0.084], warmth:['mild','hot'] },
  { id:'look43', img:'images/look43.jpg', title:'罌粟紅碎花襯衫 × 空氣藍寬褲', desc:'罌粟紅碎花襯衫敞開疊穿白色背心，配空氣藍刷破牛仔寬褲與紅色平底鞋，蕾絲頭巾增添復古感。', colors:['PoppyRed','CoconutMilk','AiryBlue'], areas:[0.36,0.107,0.533], warmth:['mild','hot'] },
  { id:'look44', img:'images/look44.jpg', title:'柔粉色碎花襯衫 × 杏黃色流蘇短裙', desc:'柔粉色碎花綁帶襯衫搭杏黃色麂皮流蘇短裙與菊苣咖啡色短靴，波希米亞度假風。', colors:['MellowRose','AlmondBuff','ChicoryCoffee'], areas:[0.515,0.353,0.132], warmth:['mild','cool'] },
  { id:'look45', img:'images/look45.jpg', title:'玻璃盆栽苔綠軍裝外套 × 喀什米爾藍蕾絲紗裙', desc:'玻璃盆栽苔綠寬版軍裝外套內搭菸草棕上衣，喀什米爾藍蕾絲紗裙疊穿青石藍牛仔褲，焦赭紅棒球帽與麂皮束口包點綴，率性又溫柔。', colors:['TerrariumMoss','TobaccoBrown','BurntSienna','CashmereBlue','Bluestone'], areas:[0.385,0.171,0.085,0.256,0.103], warmth:['cool','mild'] },
  { id:'look46', img:'images/look46.jpg', title:'菊苣咖啡羊羔毛外套 × 墨黑直筒褲', desc:'菊苣咖啡色羊羔毛短外套內搭喀什米爾藍長版襯衫，配墨黑直筒褲與樂福鞋，杏黃色托特包增添休閒感。', colors:['ChicoryCoffee','CashmereBlue','JetBlack','AlmondBuff'], areas:[0.404,0.202,0.303,0.091], warmth:['cold','cool'] },
  { id:'look47', img:'images/look47.jpg', title:'焦吐司色短袖針織 × 水獺棕扭結長裙', desc:'焦吐司色短袖針織衫搭水獺棕扭結窄長裙，豆腐白短靴與珠珠提包點亮整體，溫柔大地色系。', colors:['Toast','Otter','Tofu'], areas:[0.361,0.541,0.098], warmth:['mild','cool'] },
  { id:'look48', img:'images/look48.jpg', title:'墨黑背心洋裝 × 丁香灰透膚上衣', desc:'墨黑方領背心長洋裝疊穿丁香灰透膚長袖上衣，綁帶頸鍊與碎花襪點綴，簡約又帶點文藝氣息。', colors:['LilacGray','JetBlack'], areas:[0.265,0.735], warmth:['cool','mild'] },
  { id:'look49', img:'images/look49.jpg', title:'豆腐白西裝外套 × 墨黑迷你裙', desc:'豆腐白寬版西裝外套內搭印花T恤，配墨黑A字迷你裙，錫蘭黃堆堆襪與德訓鞋增添玩心，率性又俐落。', colors:['Tofu','JetBlack','CeylonYellow'], areas:[0.577,0.321,0.103], warmth:['cool','mild'] },
  { id:'look50', img:'images/look50.jpg', title:'乾燥香草綠鋪棉外套 × 深雲杉綠百褶長裙', desc:'乾燥香草綠菱格鋪棉外套配羊羔毛領，內搭韭菜蔥綠毛海針織，深雲杉綠細條紋百褶長裙與椰奶白短靴，溫暖森林系。', colors:['DriedHerb','Chive','DarkestSpruce','CoconutMilk'], areas:[0.318,0.182,0.409,0.091], warmth:['cold','cool'] },
  { id:'look51', img:'images/look51.jpg', title:'菊苣咖啡西裝外套 × 香草卡士達長裙', desc:'菊苣咖啡色西裝外套搭香草卡士達襯衫與開衩長裙，褪色丹寧棒球帽配黑襪樂福鞋，學院風又溫柔。', colors:['FadedDenim','ChicoryCoffee','VanillaCustard','JetBlack'], areas:[0.084,0.37,0.462,0.084], warmth:['cool','mild'] },
  { id:'look52', img:'images/look52.jpg', title:'水獺棕皮革外套 × 金棕針織背心', desc:'水獺棕羊毛領皮革外套，內搭椰奶白針織衫與金棕針織背心，椰奶白寬褲大氣又溫暖。', colors:['Otter','GoldenBrown','CoconutMilk'], areas:[0.364,0.182,0.455], warmth:['cold','cool'] },
  { id:'look53', img:'images/look53.jpg', title:'豆腐白麵包外套 × 中國紅長裙', desc:'豆腐白寬版麵包外套內搭甜玉米色麻花開衫，中國紅窄長裙搶眼又有朝氣，格紋提袋與毛毛包增添俏皮。', colors:['Tofu','SweetCorn','ChineseRed'], areas:[0.429,0.143,0.429], warmth:['cold','cool'] },
  { id:'look54', img:'images/look54.jpg', title:'墨黑西裝外套 × 灰霧藍長裙', desc:'墨黑寬版西裝外套內搭椰奶白鏤空針織背心與淺藍高領，灰霧藍窄長裙配銀色瑪莉珍鞋，優雅又帶點復古。', colors:['JetBlack','CoconutMilk','DustyBlue'], areas:[0.364,0.182,0.455], warmth:['cool','mild'] },
  { id:'look55', img:'images/look55.jpg', title:'花崗岩褐粗呢西裝 × 玫瑰印花裙', desc:'花崗岩褐粗呢西裝外套內搭墨黑開襟衫與豌豆綠針織，鴿子灰底狂歡節橘紅玫瑰印花裙，配黑絲襪，復古又有個性。', colors:['BrownGranite','Peapod','JetBlack','Paloma','Fiesta'], areas:[0.395,0.105,0.105,0.219,0.175], warmth:['cold','cool'] },
  { id:'look56', img:'images/look56.jpg', title:'櫻桃番茄紅針織 × 海軍西裝藍牛仔褲', desc:'墨黑西裝外套披肩，內搭櫻桃番茄紅羅紋針織，海軍西裝藍原色寬版牛仔褲配方扣低跟鞋，俐落又亮眼。', colors:['JetBlack','CherryTomato','NavyBlazer'], areas:[0.375,0.208,0.417], warmth:['cool','mild'] },
  { id:'look57', img:'images/look57.jpg', title:'奶油蘭姆酒棕V領毛衣 × 墨黑喇叭褲', desc:'奶油蘭姆酒棕V領毛衣露出櫻桃番茄紅高領，墨黑喇叭長褲與黑色手提包，溫暖又知性。', colors:['CherryTomato','Butterum','JetBlack'], areas:[0.118,0.392,0.49], warmth:['cold','cool'] },
  { id:'look58', img:'images/look58.jpg', title:'鯊魚灰粗呢套裝', desc:'鯊魚灰綁帶西裝外套配同色窄裙，墨黑領巾與黑色小包，中國紅蝴蝶結尖頭鞋點亮整體，俐落都會感。', colors:['JetBlack','Sharkskin','ChineseRed'], areas:[0.136,0.741,0.123], warmth:['cold','cool'] },
];
