# Approved visual sources

`brand/` contains the full-resolution transparent PNG wordmark and orange-marked X masters. PNG recompression preserves every decoded pixel. The small runtime WebP exports remain in `assets/brand/`.

`references/` retains the selected Iron & Ember courtyard mockup and chosen logo concept. They were converted to lossless WebP at their original dimensions; decoded RGBA pixels were verified byte-for-byte against the PNGs. Rejected directions and superseded gameplay screenshots were removed.

The editable pixel font source is `tools/build-pixel-font.py`. Run `npm run font` to regenerate the runtime WOFF, or `python3 tools/build-pixel-font.py --ttf /path/to/editable.ttf` for a TrueType editing export. WOFF compression retains all original font tables and glyphs.
