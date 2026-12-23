// Çizimler: tek atlas (kartlar + efekt parçaları) ve meydan zemini. Portreler geçici; Gemini resimleri gelince değişecek.
const SP={};
const AN=2048,acv=document.createElement('canvas');acv.width=acv.height=AN;
const ag=acv.getContext('2d');let ax0=8,ay0=8,arow=0;
// w,h: sahne birimi, k: çözünürlük
function spr(n,w,h,k,draw){const W=Math.ceil(w*k),H=Math.ceil(h*k);if(ax0+W+10>AN){ax0=8;ay0+=arow+10;arow=0}
  ag.save();ag.translate(ax0,ay0);ag.beginPath();ag.rect(0,0,W,H);ag.clip();ag.scale(k,k);draw(ag,w,h);ag.restore();
  SP[n]={u0:ax0/AN,v0:ay0/AN,u1:(ax0+W)/AN,v1:(ay0+H)/AN,w,h};ax0+=W+10;arow=Math.max(arow,H)}
const hsl=(h,s,l,a=1)=>`hsla(${h},${s}%,${l}%,${a})`;
const E=(g,x,y,a,b,f,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fillStyle=f;g.fill()};
const PP=(g,d,f,s,w)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w||2;g.lineCap=g.lineJoin='round';g.stroke(p)}return p};
const LG=(g,x0,y0,x1,y1,...c)=>{const o=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>o.addColorStop(i/(c.length-1),v));return o};
const RG=(g,x,y,r,...c)=>{const o=g.createRadialGradient(x,y,0,x,y,r);c.forEach((v,i)=>o.addColorStop(i/(c.length-1),v));return o};
// Safari'de ctx.filter yok: bulanık gölge, tuval dışındaki şeklin gölgesiyle çizilir
function soft(g,px,blur,col,draw){g.save();g.shadowColor=col;g.shadowBlur=blur*px;g.shadowOffsetX=6000;g.translate(-6000/px,0);g.fillStyle='#000';draw(g);g.restore()}
const star8=(g,x,y,r)=>{g.beginPath();for(let i=0;i<16;i++){const a=i*PI/8,q=i%2?r*.765:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()};

// ---------- portreler (120×150 kutu) ----------
const eye=(g,x,y,r,c='#1b120c')=>{E(g,x,y,r*1.5,r*1.1,'#fff6e2');E(g,x,y,r*.8,r*.9,c);E(g,x-r*.3,y-r*.35,r*.25,r*.25,'#fff')};
const PORT={
  kemankes(g){g.fillStyle=LG(g,0,0,0,150,'#f0b65a','#d9743c','#7c3440');g.fillRect(0,0,120,150);E(g,90,46,20,20,'#ffe2a0');PP(g,'M0 104 30 78 52 98 84 70 120 100V150H0Z','#6b3344');
    PP(g,'M98 22C128 60 124 104 92 140','','#5a2f17',7);PP(g,'M98 22C128 60 124 104 92 140','','#c98a45',3);PP(g,'M98 22 92 140','','#fff3d2',1.2);
    PP(g,'M14 150C14 116 38 108 60 108S104 116 106 150Z','#1f6f78');PP(g,'M44 110 60 136 76 110Z','#f1dfb8');PP(g,'M60 108C84 108 104 116 106 150H78Z','#144e58');
    PP(g,'M38 64C38 98 48 112 60 112S82 98 82 64Z','#d99a6c');PP(g,'M64 62H82C82 98 74 112 60 112 72 100 70 80 64 62Z','#b9764c');
    PP(g,'M33 64C34 30 48 18 60 14 74 18 86 30 87 64Q60 54 33 64Z','#c22f35');PP(g,'M62 14C74 18 86 30 87 64Q78 60 68 59 74 36 62 14Z','#8f1f2c');PP(g,'M31 66Q60 52 89 66L88 74Q60 61 32 74Z','#f3e2b6');
    eye(g,50,80,4);eye(g,71,80,4);PP(g,'M43 74 55 73M66 73 78 74','','#2a170e',3);PP(g,'M60 80 57 91H63','','#a5623d',2);PP(g,'M60 95C52 92 44 95 38 102 48 102 56 101 60 98 64 101 72 102 82 102 76 95 68 92 60 95Z','#2a170e')},
  pehlivan(g){g.fillStyle=LG(g,0,0,0,150,'#bfe0d2','#7dbb7a','#2f6b3b');g.fillRect(0,0,120,150);PP(g,'M0 92Q30 84 60 92T120 90V150H0Z','#3f8446');
    PP(g,'M-4 150C-4 108 20 98 42 98H78C100 98 124 108 124 150Z','#cf8f5f');PP(g,'M74 98C100 98 124 108 124 150H92C100 126 92 108 74 98Z','#a96a41');PP(g,'M30 122Q46 134 60 124 76 134 92 122','','#8f5633',2.5);PP(g,'M60 124V150','','#8f5633',2);E(g,28,112,12,5,'#f0bb8d',-.5);
    PP(g,'M34 58C34 90 44 108 60 108S86 90 86 58C86 34 76 22 60 22S34 34 34 58Z','#d99a68');PP(g,'M66 22C80 26 86 38 86 58 86 90 76 108 60 108 78 92 80 50 66 22Z','#b27247');E(g,48,34,10,5,'#f4c79c',-.5);E(g,33,66,5,8,'#c98655');E(g,87,66,5,8,'#a5653c');
    eye(g,49,66,3.8);eye(g,71,66,3.8);PP(g,'M40 58Q48 54 56 60M64 60Q72 54 80 58','','#1e110a',4.5);PP(g,'M60 66 56 80H64','','#8f5633',2.2);
    PP(g,'M60 84C48 78 38 84 30 78 28 92 44 100 60 91 76 100 92 92 90 78 82 84 72 78 60 84Z','#1e110a');PP(g,'M52 99Q60 103 68 99','','#7a4227',2.5)},
  yadaci(g){g.fillStyle=LG(g,0,0,0,150,'#1c2b54','#3c5f8f','#7fa9b8');g.fillRect(0,0,120,150);E(g,22,28,34,14,'#2c3f6c');E(g,92,22,40,15,'#24345d');E(g,60,14,40,12,'#31487a');PP(g,'M96 26 86 48 94 48 82 76','','#d8f4ff',3);
    PP(g,'M8 150C10 102 34 88 60 88S110 102 112 150Z','#5d3b7a');PP(g,'M60 88C88 88 110 102 112 150H84Z','#432a5c');PP(g,'M20 150 34 104M100 150 86 104','','#e5b64e',3);
    PP(g,'M30 78C24 34 44 20 60 20S96 34 90 78Q86 100 60 100 34 100 30 78Z','#6e4891');PP(g,'M68 21C90 28 96 46 90 78 88 96 72 100 62 100 82 80 84 44 68 21Z','#4d3069');
    PP(g,'M40 62C40 90 50 98 60 98S80 90 80 62Q76 44 60 44T40 62Z','#c98d64');eye(g,51,66,3.4,'#1d6d9c');eye(g,69,66,3.4,'#1d6d9c');PP(g,'M43 58 56 61M64 61 77 58','','#eef2ee',4);
    PP(g,'M42 76Q60 70 78 76C80 100 70 122 60 128 50 122 40 100 42 76Z','#f2f4ef');PP(g,'M62 74Q72 73 78 76C80 100 70 122 60 128 68 108 70 90 62 74Z','#c6d2d6');PP(g,'M54 82Q60 85 66 82','','#8b5a40',2.4);
    for(const[x,r,c]of[[44,-.35,'#e5b64e'],[60,0,'#d8483e'],[76,.35,'#3fb6b2']]){g.save();g.translate(x,26);g.rotate(r);PP(g,'M0 4C-7-6-5-20 0-26 5-20 7-6 0 4Z',c);PP(g,'M0 4V-24','','#fff8',1);g.restore()}
    E(g,60,130,26,22,RG(g,60,130,26,'rgba(190,245,255,.95)','rgba(90,200,255,.45)','rgba(90,200,255,0)'));PP(g,'M60 116 72 126 68 142 52 142 48 126Z','#aef1ff','#2b7fae',2);PP(g,'M60 116 62 130 72 126ZM62 130 52 142 48 126Z','#e9feff')},
  karakoncolos(g){g.fillStyle=LG(g,0,0,0,150,'#dff0f7','#9cc4dc','#4f7ea6');g.fillRect(0,0,120,150);PP(g,'M0 96 22 70 40 92 66 60 92 90 120 72V150H0Z','#7ba6c6');
    PP(g,'M2 150C-2 120 8 108 16 100L10 92 24 90C22 60 38 38 60 38S98 60 96 90L110 92 104 100C112 108 122 120 118 150Z','#2d2a36');PP(g,'M66 38C88 42 98 62 96 90L110 92 104 100C112 108 122 120 118 150H84C98 110 92 60 66 38Z','#1b1924');
    for(let i=0;i<26;i++){const x=16+i*3.6,y=104+(i*37%30);PP(g,`M${x} ${y}l${3-(i%3)*3} 14`,'','#46424f',2.4)}
    PP(g,'M36 50C22 44 16 30 20 14 28 26 38 32 48 40Z','#d9cdb4');PP(g,'M84 50C98 44 104 30 100 14 92 26 82 32 72 40Z','#b3a589');
    PP(g,'M36 72C36 58 46 54 60 58 74 54 84 58 84 72 86 96 74 106 60 106S34 96 36 72Z','#56505f');E(g,48,74,8,7,'#0f1420');E(g,72,74,8,7,'#0f1420');E(g,48,74,5,4.6,'#8df0ff');E(g,72,74,5,4.6,'#8df0ff');E(g,48,74,1.6,4,'#0c2733');E(g,72,74,1.6,4,'#0c2733');
    PP(g,'M42 90Q60 84 78 90 74 102 60 102T42 90Z','#1a0d12');PP(g,'M46 90 50 98 54 89ZM66 89 70 98 74 90Z','#f4ecd6');for(const[x,y,r]of[[14,40,2],[104,56,2.4],[24,118,1.8],[94,128,2.2],[60,20,2]])E(g,x,y,r,r,'#fff')},
  tepegoz(g){g.fillStyle=LG(g,0,0,0,150,'#f2a24a','#b5532f','#4a2026');g.fillRect(0,0,120,150);PP(g,'M0 0H40C30 30 16 40 14 80S6 130 0 150ZM120 0H86C96 26 106 44 106 84S116 130 120 150Z','#3a1a22');
    PP(g,'M-6 150C-4 110 20 100 40 100H80C104 100 124 110 126 150Z','#8f9a5a');PP(g,'M78 100C104 100 124 110 126 150H92C102 126 96 108 78 100Z','#66713f');PP(g,'M20 150C30 126 50 118 60 118L98 150Z','#6b452b');PP(g,'M30 142 60 122 90 146','','#8d6038',3);
    PP(g,'M26 60C24 30 40 16 60 16S96 30 94 60C98 92 84 114 60 114S22 92 26 60Z','#a5b06b');PP(g,'M68 17C88 22 96 36 94 60 98 92 84 114 60 114 86 92 88 44 68 17Z','#78834a');E(g,44,30,11,6,'#c6cf8f',-.6);PP(g,'M26 58C14 54 10 66 20 76M94 58C106 54 110 66 100 76','#8f9a5a');
    E(g,60,56,21,17,'#5d6838');E(g,60,56,17,13.5,'#fff3d6');E(g,60,57,8.5,9,'#d2541f');E(g,60,57,4,6.5,'#1a0c08');E(g,56.5,53,2.4,2.4,'#fff');PP(g,'M36 44Q60 30 84 44','','#3e4726',6);
    PP(g,'M54 78Q60 84 66 78','','#5d6838',4);PP(g,'M36 92Q60 84 84 92 78 106 60 106T36 92Z','#2a1210');PP(g,'M42 92 45 80 51 90ZM69 90 75 80 78 92Z','#fff0cf')},
  albasti(g){g.fillStyle=LG(g,0,0,0,150,'#3b0f22','#7a1c26','#d9512c');g.fillRect(0,0,120,150);for(const[x,y,s]of[[14,150,1],[104,150,1.15],[36,156,.7]])PP(g,`M${x} ${y}c${-14*s} ${-22*s} ${2*s} ${-34*s} ${2*s} ${-54*s} ${16*s} ${18*s} ${14*s} ${34*s} ${8*s} ${54*s}Z`,'#ff9a3c');
    PP(g,'M12 150C4 108 14 70 22 52 28 26 44 14 60 14S94 28 98 52C108 78 116 110 108 150H84L86 96H34L36 150Z','#c4202a');PP(g,'M70 15C88 22 96 38 98 52 108 78 116 110 108 150H90C100 100 92 46 70 15Z','#85121f');PP(g,'M30 60C24 90 26 120 22 146M40 40C30 60 32 96 34 120M90 60C98 90 94 120 100 144','','#ec4a3c',3);
    PP(g,'M26 150C28 124 44 114 60 114S92 124 94 150Z','#2b0d1c');PP(g,'M50 100H70V118L60 126 50 118Z','#d8b79f');PP(g,'M38 62C38 92 50 108 60 108S82 92 82 62Q76 38 60 38T38 62Z','#f3dcc6');PP(g,'M64 38Q78 42 82 62C82 92 70 108 60 108 74 88 74 58 64 38Z','#d3a98f');
    PP(g,'M38 64C38 44 50 34 60 34 54 44 46 52 38 64ZM82 64C82 44 70 34 60 34 66 44 74 52 82 64Z','#a81824');E(g,50,70,7,5,'#2b0d1c');E(g,70,70,7,5,'#2b0d1c');E(g,50,70,4,3.8,'#ffd23f');E(g,70,70,4,3.8,'#ffd23f');E(g,50,70,1.4,3.4,'#3a0a0a');E(g,70,70,1.4,3.4,'#3a0a0a');PP(g,'M41 61 56 66M64 66 79 61','','#5c0f18',3);PP(g,'M60 76 58 84H62','','#b98a73',1.8);PP(g,'M50 92Q60 88 70 92 60 99 50 92Z','#a3121f')},
  dedekorkut(g){g.fillStyle=LG(g,0,0,0,150,'#8fd0cf','#3d8f97','#1d4e5b');g.fillRect(0,0,120,150);PP(g,'M8 150C10 112 34 100 60 100S110 112 112 150Z','#8c2f2f');PP(g,'M60 100C88 100 110 112 112 150H84Z','#672025');
    PP(g,'M38 64C38 96 50 108 60 108S82 96 82 64Z','#d79c70');PP(g,'M30 62C26 34 42 24 60 24S94 34 90 62Q60 50 30 62Z','#f6efdf');PP(g,'M34 46Q60 30 86 46M31 56Q60 40 89 56','','#cbbd9e',3);PP(g,'M50 24Q60 8 70 24Z','#b5323a');
    eye(g,50,72,3.6);eye(g,70,72,3.6);PP(g,'M41 65 56 66M64 66 79 65','','#fff',4.5);PP(g,'M60 74 57 85H63','','#a86c48',2);PP(g,'M38 84Q60 78 82 84C86 112 72 138 60 146 48 138 34 112 38 84Z','#fbf8ef');PP(g,'M64 81Q76 81 82 84C86 112 72 138 60 146 72 122 74 98 64 81Z','#d5dcd8');PP(g,'M53 92Q60 95 67 92','','#93573c',2.4)},
  sahmaran(g){g.fillStyle=LG(g,0,0,0,150,'#f4c25c','#2f8f77','#123f4a');g.fillRect(0,0,120,150);for(const d of['M8 150C-6 104 34 96 18 56','M112 150C126 104 86 96 102 56']){PP(g,d,'','#0d5a4b',17);PP(g,d,'','#26a37d',11);PP(g,d,'','#f0cf5c',3)}
    for(const x of[18,102]){E(g,x,50,10,12,'#26a37d');E(g,x-3.5,47,2.2,2.6,'#ffe05a');E(g,x+3.5,47,2.2,2.6,'#ffe05a')}PP(g,'M26 150C28 120 44 110 60 110S92 120 94 150Z','#a32148');PP(g,'M32 66C28 34 44 24 60 24S92 34 88 66L92 112H28Z','#241a2e');PP(g,'M38 62C38 92 50 106 60 106S82 92 82 62Q76 42 60 42T38 62Z','#e8b68c');PP(g,'M66 43Q78 46 82 62C82 92 70 106 60 106 76 84 76 60 66 43Z','#c58b63');
    PP(g,'M34 40 38 12 50 28 60 6 70 28 82 12 86 40Q60 30 34 40Z','#f5c93f','#a87414',2);E(g,60,26,4,5,'#c4202a');eye(g,50,70,3.8,'#0e6b52');eye(g,70,70,3.8,'#0e6b52');PP(g,'M41 62Q49 57 57 62M63 62Q71 57 79 62','','#241a2e',3);PP(g,'M60 72 58 82H62','','#ab7450',1.8);PP(g,'M51 91Q60 87 69 91 60 98 51 91Z','#b21f3c')}
};
const ARCH='M10 142Q8 146 14 147H106Q112 146 110 142V62C110 36 84 22 60 5 36 22 10 36 10 62Z';
const CERCEVE={ben:['#e4f3ee','#5fa3a0','#17434a','#f2fffb'],rakip:['#e08a7c','#8a2636','#421522','#f7b3a6'],altin:['#fff8cf','#f5bf33','#a8640e','#fffbe2']};
function kartSprite(ad,id,rakip,al,k){spr(ad,136,168,k,g=>{g.translate(8,8);const c=CERCEVE[al?'altin':rakip?'rakip':'ben'];
  g.save();g.clip(new Path2D(ARCH));g.drawImage(sanat(id),0,0,120,150);g.fillStyle=LG(g,0,0,0,150,'rgba(255,255,255,.12)','rgba(0,0,0,0)','rgba(10,5,10,.5)');g.fillRect(0,0,120,150);g.restore();
  PP(g,ARCH,'','#1a0f10',12);PP(g,ARCH,'',LG(g,0,0,120,150,c[0],c[1],c[2]),al?9.5:8.5);PP(g,ARCH,'',c[3],1.3);
  PP(g,'M60-3 68 6 60 15 52 6Z',rakip?'#c4202a':al?'#fff3b0':'#1c9a9c','#1a0f10',2);
  g.save();star8(g,20,136,19);g.fillStyle='#1a0f10';g.fill();star8(g,20,136,16);g.fillStyle=LG(g,6,122,34,150,'#ffe08a','#d18a22');g.fill();E(g,20,136,10.5,10.5,'#7c4710');g.restore();
  PP(g,'M100 117 96 111 101 113 104 108 107 113 112 111 108 117Z','#c4202a','#1a0f10',2.5);E(g,104,136,18.5,18,'#1a0f10');E(g,104,136,15.5,15,RG(g,98,129,22,'#ff7a6a','#cf2433','#7c0f22'))})}
function heroSprite(ad,id,en,k=2){spr(ad,124,124,k,g=>{g.save();star8(g,62,62,54);g.clip();g.translate(8,2);g.drawImage(sanat(id),0,0,108,135);g.restore();star8(g,62,62,54);g.lineJoin='round';g.strokeStyle='#1a0f10';g.lineWidth=11;g.stroke();g.strokeStyle=en?LG(g,0,0,124,124,'#d6756a','#5c1a28'):LG(g,0,0,124,124,'#e4f3ee','#2b6f72');g.lineWidth=7;g.stroke();
  E(g,100,98,19,18,'#1a0f10');E(g,100,98,16,15,RG(g,94,91,22,'#ff7a6a','#cf2433','#7c0f22'))})}
// simgeler 24×24: hem kartta (canvas) hem arayüzde (svg) kullanılır
const IKON={siper:'M12 1.5 21 5V11.5C21 17 17.5 20.7 12 23 6.500 20.700 3 17 3 11.500V5Z',nazar:'M12 2A10 10 0 1 0 12.010 2ZM12 6A6 6 0 1 1 11.990 6ZM12 9A3 3 0 1 0 12.010 9Z',yd:'M13 3A9 9 0 1 1 4 14H7A6 6 0 1 0 13 6V10L6 4.700 13 0Z',cv:'M3 3 13 12 3 21 6 12ZM11 3 21 12 11 21 14 12Z',zehir:'M12 1C15 7 19.500 10.500 19.500 15.500A7.500 7.500 0 0 1 4.500 15.500C4.500 10.500 9 7 12 1Z',savurma:'M2 20C3 8 12 2 23 3 14 6 9.500 11.500 9 21Z',vasiyet:'M12 2A8.500 8.500 0 0 0 3.500 10.500C3.500 13.500 5 15.500 7 16.500V21H17V16.500C19 15.500 20.500 13.500 20.500 10.500A8.500 8.500 0 0 0 12 2ZM8.500 9A2.200 2.200 0 1 1 8.490 9ZM15.500 9A2.200 2.200 0 1 1 15.490 9Z',kenet:'M4 2H9.500V12A2.500 2.500 0 0 0 14.500 12V2H20V12A8 8 0 0 1 4 12ZM4 5H9.500V7H4ZM14.500 5H20V7H14.500Z',golge:'M12 2A6 6 0 0 1 15 13C19 14 21 17 21 22H3C3 17 5 14 9 13A6 6 0 0 1 12 2Z',
  Hayvan:'M12 11C16 11 19 15 19 18.500 19 21 17 22 15 21.500 13 21 11 21 9 21.500 7 22 5 21 5 18.500 5 15 8 11 12 11ZM5 7A2 3 0 1 1 4.990 7ZM19 7A2 3 0 1 1 18.990 7ZM9 2.500A2 3 0 1 1 8.990 2.500ZM15 2.500A2 3 0 1 1 14.990 2.500Z',Cin:'M12 23C5 21 3 14 7 9 8 12 10 12 10 9 10 5 12 3 15 1 14 6 21 9 20 16 19.500 20 16 22.500 12 23Z',Ejder:'M2 12C6 5 18 5 22 12 18 19 6 19 2 12ZM12 6C9.500 9 9.500 15 12 18 14.500 15 14.500 9 12 6Z',Hortlak:'M4 22V11A8 8 0 0 1 20 11V22L17 19 14.500 22 12 19 9.500 22 7 19ZM9 9A1.700 2.200 0 1 0 9.010 9ZM15 9A1.700 2.200 0 1 0 15.010 9Z',Levent:'M12 1A3 3 0 0 0 10.500 6.600V8H7V10.500H10.500V19C7.500 18.500 5.500 17 5 14.500L7 15 3.500 10 1.500 15.500 3 15C4 20 8 22.500 12 23 16 22.500 20 20 21 15L22.500 15.500 20.500 10 17 15 19 14.500C18.500 17 16.500 18.500 13.500 19V10.500H17V8H13.500V6.600A3 3 0 0 0 12 1Z',Otomat:'M10 1H14L14.600 4A8.500 8.500 0 0 1 17 5.400L20 4.400 22 7.900 19.700 9.900A8.500 8.500 0 0 1 19.700 14.100L22 16.100 20 19.600 17 18.600A8.500 8.500 0 0 1 14.600 20L14 23H10L9.400 20A8.500 8.500 0 0 1 7 18.600L4 19.600 2 16.100 4.300 14.100A8.500 8.500 0 0 1 4.300 9.900L2 7.900 4 4.400 7 5.400A8.500 8.500 0 0 1 9.400 4ZM12 8.500A3.500 3.500 0 1 0 12.010 8.500Z','Savaşçı':'M2 2H6L18 15 20 13 22 15 19 18 22 21 21 22 18 19 15 22 13 20 15 18 2 6ZM22 2H18L13.500 6.900 16.400 10.100 22 6ZM10.300 10.500 13.200 13.700 9 18 11 20 9 22 6 19 3 22 2 21 5 18 2 15 4 13 6 15Z','Türsüz':'M12 2 14.500 9 22 9.500 16 14 18 21.500 12 17.300 6 21.500 8 14 2 9.500 9.500 9Z'};
const TRENK={Hayvan:'#8f5a26',Cin:'#b3261f',Ejder:'#2c7a49',Hortlak:'#54707e',Levent:'#1c6b9b',Otomat:'#b0741f','Savaşçı':'#7b2d66','Türsüz':'#5d574c'};
const ARENK={siper:'#8d9aa3',nazar:'#1d4fb8',yd:'#189a86',cv:'#d9871c',zehir:'#3f9a2c',savurma:'#c4202a',vasiyet:'#5b3a78',kenet:'#a8641a',golge:'#3a3348'};

// ---------- efekt parçaları ----------
function buildAtlas(){
  spr('px',8,8,2,g=>{g.fillStyle='#fff';g.fillRect(0,0,8,8)});SP.px.u0+=.002;SP.px.v0+=.002;SP.px.u1-=.002;SP.px.v1-=.002;
  spr('glow',64,64,2,g=>E(g,32,32,32,32,RG(g,32,32,32,'rgba(255,255,255,1)','rgba(255,255,255,.42)','rgba(255,255,255,.12)','rgba(255,255,255,0)')));
  spr('shadow',80,90,1.4,(g)=>soft(g,1.4,12,'rgba(8,4,10,1)',g=>{g.beginPath();g.ellipse(40,45,24,29,0,0,TAU);g.fill()}));
  spr('cshadow',150,180,1,(g)=>soft(g,1,13,'rgba(8,4,10,1)',g=>{g.translate(15,15);g.fill(new Path2D(ARCH))}));
  spr('ring',128,128,1.6,g=>{g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){g.beginPath();g.arc(64,64,42+i*2.1,0,TAU);g.strokeStyle=`rgba(255,255,255,${.05+.09*Math.sin(i/8*PI)*(i/8+.4)})`;g.lineWidth=5;g.stroke()}});
  spr('beam',64,16,2,g=>{g.fillStyle=LG(g,0,0,0,16,'rgba(255,255,255,0)','rgba(255,255,255,.25)','rgba(255,255,255,1)','rgba(255,255,255,.25)','rgba(255,255,255,0)');g.fillRect(0,0,64,16)});
  spr('line',32,8,2,g=>{g.fillStyle=LG(g,0,0,0,8,'rgba(255,255,255,0)','#fff','#fff','#fff','rgba(255,255,255,0)');g.fillRect(0,0,32,8)});
  spr('trail',96,16,2,g=>{g.fillStyle=LG(g,0,0,0,16,'rgba(255,255,255,0)','rgba(255,255,255,1)','rgba(255,255,255,0)');g.fillRect(0,0,96,16);g.globalCompositeOperation='destination-in';g.fillStyle=LG(g,0,0,96,0,'rgba(0,0,0,0)','rgba(0,0,0,.35)','#000');g.fillRect(0,0,96,16)});
  spr('spark',32,8,2,g=>{g.translate(16,4);g.scale(1,.25);E(g,0,0,16,16,RG(g,0,0,16,'#fff','rgba(255,255,255,.7)','rgba(255,255,255,0)'))});
  for(let k=0;k<3;k++)spr('duman'+k,72,72,1.5,g=>{for(let i=0;i<15;i++){const a=rnd(TAU),r=rnd(17),s=rnd(9,18);E(g,36+Math.cos(a)*r,36+Math.sin(a)*r,s,s,RG(g,36+Math.cos(a)*r-s*.3,36+Math.sin(a)*r-s*.3,s,'rgba(255,255,255,.34)','rgba(225,215,205,.2)','rgba(180,170,165,0)'))}});
  for(let k=0;k<3;k++)spr('alev'+k,56,72,1.6,g=>{const f=(s,c)=>{g.save();g.translate(28,70);g.scale(s,s);g.rotate((k-1)*.12);PP(g,['M0 0C-26-6-26-30-12-42-12-30-4-32-4-44-4-54 2-62 8-68 6-52 24-42 22-22 21-8 12-2 0 0Z','M0 0C-22-4-28-22-20-36-16-28-10-30-8-40-6-52-10-58-6-66 8-56 14-46 14-38 20-40 22-46 22-46 30-22 18-2 0 0Z','M0 0C-24-4-24-24-14-38-6-48-2-54-4-68 12-58 10-46 12-40 16-38 18-44 18-48 28-28 22-4 0 0Z'][k],c);g.restore()};f(1,'rgba(255,255,255,.35)');f(.82,'rgba(255,255,255,.6)');f(.55,'#fff')});
  for(let k=0;k<4;k++)spr('tas'+k,40,40,1.8,g=>{const n=7,p=[];for(let i=0;i<n;i++){const a=i/n*TAU+k,r=rnd(12,18);p.push([20+Math.cos(a)*r,20+Math.sin(a)*r])}const f=(q,c)=>{g.beginPath();q.forEach(v=>g.lineTo(...v));g.closePath();g.fillStyle=c;g.fill()};f(p,'#8d7458');const m=[18,17];p.forEach((v,i)=>{const w=p[(i+1)%n],d=((v[0]+w[0])/2-20)*.6+((v[1]+w[1])/2-20)*.8;f([v,w,m],d<-4?'#d8bd92':d<5?'#a98c69':'#5e4a3b')});g.lineWidth=1.6;g.strokeStyle='#2a1c17';g.lineJoin='round';g.beginPath();p.forEach(v=>g.lineTo(...v));g.closePath();g.stroke()});
  spr('kaya',110,110,2,g=>{PP(g,'M20 34 44 10 76 8 100 34 104 68 84 98 46 104 14 82 6 54Z','#8a7a68','#231914',4);PP(g,'M20 34 44 10 76 8 64 34 34 46Z','#cbb998');PP(g,'M20 34 34 46 28 78 14 82 6 54Z','#a89679');PP(g,'M64 34 76 8 100 34 104 68 78 62Z','#7a6a5b');PP(g,'M34 46 64 34 78 62 62 88 28 78Z','#94836d');PP(g,'M78 62 104 68 84 98 46 104 62 88Z','#54473f');PP(g,'M14 82 28 78 62 88 46 104Z','#685a4e');PP(g,'M50 40 56 54 48 66M82 40 86 52','','#3b2e28',2.5);PP(g,'M24 36 45 13 72 11','','#f1e4c6',2)});
  spr('ok',84,14,2.2,g=>{PP(g,'M8 7H72','','#2a170e',4.5);PP(g,'M8 7H72','','#c98a45',2.4);PP(g,'M70 1 83 7 70 13 73 7Z','#e9f1f2','#2a170e',1.4);PP(g,'M2 1H15L21 7 15 13H2L8 7Z','#c4202a','#2a170e',1.3);PP(g,'M8 7H20','','#fff3d2',1.2)});
  spr('patla',128,128,1.7,g=>{const f=(r,q,c)=>{g.beginPath();for(let i=0;i<28;i++){const a=i/28*TAU,l=(i%2?q:r*(.82+.18*Math.sin(i*5.3)));g.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l)}g.closePath();g.fillStyle=c;g.fill()};f(62,38,'#2a0a10');f(57,34,'#c4202a');f(46,28,'#ff6a3c');f(35,22,'#ffd766')});
  for(let k=0;k<3;k++)spr('cam'+k,30,34,2,g=>{PP(g,['M4 6 24 2 28 20 12 32Z','M15 1 28 24 4 30Z','M2 10 18 2 27 14 20 31 8 26Z'][k],['#1d4fb8','#8fd4ff','#f4fbff'][k],'#0c1f57',1.6);PP(g,['M6 8 22 5 14 18Z','M15 5 20 18 9 22Z','M5 11 17 5 14 18Z'][k],'rgba(255,255,255,.55)')});
  spr('nazar',170,196,1.5,g=>{g.translate(85,98);g.scale(1,1.14);E(g,0,0,82,82,RG(g,-20,-26,104,'rgba(120,190,255,.28)','rgba(30,90,220,.40)','rgba(14,46,168,.72)','rgba(10,30,120,.9)'));for(const[r,c,w]of[[80,'#0d2a8a',5],[76,'rgba(150,215,255,.9)',2],[58,'rgba(255,255,255,.55)',5],[44,'rgba(120,205,255,.5)',5]]){g.beginPath();g.arc(0,0,r,0,TAU);g.strokeStyle=c;g.lineWidth=w;g.stroke()}g.beginPath();g.arc(0,0,68,3.5,4.6);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=7;g.lineCap='round';g.stroke();E(g,34,46,9,5,'rgba(255,255,255,.5)',-.8)});
  for(let k=0;k<2;k++)spr('buz'+k,44,120,1.8,g=>{const L=k?'M22 2 34 44 38 118H8L12 40Z':'M26 2 36 60 42 118H4L12 70Z';PP(g,L,'#6fc3ea','#1f5f92',2.5);PP(g,k?'M22 2 12 40 8 118H20Z':'M26 2 12 70 4 118H18Z','#d9f6ff');PP(g,k?'M22 2 34 44 38 118H28Z':'M26 2 36 60 42 118H30Z','#3c93cb');PP(g,'M20 24 18 84','','#fff',2)});
  spr('kar',30,30,2,g=>{g.translate(15,15);for(let i=0;i<6;i++){g.rotate(PI/3);PP(g,'M0 0V-12M0-7L-4-11M0-7L4-11','','#fff',2)}});
  spr('don',136,168,1.3,g=>{g.translate(8,8);g.save();g.clip(new Path2D(ARCH));g.fillStyle=LG(g,0,0,0,150,'rgba(225,248,255,.85)','rgba(120,200,240,.35)','rgba(200,240,255,.9)');g.fillRect(0,0,120,150);for(let i=0;i<16;i++){const x=rnd(120),y=rnd(150);PP(g,`M${x} ${y}l${rnd(-24,24)} ${rnd(-24,24)}l${rnd(-16,16)} ${rnd(-16,16)}`,'','rgba(255,255,255,.75)',1.6)}g.restore();PP(g,ARCH,'','#e9fbff',7)});
  spr('yanik',128,128,1.2,g=>{for(let i=0;i<40;i++){const a=rnd(TAU),r=rnd(34),s=rnd(8,26);E(g,64+Math.cos(a)*r,64+Math.sin(a)*r,s,s,RG(g,64+Math.cos(a)*r,64+Math.sin(a)*r,s,'rgba(16,8,8,.3)','rgba(16,8,8,0)'))}});
  spr('tug',96,96,1.6,g=>{star8(g,48,48,44);g.lineWidth=5;g.strokeStyle='#fff';g.stroke();star8(g,48,48,30);g.lineWidth=2.5;g.stroke();g.beginPath();g.arc(48,48,17,0,TAU);g.stroke()});
  spr('ruh',60,80,1.6,g=>{E(g,30,34,24,30,RG(g,30,34,30,'#fff','rgba(255,255,255,.5)','rgba(255,255,255,0)'));PP(g,'M14 40C14 14 46 14 46 40 48 60 36 56 34 78 28 62 12 62 14 40Z','rgba(255,255,255,.75)')});
  const f='Rakkas,Georgia,serif';
  for(const ch of'0123456789-+/')spr('n'+ch,ch==='-'?26:ch==='/'?28:34,48,2.2,(g,w)=>{g.font='46px '+f;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.strokeStyle='#1a0a0c';g.lineWidth=8;g.strokeText(ch,w/2,39);g.fillStyle='#fff8e6';g.fillText(ch,w/2,39);SP['a'+ch]=g.measureText(ch).width});
  spr('siper',176,204,1.4,g=>{const p='M88 4C104 16 132 26 168 26V108C168 156 128 184 88 200 48 184 8 156 8 108V26C44 26 72 16 88 4Z';PP(g,p,LG(g,0,0,176,204,'#dfe8ea','#8b9aa2','#46545c'),'#1a1416',7);PP(g,p,'','#f4fbfc',1.6);for(const[x,y]of[[24,42],[152,42],[22,104],[154,104],[46,158],[130,158]]){E(g,x,y,6,6,'#2c363c');E(g,x-1,y-1.5,4,4,'#c9d6da')}});
  for(const n of['zehir','yd','cv','savurma','vasiyet','kenet'])spr('rz_'+n,34,34,2,g=>{E(g,17,17,16,16,'#1a0f10');E(g,17,17,13.5,13.5,ARENK[n]);g.translate(8.5,8.5);g.scale(.71,.71);const p=new Path2D(IKON[n]);g.fillStyle='#fff';g.fill(p,'evenodd')});
  spr('gulle',46,46,2,g=>{E(g,23,23,20,20,'#0d0f12');E(g,23,23,17.5,17.5,RG(g,16,14,26,'#9aa6ae','#3d464d','#14181c'));E(g,16,14,4,3,'#eef5f7')});
  spr('savur',150,90,1.6,g=>{g.fillStyle=LG(g,0,0,150,0,'rgba(255,255,255,0)','rgba(255,255,255,.75)','#fff');g.fill(new Path2D('M2 78C24 24 84-6 148 14 96 18 52 40 30 84Z'))});
  spr('nota',40,40,1.6,g=>{E(g,20,20,17,17,'rgba(255,255,255,.9)');E(g,20,20,11,11,'rgba(255,255,255,.4)')});
  kartY=ay0+arow+10;
}
let kartY=0;
// savaşa girecek kartları atlasın boş kalan altına çizer
function atlasKartlar(l,h){
  ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,kartY,AN,AN-kartY);const n=l.length+3,bos=AN-kartY;let k=2.4;
  for(;k>1;k-=.1){const w=136*k+10,y=168*k+10,s=Math.floor((AN-8)/w);if(Math.ceil(n/s)*y<=bos)break}
  ax0=8;ay0=kartY;arow=0;for(const q of h)heroSprite(...q,Math.min(2,k*1.3));for(const q of l)kartSprite(...q,k);
  if(texA)gl.deleteTexture(texA);texA=texFrom(acv)}

