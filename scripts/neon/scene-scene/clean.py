import sys; import os; sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..'))
import numpy as np
from scipy import ndimage as ndi
from skimage.morphology import remove_small_objects
import neon
D='src/assets/images/danse/'
neon.PRE=7; neon.HOLE=2500
sk,_=neon.lines_from(D+'scene-scene.webp',1800,k=6,min_len=200,sr=20)
H,W=sk.shape
m=np.load('mask.npy')
stage=int(float(sys.argv[1])*H)
keep=ndi.binary_dilation(m,iterations=int(sys.argv[2]))
yy,xx=np.mgrid[0:H,0:W]
# long components (beam lines, stage) stay; other strokes above the stage must be on the dancer
lab,n=ndi.label(sk,structure=np.ones((3,3)))
out=sk.copy()
zone=(yy<stage)&~keep&(xx>.22*W)&(xx<.80*W)
prot=np.zeros_like(sk)
for y in range(stage):
    xs=np.nonzero(sk[y,int(.15*W):int(.85*W)])[0]
    if len(xs):
        for x in (xs.min(),xs.max()):
            x+=int(.15*W); prot[y,max(0,x-6):x+7]=True
out[zone&~prot]=False
out=remove_small_objects(out,max_size=int(sys.argv[3]),connectivity=2)
neon.render(out,'src/assets/images/neon/scene-scene.webp',1200)
