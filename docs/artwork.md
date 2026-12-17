# Holy illustration notes

The built-in OpenAI ImageGen tool produced the six original paintings below. All references are from the Holy project. The scene files are local WebP assets. The animation is a separate layer of interface motion. The Samuel film uses the illustration as a background under animated light, particles, timed text and the original voice recording.

- The landscape and Samuel reference the app’s `WelcomeArt/dawn.png`. The portrait landscape and terrace reference the new desktop panorama. The Peter scene references Samuel, and the rescue references Peter.
- The wordmark is a vector trace of the app's `Branding/holy-instagram-v2.png`. Nico and Lia use the app's DesignSystem bird paths. The backpack and Jo follow the club’s table props and avatar. The three stickers, dawn and all spoken lines are existing Holy media.
- The static share card in `public/compartilhar.jpg` can be regenerated with `node scripts/share.mjs` while the preview is running on port 3220. Use `LOCAL_URL` to override the origin. Run `node scripts/render-samuel.mjs` to rebuild `public/media/samuel.mp4` and `public/art/samuel.webp`. The render needs the locked Node modules, the Playwright Chromium browser and ffmpeg with H.264 support.
- Scripture excerpts were checked against the Holy iOS repository's local Bible files. Matthew 14:30 and 1 Samuel 3:4 use the World English Bible. Psalm 56:3 uses the Berean Standard Bible. The Portuguese lines convey meaning. The fictional scenes with Jo are original learning material.

## Trail and album

The opening three interactions adapt the slice, guest order and offer in chapter two of `trk_mesa.json`. The landing page compresses the chapter and uses short English instructions. The pizza, blade and tableware are web adaptations of `TableProps.swift` and `TerraceScene.swift`. The two postcards and collector seal from `TrailRewardSticker.swift` appear together on a single sample page. The same seal appears on a first-try win in the preview. The layout keeps a tap and keyboard alternative for drag actions.

| Audio file | Holy Club clip |
| --- | --- |
| share.m4a | d93a7c2130ca0150 |
| jo-first.m4a | 50a7d18b3cf34908 |
| nico-first.m4a | 1b819ac552492a3d |
| for-you.m4a | 8cd825f3d490e73b |

## Generation prompts

### Desktop panorama

[`public/art/valley.webp`](../public/art/valley.webp)

Expand the attached portrait artwork into a FULL-BLEED WIDE 16:10 landscape illustration for the Holy website, a premium hand-painted storybook Mediterranean panorama. Keep exactly this distinctive, warm, editorial gouache screenprint style, grainy paper texture, depth, vibrant colors and beautiful confident shapes. New landscape composition, no lettering, no UI. Widen the valley into a lake glinting in the morning sun, with a tiny distant sailboat, many layers of hazy blue hills. A charming small honey-colored hillside village with terracotta roofs, cypresses and a little church with a simple cross on the far RIGHT hill. Low ancient arches and olive trees on the far LEFT. Bright red-orange poppies, tiny white wildflowers and dark verdant stylized olive leaves frame the two bottom corners. Warm sunlit sandstone terrace along bottom fifth, empty in the middle, a small open bible with red ribbon sitting at the far left on the terrace near the flowers. Top 60% must be mostly empty sky for our future website headline. Luminous VERY LIGHT pastel sky more pale sky blue at top transitioning to warm pale butter-cream and peach at horizon, delicate paper pigment texture, a few lovely painted ivory fluffy streaks of clouds at side edges only and small golden sun off to the right. Leave the entire center of sky clean, light and empty. All top corners clean sky. The sides of the landscape can rise to 45% of the image height to frame the central empty space, center horizon low. No humans, no birds, no animals, no text, no logos, no borders. Wide landscape format, rich immersive quality.

### Portrait panorama

[`public/art/valley-mobile.webp`](../public/art/valley-mobile.webp)

Create a very tall narrow portrait companion to this exact illustration for a mobile smartphone website, 9:19 aspect ratio. The current painting is the reference and must be adapted to a tall portrait layout. Keep the very same palette, grain, style, sky colors, texture and landscape. The most important requirement is to leave the top 58% as almost completely blank pastel sky because the website will later place a black headline and a button there. The top color is light turquoise-sky-blue, fading through warm cream behind the future button (halfway down the image). A thin fluffy cloud on the far left and far right only. A little golden sun well off toward the right. Lower the horizon to 62 percent from top. The hills with the arches on the LEFT and small hilltop church with cross on the RIGHT must be low, under 57% from top. Valley water with sailboat straight ahead. The terrace fills the bottom 16 percent of the canvas, with a SMALL open bible with red ribbon near FAR LEFT tucked behind poppies, leaving the middle completely empty for our future characters. Flowers, olive branches and poppies in bottom corners. Keep everything filled all the way to all four edges. No birds, no characters, no text, no logo, no borders, no UI. Tall portrait.

### Terrace

[`public/art/terrace.webp`](../public/art/terrace.webp)

