import sys; import os; sys.path.insert(0,os.path.dirname(__file__))
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
from skimage.morphology import skeletonize, remove_small_objects
import neon
src,out,DW=sys.argv[1],sys.argv[2],int(sys.argv[3]); thr=float(sys.argv[4])
im=Image.open(src).convert('RGBA'); w,h=im.size
im=im.resize((DW,round(h*DW/w)),Image.LANCZOS)
a=np.array(im).astype(np.float32)
lum=(a[...,:3].mean(-1)/255)*(a[...,3]/255)
lum=cv2.GaussianBlur(lum,(0,0),2)
# ridge = bright tube centre: local max relative to neighbourhood
bg=ndi.gaussian_filter(lum,12)
ridge=(lum>thr)&(lum>bg+float(sys.argv[7]))
ridge=ndi.binary_closing(ridge,iterations=2)
sk=skeletonize(ridge); sk=remove_small_objects(sk,max_size=int(sys.argv[5]),connectivity=2)
Image.fromarray((ridge*255).astype(np.uint8)).save('ridge.png')
neon.render(sk,out,int(sys.argv[6]))
