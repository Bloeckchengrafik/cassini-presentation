# Cassini presentation

Slidev deck generated from `frames/`.

```bash
npm install
npm run dev
```

Files are ordered with natural numeric sorting, so `Frame 2` comes before `Frame 10`.

- An image file creates a full-frame slide.
- A YAML file with the same basename as an image adds Slidev frontmatter to that slide.
- A standalone YAML file creates a descriptor-driven slide.

Example sidecar metadata (`Frame 2.yaml`):

```yaml
transition: fade-out
zoomTarget: map-detail
```

Example standalone slide descriptor:

```yaml
slide: embed
src: https://example.com
transition: slide-left
```

Run `npm run slides` to inspect the generated `slides.md`. The dev, build, and export scripts regenerate it automatically.
