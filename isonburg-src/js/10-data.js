/* ---------- sabitler ---------- */
var VER='0.6';
var N=80;                       // harita 80x80 kare
var HW=16, HH=8;                // kare yarı genişlik / yarı yükseklik (dünya pikseli)
var AD=2;                       // 1 dünya pikselinde görsel pikseli
var T={GRASS:0,FOREST:1,ROCK:2,WATER:3,SAND:4};
var SAVE_PRE='isonburg.save.v3.', OLD_KEY='isonburg.save.v2', LANG_KEY='isonburg.lang', LAST_KEY='isonburg.last';
var BG='#1d2a38';
var START_REVEAL=10;

/* ---------- binalar ---------- */
// s: kapladığı kare; flat: yassı; rev: sisi açma yarıçapı; near: yanında olması gereken zemin; sand: kuma da kurulur; hp: dayanıklılık
var DEF={
  house:{s:1,rev:7,cost:{wood:5},pop:2,hp:100}, well:{s:1,rev:5,cost:{stone:5},hp:90},
  wood:{s:1,rev:6,cost:{wood:5},job:'wood',hp:90}, field:{s:2,flat:true,rev:6,cost:{wood:3},job:'wheat',hp:60},
  quarry:{s:1,rev:6,near:T.ROCK,cost:{wood:8},job:'stone',hp:110}, fisher:{s:1,rev:6,near:T.WATER,sand:true,cost:{wood:6},job:'fish',hp:90},
  market:{s:2,rev:7,cost:{wood:10,stone:5},hp:180}, store:{s:1,rev:6,cost:{wood:10},cap:1,hp:140},
  tower:{s:1,rev:12,cost:{stone:15},hp:260}, wall:{s:1,rev:3,cost:{stone:2},hp:170,line:true}, gate:{s:1,rev:3,cost:{wood:4,stone:4},hp:150},
  barracks:{s:2,rev:8,cost:{wood:20,stone:15},hp:280,soldiers:3}
};
var CATS=[['home',['house','well']],['prod',['wood','field','quarry','fisher']],['trade',['market','store']],['def',['tower','wall','gate','barracks']]];
var CATICON={home:'house0',prod:'wood',trade:'i_trade',def:'i_shield'};
var BICON={house:'house0',field:'field3',wall:'wall5',gate:'gate0'};
// kaba sayılar: ekonomi en son ayar paneliyle dengelenecek
var RES=['wood','stone','wheat','fish','gold'];
var RULES={start:{wood:40,stone:10,wheat:0,fish:0,gold:0},baseCap:50,storeCap:100,refund:0.5,
  costUp:0.05,                                             // aynı binanın her yenisi bu oranda pahalanır
  speed:1.6,work:{wood:4,wheat:4,stone:5,fish:4.5},errandChance:0.2,
  tax:0.5,marketGold:1,soldierPay:1,goalGold:5,            // altın: günlük vergi (köylü başına), pazar satışı, asker maaşı, hedef ödülü
  price:{wood:0.6,stone:1.2,wheat:0.6,fish:0.7},lot:10,sellCut:0.5,   // pazar: 1 birimin altın karşılığı, seferlik miktar, satarken kesinti
  upGold:[30,75],upRes:1.5,maxLv:3,upTower:0.4,upRange:0.8, // geliştirme
  treeWood:5,regrow:5,                                     // bir ağaçtan çıkan odun, yeniden büyüme (gün)
  day:240,dayStart:0.07,food:1,wellR:8,marketR:16,towerR:11,upgradeDays:1,
  waves:20,waveGold:5,waveHp:0.035,firstWaveDay:2,waveBase:2,waveAdd:0.8,waveStart:0.62,waveEnd:0.965,
  towerRange:7,towerCd:1,towerDmg:15,soldierHp:95,soldierDmg:13,soldierRespawn:40,regen:2.5,
  eventDay:0.6,eventNight:0.6};
var UPG=['wood','field','quarry','fisher','well','market','store','tower','barracks'];   // geliştirilebilen binalar
var FOE={bandit:{hp:32,dmg:5,sp:1.05,cd:1},axer:{hp:66,dmg:11,sp:0.8,cd:1.2},chief:{hp:220,dmg:22,sp:0.7,cd:1.4}};

/* ---------- keşif noktaları ve olaylar (günlük sırası) ---------- */
var POIK=['ruins','circle','otower','wreck','cave','hermit','mring','bones','rune','cart','graves','gwell','statue','galata'];
var EVK=['merchant','lost','crop','drought','plague','wisps','star','boat'];
var EVICON={merchant:'p_merchant_f0',lost:'i_people',crop:'field_circle',drought:'field_dry',plague:'i_sick',wisps:'i_moon',star:'star',boat:'ghostboat'};
// bir kereye mahsus keşif ödülleri
var REWARD={ruins:{stone:15},circle:{gold:5},otower:{stone:5},wreck:{wood:10,fish:8},cave:{stone:8},hermit:{wheat:5},mring:{wheat:6,fish:6},bones:{gold:6},rune:{gold:4},cart:{wood:12,gold:5},graves:{gold:4},gwell:{gold:3},statue:{stone:12},galata:{gold:10}};