// ---------- meydan ----------
const GW=1300;
function buildGround(){
  const N=2048,k=N/GW,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.scale(k,k);g.translate(GW/2,GW/2);
  const M=GW/2;g.fillStyle='#4a3b31';g.fillRect(-M,-M,GW,GW);
  const stone=(path,h,s,l)=>{g.fillStyle=hsl(h,s,l);g.fill(path);g.save();g.clip(path);g.lineJoin='round';g.translate(1.6,2);g.strokeStyle=hsl(h+6,s+8,l+17,.75);g.lineWidth=4;g.stroke(path);g.translate(-3.4,-4.4);g.strokeStyle=hsl(h-10,s,l-22,.75);g.lineWidth=4.5;g.stroke(path);g.restore()};
  for(let y=-M-20,r=0;y<M;y+=74,r++)for(let x=-M-rnd(90);x<M;){const w=rnd(84,150);const p=new Path2D();p.roundRect(x+2,y+2,w-4,70,7);stone(p,33+rnd(-5,5),22+rnd(-4,5),43+rnd(-5,5));x+=w}
  // Selçuklu yıldız–haç döşemesi
  const R=318,r=49,P=r*2;g.save();g.beginPath();g.arc(0,0,R,0,TAU);g.clip();g.fillStyle='#2c2521';g.fillRect(-R,-R,R*2,R*2);
  const st=(x,y,q)=>{const p=new Path2D();for(let i=0;i<16;i++){const a=i*PI/8,l=i%2?q*.765:q;p.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)}p.closePath();return p};
  const inn=r*.765,c1=Math.cos(PI/8)*inn,s1=Math.sin(PI/8)*inn,d=r*Math.SQRT1_2;
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const x=i*P,y=j*P;
    const X=x+r,Y=y+r,p=new Path2D(),t=2.4,arm=[[0,-r+t],[r-c1-t*.4,-(r-s1)+0],[r-d-t,-(r-d)-t]].map(v=>v);for(let q=0;q<4;q++){const a=q*PI/2,cs=Math.cos(a),sn=Math.sin(a);for(const[u,v]of arm)p.lineTo(X+u*cs-v*sn,Y+u*sn+v*cs);p.lineTo(X+(r-s1)*cs+(r-c1-t*.4)*sn,Y+(r-s1)*sn-(r-c1-t*.4)*cs)}p.closePath();
    stone(p,184+rnd(-6,6),34+rnd(-6,6),29+rnd(-3,4));stone(st(x,y,r-2.2),35+rnd(-4,4),27+rnd(-5,5),50+rnd(-4,4));
    g.beginPath();const q=st(x,y,r*.5);g.strokeStyle='rgba(60,36,24,.42)';g.lineWidth=2.4;g.stroke(q);g.save();g.translate(1.2,1.4);g.strokeStyle='rgba(255,236,196,.3)';g.lineWidth=1.4;g.stroke(q);g.restore()}
  g.restore();
  for(const[q,w,col]of[[R+13,30,'#241b19'],[R+13,24,'#b98d4d'],[R+13,17,'#14606a']]){g.beginPath();g.arc(0,0,q,0,TAU);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  for(let i=0;i<72;i++){const a=i/72*TAU;g.save();g.rotate(a);g.translate(R+13,0);star8(g,0,0,6.4);g.fillStyle=i%2?'#f0dcae':'#d8493c';g.fill();g.restore()}
  // toz, leke, benek
  for(let i=0;i<9000;i++){const x=rnd(-M,M),y=rnd(-M,M),s=rnd(.5,1.7);g.fillStyle=Math.random()<.5?`rgba(255,235,200,${rnd(.04,.16)})`:`rgba(30,16,12,${rnd(.05,.2)})`;g.fillRect(x,y,s,s)}
  for(let i=0;i<70;i++){const x=rnd(-M,M),y=rnd(-M,M),s=rnd(30,120);E(g,x,y,s,s*.7,RG(g,x,y,s,Math.random()<.5?'rgba(226,190,134,.13)':'rgba(40,22,18,.15)','rgba(0,0,0,0)'))}
  // güneş ve revak gölgesi
  E(g,-90,-120,620,560,RG(g,-90,-120,600,'rgba(255,220,150,.26)','rgba(255,200,120,.08)','rgba(255,200,120,0)'));
  soft(g,k,16,'rgba(22,12,34,.5)',g=>{g.rotate(.5);for(let i=-5;i<6;i++){g.beginPath();const x=i*230;g.rect(x-30,250,60,900);g.fill()}g.fillRect(-1400,470,2800,900)});
  g.fillStyle=RG(g,0,0,M*1.15,'rgba(20,10,24,0)','rgba(20,10,24,.05)','rgba(20,10,24,.7)');g.fillRect(-M,-M,GW,GW);
  return c}
