import sys, numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
from skimage.morphology import skeletonize, remove_small_objects

MED=9
PRE=0
TEX=0
FLAT=0
HOLE=0
def lines_from(src_path, out_w, k=8, min_len=40, alpha_edge=True, sr=10):
    im = Image.open(src_path).convert('RGBA')
    w,h = im.size; s = out_w / w; H = round(h*s)
    im = im.resize((out_w, H), Image.LANCZOS)
    a = np.array(im).astype(np.float32)
    rgb = a[...,:3]; al = a[...,3]/255.
    # composite on mid-grey so transparent areas are a flat colour
    comp = (rgb*al[...,None] + 128*(1-al[...,None])).astype(np.uint8)
    # remove grain: edge-preserving smoothing
    if FLAT>0:
        hsv = cv2.cvtColor(comp, cv2.COLOR_RGB2HSV)
        grey = (hsv[...,1] < FLAT*255) & (hsv[...,2] > 0.38*255) & (al > 0.5)
        grey = ndi.binary_closing(ndi.binary_opening(grey, iterations=2), iterations=3)
        comp[grey] = (150,150,150)
    if PRE>0: comp = cv2.medianBlur(comp, int(PRE))
    sm = cv2.bilateralFilter(comp, 9, 40, 9)
    sm = cv2.pyrMeanShiftFiltering(sm, sr, 28)
    lab = cv2.cvtColor(sm, cv2.COLOR_RGB2LAB)
    Z = lab.reshape(-1,3).astype(np.float32)
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0)
    _, lab_k, cent = cv2.kmeans(Z, k, None, crit, 3, cv2.KMEANS_PP_CENTERS)
    q = lab_k.reshape(lab.shape[:2])
    q = ndi.median_filter(q, size=MED)
    edge = np.zeros(q.shape, bool)
    edge[:-1,:] |= q[:-1,:] != q[1:,:]
    edge[:,:-1] |= q[:,:-1] != q[:,1:]
    if alpha_edge:
        m = al > 0.5
        m = ndi.binary_opening(m, iterations=1)
        e2 = m ^ ndi.binary_erosion(m)
        edge |= e2
    edge = ndi.binary_closing(edge, iterations=2)
    if HOLE>0:
        lab_, n_ = ndi.label(~edge)
        sizes = ndi.sum(np.ones_like(lab_), lab_, index=np.arange(n_+1))
        small = sizes < HOLE
        small[0] = False
        edge |= small[lab_]
        # solid blobs (dense texture) -> keep only their outline
        solid = ndi.binary_opening(edge, iterations=4)
        edge &= ~ndi.binary_erosion(solid, iterations=1)
    if TEX>0:
        dens = ndi.gaussian_filter(edge.astype(np.float32), 14)
        edge &= dens < TEX
    sk = skeletonize(edge)
    sk = remove_small_objects(sk, max_size=min_len, connectivity=2)
    return sk, al

def render(sk, out, out_w, tube_w=4.5, core_w=1.8, g1s=3.0, g2s=11.0, pad=0.04,
           c1=(168,82,240), c2=(143,176,255), core_col=(246,236,255)):
    h,w = sk.shape
    f0 = w / out_w
    p = int(round(max(max(h,w)*pad, 2.6*g2s*f0)))
    sk = np.pad(sk, p)
    h,w = sk.shape
    f = w / (out_w)          # detect px per output px
    d = ndi.gaussian_filter(ndi.distance_transform_edt(~sk), 1.3)
    tube = np.clip((tube_w*f)/2 - d + 0.5, 0, 1)
    corea = np.clip((core_w*f)/2 - d + 0.5, 0, 1)
    yy,xx = np.mgrid[0:h,0:w]
    t = np.clip((yy/h*0.7 + xx/w*0.3), 0, 1)[...,None]
    col = np.array(c1)*(1-t) + np.array(c2)*t
    glow_col = np.array((166,75,235))*(1-t) + np.array((110,139,255))*t
    g1 = np.clip(ndi.gaussian_filter(tube, g1s*f)*1.5, 0, 1)*0.75
    g2 = np.clip(ndi.gaussian_filter(tube, g2s*f)*2.2, 0, 1)*0.35
    alpha = 1-(1-g1)*(1-g2)
    rgb = glow_col*alpha[...,None]
    rgb = rgb*(1-tube[...,None]) + col*tube[...,None]
    alpha = alpha*(1-tube) + tube
    rgb = rgb*(1-corea[...,None]) + np.array(core_col)*corea[...,None]
    alpha = np.maximum(alpha, corea)
    pm = np.dstack([rgb, alpha*255]).astype(np.float32)
    oh = round(h/f)
    # resize premultiplied channels, then un-premultiply
    chans = [np.array(Image.fromarray(pm[...,i]).resize((out_w, oh), Image.LANCZOS)) for i in range(4)]
    A = np.clip(chans[3],0,255)
    rgbo = np.dstack(chans[:3])
    straight = np.where(A[...,None]>0.5, rgbo/np.maximum(A[...,None]/255,1e-3), 0)
    o = np.dstack([np.clip(straight,0,255), A]).astype(np.uint8)
    Image.fromarray(o,'RGBA').save(out, quality=90, method=6) if out.endswith('.webp') else Image.fromarray(o,'RGBA').save(out)

if __name__ == '__main__':
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out')
    ap.add_argument('--detect', type=int, default=1100)
    ap.add_argument('--out-w', type=int, required=True)
    ap.add_argument('--k', type=int, default=4)
    ap.add_argument('--min-len', type=int, default=220)
    ap.add_argument('--sr', type=int, default=20)
    ap.add_argument('--tube', type=float, default=4.5)
    ap.add_argument('--core', type=float, default=1.5)
    ap.add_argument('--g1', type=float, default=3.0)
    ap.add_argument('--g2', type=float, default=11.0)
    ap.add_argument('--med', type=int, default=9)
    ap.add_argument('--pre', type=float, default=0)
    ap.add_argument('--tex', type=float, default=0)
    ap.add_argument('--flat', type=float, default=0)
    ap.add_argument('--hole', type=int, default=0)
    a = ap.parse_args()
    MED=a.med; PRE=a.pre; TEX=a.tex; FLAT=a.flat; HOLE=a.hole
    sk, al = lines_from(a.src, a.detect, k=a.k, min_len=a.min_len, sr=a.sr)
    render(sk, a.out, a.out_w, a.tube, a.core, a.g1, a.g2)
