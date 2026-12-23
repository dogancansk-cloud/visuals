# Üç haritanın deniz maskeleri (5 m ızgara): bugün (İstanbul 3D v2), 1786 (Kauffer), 1453 → gen/masks0.npz. zkiyi.py bunları kullanır.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zgeo import *
sn = sea_today(); s86 = sea_1786(); s53, inside, gal = sea_1453()
np.savez_compressed(GEN + '/masks0.npz', now=sn, s86=s86, s53=s53, inside=inside, gal=gal)
print('deniz oranı bugün / 1786 / 1453:', sn.mean().round(3), s86.mean().round(3), s53.mean().round(3))
