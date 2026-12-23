import cv2,numpy as np
NAMES={'sayo':['lantern','down','reach','seat'],'deniz-stand':['pocket','reach','ladle'],'deniz-sit':['seat','phone','bar'],'kenji':['smile','stern'],'mika':['up','cup']}
for sheet,names in NAMES.items():
    im=cv2.imread(f'src2/{sheet}.jpg').astype(np.float32); b,g,r=im[...,0],im[...,1],im[...,2]
    bg=np.median(im[:60].reshape(-1,3),0); G0=bg[1]-max(bg[0],bg[2])
    green=g-np.maximum(r,b)
    seed=(green>44).astype(np.uint8)
    # keep only real background: big areas, not the painted leaves
    n,lab,st,_=cv2.connectedComponentsWithStats(seed,connectivity=4)
    hue_ok=np.zeros(n,bool)
    for i in range(1,n):
        m=lab==i if st[i,4]<4000 else None
        hue_ok[i]=st[i,4]>=4000 or (st[i,4]>=30 and np.median(green[m])>70 if sheet=='sayo' else st[i,4]>=8)
    seed=hue_ok[lab].astype(np.uint8)
    near=cv2.dilate(seed,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    a=np.ones(g.shape,np.float32); k=1-np.clip(green/(G0*.94),0,1); a[near>0]=k[near>0]
    core=cv2.erode(seed,np.ones((3,3),np.uint8)); a[core>0]=0
    a=np.clip((a-.10)/.84,0,1)
    F=(im-(1-a[...,None])*bg)/np.maximum(a[...,None],.2); F=np.clip(F,0,255)
    wide=cv2.dilate(seed,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)))
    lim=np.maximum(F[...,0],F[...,2])
    F[...,1]=np.where(wide>0,np.minimum(F[...,1],lim),F[...,1])
    al=(a*255).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats((al>40).astype(np.uint8),connectivity=8)
    big=[i for i in range(1,n) if st[i,4]>6000]; keep=np.isin(lab,big); print(sheet,bg,[tuple(st[i,:5]) for i in big])
    # group parts (lantern hangs on a thin cord) by x-order into the expected number of figures
    big.sort(key=lambda i:st[i,0]+st[i,2]/2)
    groups=[[i] for i in big]
    while len(groups)>len(names):
        gaps=[]
        for j in range(len(groups)-1):
            r1=max(st[i,0]+st[i,2] for i in groups[j]); l2=min(st[i,0] for i in groups[j+1]); gaps.append(l2-r1)
        j=int(np.argmin(gaps)); groups[j]+=groups.pop(j+1)
    al=np.where(cv2.dilate(keep.astype(np.uint8),np.ones((5,5)))>0,al,0).astype(np.uint8)
    for nm,gr in zip(names,groups):
        x0=min(st[i,0] for i in gr)-4; y0=min(st[i,1] for i in gr)-4; x1=max(st[i,0]+st[i,2] for i in gr)+4; y1=max(st[i,1]+st[i,3] for i in gr)+4
        x0=max(x0,0);y0=max(y0,0)
        m=np.zeros_like(al); 
        for i in gr: m[lab==i]=1
        m=cv2.dilate(m,np.ones((5,5),np.uint8))
        out=np.dstack([F.astype(np.uint8),al*m])[y0:y1,x0:x1]
        cv2.imwrite(f'cut/{sheet.split("-")[0]}-{nm}.png',out); print(' ',nm,out.shape)
