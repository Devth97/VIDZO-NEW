# Public typography — 4 December 2026

Updated the public website typography using the supplied screenshot as visual direction, without copying its wording or product promises. Bold rounded sans-serif headlines use DM Sans; secondary hero text uses its light italic; expressive accent words use Playball, a connected script. Warm beige colours, existing compact layout, video previews and particle effect are preserved.

Fonts are self-hosted in `public/fonts/landing/`, with font-display: swap and explicit fallbacks. DM Sans normal 400/500/600/700 and italic 400, plus Playball 400, were obtained from Google's font distribution. Both SIL Open Font License texts are included. Source metadata: Google Fonts CSS API `family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playball&display=swap`; licenses from https://github.com/google/fonts/tree/main/ofl/dmsans and https://github.com/google/fonts/tree/main/ofl/playball.

Styles are scoped to `.public-frame`; private workspace typography and the text embedded in video templates are not changed. Original global font imports are retained for existing private screens.
