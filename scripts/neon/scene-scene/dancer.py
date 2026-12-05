import sys; import os; sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..'))
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
from skimage.morphology import skeletonize, remove_small_objects, convex_hull_image
import neon
SRC='src/assets/images/danse/scene-scene.webp'
W=1800
im=Image.open(SRC).convert('RGBA'); w,h=im.size; s=W/w; H=round(h*s)
im=im.resize((W,H),Image.LANCZOS); a=np.array(im)
al=a[...,3]/255.
rgb=(a[...,:3]*al[...,None]+40*(1-al[...,None])).astype(np.uint8)
rgb=cv2.medianBlur(rgb,9)
hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV).astype(np.float32)
Hh,S,V=hsv[...,0]*2,hsv[...,1]/255,hsv[...,2]/255
purple=(Hh>235)&(Hh<300)&(S>0.30)          # hoodie + saturated lavender
lav=(Hh>230)&(Hh<290)&(S>0.16)&(V>0.6)     # pants
tr=ndi.binary_opening(al<0.15,iterations=2)
tl,tn=ndi.label(tr)
border=set(np.unique(np.concatenate([tl[0],tl[-1],tl[:,0],tl[:,-1]])))
tsz=ndi.sum(tr,tl,range(1,tn+1))
ok=np.zeros(tn+1,bool)
for i,sz in enumerate(tsz):
    if (i+1) not in border and 800<sz<200000: ok[i+1]=True
dark=ok[tl]                               # hair, shoes, beard
skin=(Hh>5)&(Hh<45)&(S>0.2)&(V>0.45)
m=(purple|lav|dark|skin)
# dancer zone: above the stage top, inside beam region
yy,xx=np.mgrid[0:H,0:W]
zone=(yy< int(H*float(sys.argv[1]) ))&(xx>W*0.25)&(xx<W*0.75)
m&=zone
low=(yy>int(H*float(sys.argv[3])))
m&=~(low&~dark)
m=ndi.binary_opening(m,iterations=3)
m=ndi.binary_closing(m,iterations=6)
lab,n=ndi.label(m); sizes=ndi.sum(m,lab,range(1,n+1))
keep=np.zeros(n+1,bool); keep[1+np.argmax(sizes)]=True
for i,sz in enumerate(sizes):
    if sz>0.006*sizes.max(): keep[i+1]=True
m=keep[lab]; m=ndi.binary_fill_holes(m)
m=ndi.binary_opening(m,iterations=7)
Image.fromarray((m*255).astype(np.uint8)).save('mask.png')
np.save('mask.npy',m)
# class map inside dancer
cls=np.zeros((H,W),np.uint8)
cls[lav]=1; cls[purple]=2; cls[skin]=3; cls[dark]=4
cls[~m]=0
cls=ndi.median_filter(cls,size=15)
edge=np.zeros((H,W),bool)
edge[:-1,:]|=cls[:-1,:]!=cls[1:,:]; edge[:,:-1]|=cls[:,:-1]!=cls[:,1:]
edge|= m ^ ndi.binary_erosion(m)
edge=ndi.binary_closing(edge,iterations=2)
sk=skeletonize(edge); sk=remove_small_objects(sk,max_size=int(sys.argv[2]),connectivity=2)
np.save('skd.npy',sk)
