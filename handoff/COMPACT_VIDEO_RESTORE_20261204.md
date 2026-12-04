# Compact video references and particle title — 4 December 2026

Added one compact reference-video row below the hero. The product close-up, character animation and vending-machine reveal come from `new assets`; the creator-style opening comes from `ugs assets/more-4.mp4`. Originals remain untouched. Website copies are under `public/media/inspiration/`, with locally extracted JPEG posters. FFmpeg copied the video stream without re-encoding and removed all audio tracks; each output was checked to contain only a video stream.

These are user-supplied creative references, not VIDZO customer results or a demonstration of current generation capabilities. Visible labels make this distinction. The original sources include third-party brands; no new endorsement, licensing or output claim is made. They are not inserted into editable ad templates or customer exports.

All four previews use muted, inline, looping autoplay, with no native controls or pause buttons. Existing shared playback logic only loads visible videos, pauses them off-screen/in hidden tabs, and shows posters for reduced-motion or data-saving preferences. Mobile uses a horizontal swipe row rather than a vertical stack.

The particle-text effect is restored above the dinosaur walkthrough with the heading “Your brand. In motion.” and a compact product/format chip. It replaces the previous heading, preserving the short page. The screen-reader heading and pre-canvas fallback remain ordinary HTML text. No unrelated black-hole example topic is copied from the inspiration screenshot.

## Original fan restored

The default collection now restores the original seven product-story videos: street tote, truck reveal, cat bed, poolside bag, headphones, web sneakers and checkered mug. All existing files are reused from `public/media/references/`. A second collection selector retains the four newer references in the same section. Desktop uses the requested fan arrangement with inset space for the rotated edge cards; mobile uses horizontal swipe. Both collections autoplay silently without video controls. Browser verification confirmed all seven original videos playing with muted=true and controls=false, collection switching, and no page-wide overflow at 320/390/768/1440 px. Production build passed.
