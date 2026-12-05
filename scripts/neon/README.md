# Illustrations néon

`neon.py` transforme les illustrations couleur de `src/assets/images/danse/` en néons nets dans `src/assets/images/neon/`.

Principe (comme un vrai tube de néon) :
1. on retrouve les contours du dessin (couleurs simplifiées, grain retiré, contour de la silhouette pour que pieds et mains restent fermés) ;
2. on les réduit à une ligne d'un pixel, puis on dessine un tube d'épaisseur constante ;
3. trois couches : un cœur presque blanc, le tube violet → bleu, et deux halos (un serré, un large et léger) ;
4. on dessine à haute résolution puis on réduit à 2 fois la taille d'affichage, pour des traits nets sur écran Retina.

Régénérer (Python 3.11+, `pip install opencv-python-headless scikit-image scipy numpy pillow`) :

```sh
grep -v '^#' scripts/neon/jobs.txt | while read f d o x; do
  python3 scripts/neon/neon.py src/assets/images/danse/$f src/assets/images/neon/${f%.*}.webp --detect $d --out-w $o $x
done
```

## Scène (temps 5)

Le danseur d'origine de `scene-scene` donnait trop de contours parasites (grain du projecteur, traînées de mouvement). Le décor (projecteur, scène, public) vient de l'illustration, et le danseur est remplacé par le tracé épuré de `toprock` posé sur la scène :

```sh
python3 scripts/neon/scene-scene/dancer.py 0.80 260 0.665   # repère la place du danseur (mask.npy)
python3 scripts/neon/scene-scene/compose.py 0.665 30 toprock.png 1.0 0
```
