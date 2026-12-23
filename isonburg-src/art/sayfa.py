"""Nano Banana için örnek sayfalar: ../nano/*.png  (macenta zemin, her hücrede bir çizim)
python3 art/sayfa.py"""
import json,os
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.join(HERE,'..'); OUT=os.path.join(ROOT,'nano'); os.makedirs(OUT,exist_ok=True)
SAYFA={   # ad: (sütun, satır, çizimler, gece var mı)
 '01_evler':(3,2,['house0','house1','house2','big0','big1','big2'],1),
 '02_isyerleri':(3,2,['wood','quarry','fisher','store','well','market'],1),
 '03_savunma_kaya':(3,2,['tower','barracks','rubble','rock0','rock1','rock2'],1),
 '04_tarlalar':(3,2,['field0','field1','field2','field3','field_dry','field_circle'],0),
 '05_agaclar':(3,3,['pine0','pine1','pine2','oak0','oak1','oak2','birch0','bush','stump'],0),
 '06_gizemler_1':(3,2,['ruins','circle','otower','wreck','cave','hermit'],0),
 '07_gizemler_2':(3,2,['mring','bones','rune','cart','graves','gwell'],0),
 '08_gizemler_3':(3,2,['statue','galata','star','ghostboat','flowers','shrooms'],0),
 '10_yeni_binalar':(3,2,['rich0','rich1','inn','saw','mill','orchard'],1),
 '09_simgeler':(5,4,['i_wood','i_stone','i_wheat','i_fish','i_gold','i_people','i_happy','i_mid','i_sad','i_sick','i_sun','i_moon','i_book','i_trade','i_shield','i_goal','i_water','i_food','i_bandit','hammer'],0),
 '11_simgeler_2':(3,1,['i_plank','i_bread','i_fruit'],0),
}
CELL=672; BG=(255,0,255)
if __name__=='__main__':
    at=Image.open(os.path.join(ROOT,'out','atlas.png')).convert('RGBA'); J=json.load(open(os.path.join(ROOT,'out','atlas.json')))
    for ad,(c,r,L,gece) in SAYFA.items():
        cell=CELL if c<5 else 400 ; ic=ad.startswith('09')
        for g in [0]:
            im=Image.new('RGB',(c*cell,r*cell),BG)
            for i,n in enumerate(L):
                m=J[n+'~l'] if g and n+'~l' in J else J[n]; k=max(1,min(16,int(cell*(.62 if ic else .8)/max(m[2],m[3])))); s=at.crop((m[0],m[1],m[0]+m[2],m[1]+m[3])).resize((m[2]*k,m[3]*k),0)
                im.paste(s,((i%c)*cell+(cell-s.width)//2,(i//c)*cell+(cell-s.height)//2),s)
            im.save(os.path.join(OUT,ad+('_gece' if g else '')+'.png'),optimize=True)
        print(ad,im.size)
