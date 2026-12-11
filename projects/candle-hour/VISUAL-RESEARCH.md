# Visual research for Candle Hour

Gathered 11 December 2026. These are references for mood, light, and what a shareable WebGPU page already looks like. They are not a shot list to copy. Frame times below are other people's published measurements, on their machines, and they are not a budget for this room.

## The room we are making, against what already shipped

The closest finished Valentine's page is Noomo ValenTime, live at [valentime.noomoagency.com](https://valentime.noomoagency.com/). Noomo published the making-of on 1 May 2025. It is a single immersive site: a mirror as a portal, a scroll from island to island, fog, and at the end a heart the visitor styles and sends as a link. White is the field. Gold and red are accents. The glass break and the heart fragments were simulated in Blender and baked, then joined to a little real-time motion. Fog was six variations written in Three.js TSL on WebGPU, which they say was a few lines once the examples were in hand. They had planned WebGL and switched during production. They also say the portal ran smoothly before they optimized it. That last line is their production note, not a promise that a heavier room will do the same. ([Noomo, 1 May 2025](https://noomoagency.com/insights/noomo-valentime-immersive-storytelling))

Candle Hour does not retell that story and does not end in a customizer. ValenTime already occupies "a magical world, then a heart you gift." The shareable thing here is the room itself: one table, set for two, at the moment the window is still blue and the candles are already lit. The service this page is a sample of is a private page for an occasion, delivered as one link.

Two smaller romantic pages show the other trap. "Will You Be My Girlfriend" (repository created 9 May 2026) is a Three.js heart backdrop, a letter, a button that runs away, and a relationship timer. "A Little Universe For You" is a press-and-hold, a galaxy that becomes a heart, and fireworks, with sound only after a gesture and a capped pixel ratio. Both are intimate and both are a card, not a room. Candle Hour stays a room. ([Will You Be My Girlfriend](https://github.com/WIZARDOF-OZ/Will_You_Be_My_Girlfriend), [A Little Universe For You](https://github.com/abu166/lovable))

## Light and particles worth stealing, and the cost that comes with them

Paul Vlassis, 2026, "I'm having bad dreams," is the particle reference that is actually a finished page: 72,000 particles in a WebGPU compute shader, Three.js and TSL, a score synthesized in the browser, and a scroll story. The subject is a child rebuilding a dream. The useful fact is the shape of the work. A large particle field can carry a feeling, and it is still one page. ([paulvl.eu](https://paulvl.eu/work/im-having-bad-dreams/))

The mist reference with a number attached is Feature Library's volumetric mist, measured 1 December 2026 on an RTX 4060 laptop, Chrome 158, 1920×1080 at a pixel ratio of 1. A quarter of a million particles, splatted into a grid and ray-marched, plus 12,000 dust motes, cost about 1.65 ms on the GPU and 0.12 ms on the CPU. Dust shows only where the light reaches it. The volume exists only inside a box. Phones were not measured yet. Their own note says a software-less desktop GPU at 1080p. That mist is a technique to know, and it is too much particle for the first candle. Candle Hour starts with dust in the candle light, a few thousand motes at most, and adds density only after a real frame time says there is room. ([Feature Library](https://featurelibrary.com/parts/volumetric-mist/))

Three.js already ships the smaller versions of the same light: screen-space godrays, and volumetric lighting that works with ordinary lights, both on the WebGPU path. Deep Abyss (June 2026) is a reminder that a whole underwater world of fog, rays, and procedural plants is an experiment, and that a living creature still reads as broken when a part of it is missing. Mood is not a reason to fill the room. ([Godrays](https://threejs.org/examples/webgpu_postprocessing_godrays.html), [Volumetric lighting](https://threejs.org/examples/webgpu_volume_lighting.html), [Deep Abyss](https://discourse.threejs.org/t/deep-abyss-underwater-experience/92214))

A November 2026 lighting kit, directed-lighting, wraps sky, dust, volumetric fog, and godrays for Three.js r183-era WebGPU (`three` 0.187 in that readme) and includes a look called golden-hour. It is a kit, not a room, and it is not published on npm yet. If it is used, it is pinned to a commit. It does not replace the scene file or the clock. ([directed-lighting](https://github.com/directed-games/directed-lighting))

## Color and the photograph this should feel like

The light recipe to copy is a photographer's, not a palette site's. At blue hour the window is cool and the lamps are about 2700 K. You expose the blue plane first, then let the warm pools sit inside it. A low fill opens the corners and does not flatten the pools. That is the whole look: one cool window, two warm flames, linen, glass, and a lot of dark. ([Twilight blend](https://lightschemes.com/setups/twilight-real-estate-blend))

A candlelit photograph puts the same idea in one frame. Warm points on a horizontal plane, gold broken into glints on glass and metal, and black that is allowed to stay black. Faces and flames are modeled. The rest of the room recedes. ([Looksift candlelit reference](https://looksift.com/gallery/reference/en/style/0139.html))

Working swatches, as a starting grade, not as a brand system:

| Role | Hex | Where it sits |
| --- | --- | --- |
| Dim room | `#1A1416` | The walls once the window light falls off |
| Bordeaux | `#4A1A24` | Cloth, a chair, the deep red that is almost brown |
| Rose wine | `#8A3A4A` | A petal, a small accent, never the walls |
| Candle flame | `#E8B86A` | The flame and the glint in the glass only |
| Linen | `#F3E6D8` | The napkin, the page type if any type is on the glass |
| Window blue | a cool grade against the 2700 K practicals | The glass, and nothing indoors |

The dinner palette is from a published swatch set for candlelit rooms. The window blue is the photographic recipe, not a sixth swatch from that set. ([Romantic candlelight dinner](https://everyhexcode.com/palettes/romantic-candlelight-dinner))

A darker "romance" UI palette (midnight velvet, garnet, antique gold) is useful as a warning. It describes websites: filigree, cards, ornamental type. That language made the first Mandir room read as a diagram of a mood. Candle Hour keeps those hues inside materials. The page chrome stays quiet.

## What the browser can actually run

As of November 2026, WebGPU is on by default in Chrome and Edge on Windows, macOS, and ChromeOS; in Safari 26 on macOS Tahoe, iOS 26, iPadOS 26, and visionOS 26; and in Firefox on Windows and on Apple silicon Macs. An iPhone has it only on iOS 26 or later, in every browser, because they share WebKit. An iPhone 14 can install that system. Phones report smaller buffer limits than a desktop GPU. Three.js `WebGPURenderer` can fall back to WebGL 2, so a shared link still opens. The compute mist will not survive that fallback at the same quality, and the room has to. A frame time from an emulator, or from a software renderer, is not the phone. ([Three.js resources, November 2026](https://threejsresources.com/webgpu/browser-support), [gpuweb wiki, edited 2 October 2026](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status), [BrowserGaming, 5 December 2026](https://browsergaming.com/guides/webgpu-on-iphone-ipad-android/))

## What this research changes in the build

The page people might forward is a held interior, not a gift customizer and not a heart made of fireworks. White-and-gold ethereal is already taken. This one is dim, warm against a blue window, and small enough to be true. Particles are dust in a light, budgeted after a real measurement. Glass breaks and cloth, if they appear at all, are baked the way Noomo baked the shatter. The live work is the light, the camera clock, and the placement.
