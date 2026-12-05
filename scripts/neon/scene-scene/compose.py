import sys; import os; sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..'))
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import neon
D='src/assets/images/danse/'
neon.PRE=7; neon.HOLE=2500
sk_env,_=neon.lines_from(D+'scene-scene.webp',1800,k=6,min_len=200,sr=20)
neon.PRE=0; neon.HOLE=0
H,W=sk_env.shape
m=np.load('mask.npy')
ys,xs=np.nonzero(m); top,bot=ys.min(),ys.max(); left,right=xs.min(),xs.max()
stage=int(float(sys.argv[1])*H)
rem=ndi.binary_dilation(m,iterations=int(sys.argv[2]))
yy,xx=np.mgrid[0:H,0:W]
rem&=yy<stage
feet=(yy>=stage)&(yy<stage+int(0.07*H))&(xx>left+0.15*(right-left))&(xx<right)
rem|=feet
env=sk_env&~rem
lab,n=ndi.label(env,structure=np.ones((3,3)))
for i,sl in enumerate(ndi.find_objects(lab)):
    if sl is None: continue
    y0_,y1_=sl[0].start,sl[0].stop
    if y1_<stage+5 and (y1_-y0_)<0.45*H: env[lab==i+1]=False
# toprock figure
src=sys.argv[3]
fig=Image.open(D+src); fw,fh=fig.size
targetH=int(float(sys.argv[4])*(stage+0.04*H-top))
dw=round(fw*targetH/fh)
sk_f,al=neon.lines_from(D+src,dw,k=4,min_len=150,sr=20)
fh2,fw2=sk_f.shape
cx=int((left+right)/2)+int(sys.argv[5]); by=stage+int(0.045*H)
y0=by-fh2; x0=cx-fw2//2
out=env.copy()
# occlude env behind the figure silhouette
sil=ndi.binary_fill_holes(ndi.binary_closing(al>0.5,iterations=4))
reg=np.zeros_like(out); reg[y0:y0+fh2,x0:x0+fw2]=sil
out&=~ndi.binary_dilation(reg,iterations=6)
out[y0:y0+fh2,x0:x0+fw2]|=sk_f
np.save('sk_final.npy',out)
neon.render(out,'src/assets/images/neon/scene-scene.webp',1200)
