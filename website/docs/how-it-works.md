---
description: How Explana lays a surface flat, what distortion means, how lengths and areas are corrected, and the limits of the method.
---

# How it works

## One sheet, triangle by triangle

A 3D survey describes a surface with many small triangles, each with its piece of texture. Explana lays all of them on a plane, joined as they were and without overlaps. The result is one continuous image: the **surface map**.

The surface is not replaced by a cylinder, a sphere or another ideal shape. The triangles are those of your survey.

<figure markdown>
![Cloister vault and dome, each as a 3D surface, an orthophoto and a surface map. Equal round spots shrink toward the walls in the orthophoto and stay recognizable on the surface map](assets/images/figure-spots-1800.webp){ width="1800" height="1656" }
<figcaption>Equal spots on two simulated surfaces. In the orthophoto, the spot near the wall (C) keeps 37% of its area. The colors show where the image is smaller (blue) or larger (red) than the surface.</figcaption>
</figure>

## What distortion means

Peel an orange and press the peel on a table: it tears or stretches. Most curved surfaces behave in the same way. Some distortion remains in any flat image of them.

Explana keeps it low, by balancing changes of area and changes of angles. Then it tells you how much is left at every point:

- **Area**: how much larger or smaller a detail looks on the map.
- **Angle**: how much its shape changes.
- **Length**: how much lengths change.
- **Resolution**: how large a pixel of the map is on the surface.

## Why measurements do not depend on it

Behind the image, the program keeps the link between each point of the map and its triangle on the mesh. A drawing is cut by the triangles, and each piece is carried back to the mesh. This is how lengths and areas are corrected.

**Distortion changes how a drawing looks, not what it measures.**

<figure markdown>
![A triangle of the mesh and its image on the map; an outline and a line drawn on the map are divided by the triangles and carried back to the mesh](assets/images/figure-measure-1800.webp){ width="1800" height="1304" loading="lazy" }
<figcaption>From the mesh to the map (a, b), and how an outline and a line are measured (c). The paper will explain the symbols.</figcaption>
</figure>

## Orthophoto and surface map

<figure markdown>
<video controls muted playsinline preload="none" poster="assets/images/comparison-poster-1920.webp" width="1920" height="1080" aria-label="Comparison of the orthophoto and the surface map of an umbrella vault. No sound.">
<source src="assets/videos/comparison.webm" type="video/webm">
<source src="assets/videos/comparison.mp4" type="video/mp4">
</video>
<figcaption>The umbrella vault of Castel Masegra, as an orthophoto and as a surface map. The video has no sound.</figcaption>
</figure>

<figure markdown>
<video controls muted playsinline preload="none" poster="assets/images/comparison-dome-poster-1920.webp" width="1920" height="1080" aria-label="Comparison of the orthophoto and the surface map of a dome. No sound.">
<source src="assets/videos/comparison-dome.webm" type="video/webm">
<source src="assets/videos/comparison-dome.mp4" type="video/mp4">
</video>
<figcaption>A dome. The model has no scale, so the sizes are given as a share of the true ones. <span class="small">Model by A. Farina, published on Sketchfab, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, edited by the authors</span></figcaption>
</figure>

<figure markdown>
<video controls muted playsinline preload="none" poster="assets/images/comparison-relief-poster-1920.webp" width="1920" height="1080" aria-label="Comparison of the orthophoto and the surface map of a carved relief. No sound.">
<source src="assets/videos/comparison-relief.webm" type="video/webm">
<source src="assets/videos/comparison-relief.mp4" type="video/mp4">
</video>
<figcaption>A carved relief. The sides of the head, hidden or compressed from the front, are laid out beside the face. The scale of the model was not verified, so the sizes are given as a share of the true ones.</figcaption>
</figure>

## Limits

- **One sheet.** Explana flattens surfaces that open like a sheet with one border. It recognizes the others when you open them. They must first be split in another program.
- **The survey comes first.** Measurements are exact with respect to the mesh, and the mesh is only as good as the survey.
- **The distortion announced at the start is an estimate**, made on a simplified copy of the model. On deeply carved surfaces the finished map can be somewhat more distorted. The layers delivered with the map give the actual values.
- **The check can be slow** on surfaces crossed by hundreds of small openings.
- **Tubular parts** closed at one end are strongly stretched. Explana recognizes them and suggests a cut.
- **No new detail.** The map cannot show more than the survey recorded.
- **It is not a plan.** The scale of the image changes from place to place, so distances are measured in the program and not with a ruler on the print.