Create a new scene for the Holy learning app. Use attached image as style reference for the hand-painted gouache and rich paper grain. Horizontal landscape 5:4, immersive full bleed storybook illustration of a cozy Mediterranean rooftop pizzeria party at twilight. A SINGLE EMPTY WOODEN CHAIR stands front-facing in the exact center, visible in full from top of chair to floor, angled only very slightly toward the left. Large chair is the main subject, filling from 30% to 90% of height, unobscured flat wooden seat, viewed from slightly above, no cushion. Next to it in left foreground a table partly out of shot with red gingham picnic cloth, delicious pizza on tray with fresh basil, sparkling glass of lemonade. The table only takes up the LEFT THIRD of frame, MUST NOT cover any part of the chair. The RIGHT side of the chair has empty floor. A little distant potted olive tree on right. Warm colored festoon lights loosely strung along the top glow against a deep violet-blue early evening sky with a peach band on the horizon and a few stars, distant old town houses glowing on hills below, cool lavender mountains. Big clear stylized shapes, warm intimate lighting, vintage print texture. No characters, no other chairs, no backpack, no animals, no book, no text, no borders, no logos.

### Samuel

[`scripts/samuel.webp`](../scripts/samuel.webp)

Portrait 9:16. Create one unique still illustration for a high-end hand-animated biblical short film for the Holy app, inspired by 1 Samuel 3. The reference is for the warm Mediterranean hand-painted gouache illustration aesthetic and tactile grain ONLY. Entirely new scene at NIGHT. Close-up expressive young Samuel in a simple light cream ancient linen tunic, brown skin, large soulful dark eyes and short dark brown curls, sleeping quarters of the sanctuary with ancient warm ochre sandstone walls. Sitting up in bed, he turns, gazes upward towards a voice in the night, curious, attentive, with one hand cupped at his ear, surprised but safe. Position his striking highly readable three-quarter-profile face on the right-of-center at 50 percent of image height. Silhouette against indigo-blue night sky with tiny stars, through an arched opening on the left. A simple warm small glowing clay oil lamp with a little flame on a ledge on the lower LEFT casts rich amber and peach light across his face from the left and makes a beautiful contrast with the inky blue, deep teal and purple surroundings. Upper 25% of image is quiet deep night blue with a few tiny stars visible through the opening. The bottom 25% is simple shadowy dark blue bedding with no detail. Composition designed for a 9:16 video, all key elements including face and lamp within central 75% of width. Lyrical, premium editorial storybook art with strong graphic shapes, visible dry brush, subtle risograph screen-print texture, warm, dramatic and charming, sophisticated rather than childish. A single painted image with no typography, no subtitles, no border, no text or written words, no symbols or logo.

### Peter

[`public/art/peter.webp`](../public/art/peter.webp)

Create a NEW illustration for the Holy English app based on Matthew 14:30. WIDE 5:4 landscape composition. Main subject is the biblical fisherman Peter, a very sympathetic Middle Eastern adult man with short curly wet dark brown hair and short full beard wearing a blue-grey tunic. He is struggling to stay afloat, immersed up to his shoulders in rolling turquoise sea waves, looking up and to the right and reaching up with ONE hand asking for help. His other hand is underwater. Emphasis on his expressive big wide eyes, eyebrows furrowed, open mouth calling out, worried and hopeful. Place his head at x45%, y50%, head height about 47% of total canvas. His raised palm is clear and anatomically correct, near x77%. In the background far to the left a small ancient fishing boat on the Sea of Galilee. Backlit by luminous peach light breaking through an indigo cloud-filled dusk sky, golden highlights on the teal waves and white sea foam. Strong silhouette and beautiful brush texture. No other people visible, no lettering, no text, no UI, no borders. The image is for a story in a small app screen, simple striking composition with very readable expression. The attached picture of Samuel is the reference for the visual style ONLY, make this artwork feel like the exact same artist painted it. Tactile mid-century storybook gouache, large graphic shapes, sophisticated and charming, painterly and cinematic.

### Rescue

[`public/art/rescue.webp`](../public/art/rescue.webp)

Illustrate the NEXT PANEL of this very same story. A wide, close-up 5:4 composition with the same exact Peter, same waves, sea, boat, dusk sunlight, rich colors and tactile, expressive gouache style. This is the moment after Peter cried for help. Now a single hand and forearm in a cream-colored robe sleeve enter from the upper right corner and grasp Peter's outstretched arm firmly around the wrist, lifting him up out of the waves. Their mutual grip is very clear anatomically and occupies the central upper right area. The rescuer stays out of the frame except his arm and hand. Peter's face is slightly to left of center looking up at his helper with an expression of hope, relief, trust. Keep his face large and readable. Warm sunlight breaks through the clouds much more strongly now, lighting his face and glinting on the sea. Only two hands should be visible, firmly grasping each other for rescue, all belonging to the two attached arms. Simple and graphic like the reference, rendered for a small phone screen. Do not add text, UI, lettering, borders, white outlines or symbols.
