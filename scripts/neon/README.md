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

Gilbert préfère les traits du néon d'origine (avant décembre 2026) pour cette scène. `depuis-ancien-neon.py` suit le centre lumineux de l'ancien néon (commit 40bb8b3) et le redessine avec le tube net :

```sh
git show 40bb8b3:src/assets/images/neon/scene-scene.webp > /tmp/ancien.webp
python3 scripts/neon/depuis-ancien-neon.py /tmp/ancien.webp src/assets/images/neon/scene-scene.webp 1800 0.28 40 1200 0.015
```
