# HOW A DIGITAL MANDIR WAS MADE (Key's own history notes, supplied 2026-12-10)

Repo when these notes were written: https://github.com/MaterDev/digital-mandir
Local then: /Users/key/Code/digital-mandir
Code now: the digital-mandir folder in https://github.com/MaterDev/study-hub_projects (`/Users/key/Code/StudyHub/projects/digital-mandir`)
Live: https://a-digital-mandir.netlify.app
An evening of work in Cursor. One static site. No server.

## WHAT KEY ASKED FOR
A digital temple. A rendered mandir. Study the Tibetan Buddhist shrine at the Minneapolis Institute of Art, look at pictures, and try to recreate it in 3D. Also make a page that advertises it the way Mia presents a special exhibition. Deliver it as one HTML file. Other shrines could be used if the Mia room was not enough.

## WHAT IT BECAME
The advertisement page was dropped. The room was reimagined as a small, dim, dense Shiva–Shakti shrine in a tantric register, mixing Nepalese temple density with Vajrayana and Shakta objects, organized rather than piled. The Mia room stayed the reason the project exists. It is an independent study. It is not the museum's site, and it was not treated as a consecrated shrine.

## WHAT THE REPO IS
index.html is the page. shiva-shakti-assets/scene.js is the room. Three.js r0.152.2 from jsDelivr, one canvas, GLTFLoader. A single-file bake of the whole site was made and is not what gets deployed. The live site is the page, the share image, and the asset folder.

## THE ROOM'S RULES
Lingam and yoni at the center. Facing the altar, Shakti is on Shiva's left, which is the viewer's right. Ganesha is met first, on the viewer's left. Vajrayana implements on the viewer's left. Shakta objects on the viewer's right. A Sri Yantra stands upright. It is never underfoot. Deities sit above a seated person's head. Lamps are an odd number. Offerings stay on the altar. Sacred objects never sit on the bare floor. The floor is for the person, a rug, and cushions. Wooden walls, niches, shelves, tapestries, dim light from the ceiling plus the diya flames. Complex ritual objects are downloaded models. Simple pots, tables, and cushions may be built, and they must be textured. Artwork must not pass through walls.

Left out, and meant to stay out: the Mia-style landing page, prayer flags, white cloth strips, the bull on the floor, the music stand, ceiling plants and ivy, a second lingam or a journey button on the floor, and cloning the same three statues across the shelves.

## THE FIRST ROOM
The first room was procedural geometry. It read as a diagram: flat light, invented pictures, simple shapes. Key said the lighting did not seem real, and he wanted real models, better textures, and real artwork that belonged together. The room was still not dense. Incense was missing. Flames looked fake. Surface textures looked fake. He said spaces like this are full of sacred and ritual objects. The back wall needed detail, as if the viewer were sitting down.

## THE TURN
He dropped the landing page. He only wanted the 3D experience, with no click-through into it. Objects were repeating. Light should come from the ceiling and still feel ambient. He reimagined the whole thing as a shrine to Shiva–Shakti, in the style of tantra, and asked for the rules of those spaces so it would be built respectfully. He pointed back at the Mia room: things on walls, tables, shelves of gods, deities, and leaders, dense and dim because it is a small ritual space. He wanted zoom. He wanted more kinds of objects, and he did not want the same statue reused. Walls should be wood, with more hangings. He asked for subagents. Artwork must not collide with walls. Flags and white cloth strips looked fake.

He narrowed the mix: Nepalese temples, with Vajrayana and Shiva–Shakti, dense but organized.

The models still looked untextured and primitive. He wanted open models for anything with complex geometry. Code-built shapes were acceptable for simple vases, not for ritual objects. He wanted a large rug. He called the space sparse.

He disliked the bull on the floor and had it removed. Small tables could hold devotional items. He asked for a harmonium, the player's seat, a music stand, a donation box, and floor pillows. The music stand was removed and was not wanted back.

He wanted the walls and the ceiling as full as a reference room, in this theme. Shelf decorations looked bad and untextured. He wanted niches: more murtis, art, and pictures of gurus honored in contemporary tantra, mostly on the side shelves.

## PLANTS
He asked for plants of different sizes, including ones hanging from the ceiling, lush at the sides, not blocking the center, and not passing through walls or objects. Floor flowers should be tall ones that belong on a floor. Table plants should be smaller. He wanted variety, and ivy that flows down.

The hanging models were placed upside down, pots in the air and stems sticking up. He said if a model could not hang that way, choose a different ceiling plant. He then asked for vines that creep along the ceiling, with curving stems. They still looked bad. He had the ceiling plants removed. Floor and table plants stayed.

## THE PICTURE PASS
He marked the picture directly. One patch was unreadable. Another was untextured. Both side walls were too bare and needed sacred art, gurus, and Hindu and Vajrayana images. The shelves needed smaller, diverse murtis. The harmonium belonged lower. He wanted meditation pillows on the floor.

Named people for the side walls: Sthaneshwar Timalsina, Vivekananda, Ramakrishna, and other recognizable figures from modern tantra in those lineages. He supplied the Timalsina portrait to use. A photo of a living person was not used except that portrait. A Gayatri Timalsina suit photo that had been tried was taken out. Historical figures were used when the file itself was public domain. CC-BY models carry a credit. CC-BY-SA and copyrighted calendar art were avoided.

He asked for the OM chant, looping, with a pause button. The track is Pixabay, "Cosmic soul (OM CHANTING)," by RibhavAgrawal. A click on the canvas must not start the chant, because that fights the journey track.

He kept asking for more murtis on the side shelves: gold and silver, different deities, real textured models, museum pieces when those were the ones that existed, bigger models scaled down to fit. The same statues were being reused. Kali did not turn up as a usable download. The shelves were not refilled by cloning Ganesha, the Kamakura Buddha, and the garden Buddha.

## THE JOURNEY
He asked for a creative mode that manipulates the framebuffer, not objects dropped into the room. It starts from the Shiva lingam already on the altar. Hover: a white undulating glow, and the words "Take the journey." The click starts this track, faded in as the camera moves into place: Pixabay, "hyper garden," by Musinova. He asked that the effects be studied, especially the glass, so they would feel real.

The sequence, as he revised it:

The camera navigates to a seat. It does not pop. It overshoots a little zoomed out, with a curvilinear distortion, and that distortion holds until the kaleidoscope starts. There is no plain gap.

Glass breaks just after the click and lasts a few seconds while glitches come in. The glass is a pane in front of the room. The shards move. The scene does not fall. The break is centered on the red dot on the lingam. On a large desktop the glass covers the whole viewport.

Glyphs run through the whole sequence. They are small, thin, short-lived, and glassy, in the colors of the shrine.

A five-sided kaleidoscope eases in. Panels come from the sides. They do not pop. The seams are hairline. The kaleidoscope starts before the glass has finished breaking. During it the camera moves slowly in and out and sways left and right, and it is back at center by the end. The effects pulse with the music.

Then elemental effects from the edges of the screen, physical and realistic: fire, lightning, water, wind. About five seconds each. They overlap and crossfade. The shrine stays visible.

Then a black hole. He pointed at the black hole in Rock 'Em Sock 'Em as the look: gravity, a lens of the shrine, an empty horizon, a photon ring. The disk is hot white-gold. It reacts to the beat. It has an aura of screen distortion and electromagnetic flares. As it finishes, a sun in the center consumes it, with beams. Chromatic aberration flickers and shifts. The sun disperses back into the room.

At the end, the cracks run backward and the glass reassembles, a little before the song is over, fading in and out. Smoke stops for the ride and returns after. The journey music fades out and the OM chant fades back. They do not play at full volume together. The pause button pauses whichever track is in front. A clean frame of the seated room is saved so the return can fade to it. The camera eases back.

The centered line began as "This is what you chose..." He changed it to KARMA, then to the Sanskrit word कर्म with a caption in parentheses, and he asked for both to be a little bigger. The font is Amita.

Every journey effect is a pass on the rendered frame.

What he corrected while this was being built:
- The work went quiet and he asked if it was stuck.
- A separate object on the floor was being used as the button. The button is the lingam already on the altar.
- The opening of the effects was poorly coordinated.
- The kaleidoscope lines were too thick and the glow looked bad.
- The glass was moving the whole scene. He wanted a pane over it.
- The kaleidoscope popped. He wanted a transition.
- The glyphs were too subtle, then too big and thick, and they stayed too long.
- The panels opened onto a picture that was already fully folded, so the picture jumped. The camera was also skipping into a move that had already started.
- Music did not play on the first try.
- The page opened zoomed in. He wanted the widest view at the start.
- The glass did not cover a large desktop viewport.

He asked for subagents so the sequence would finish.

## DEPLOY
He wanted it on Netlify. The share card had to look right in a text message and in WhatsApp. The name is A Digital Mandir. The description on the card is "A small, dim digital shrine to Shiva and Shakti. An independent study." The preview image is the lintel picture.

The site went live at https://a-digital-mandir.netlify.app
What went up with it: the glass, the glyph rain, the sway, the red-dot center, the full-viewport glass, and the smoothed panel transition. A pulse around the lingam's silhouette was added so the clickable stone was obvious. The page opens fully zoomed out.

He said to deploy when he said it was ready.

## MOBILE
Mobile worked poorly, the controls felt bad, and the scene needed optimization. The target was an iPhone 14. Graceful degradation was allowed, and a tablet tier too. On a phone, the journey had to be startable from anywhere, and the view still had to move into place. The lingam stayed tappable.

The scene lagged at the extreme left and right, and turning the camera felt slow.

## WHILE THE PHONE WAS BEING CUT DOWN, THE JOURNEY GREW
The deities cycle in the middle of the sequence, on their own kaleidoscopic layer, in 3, 5, or 8 panes. They grow into place and leave, using the solid metallic murtis. The first versions faced away. One read as floating weapons. A plain white statue and the Devi's swords were replaced. Fronts face the camera. The models should be as finished and colored as the Ganesha. Transitions overlap and fade, with a glitch at the handoff, strongest in the middle of a change and at the final exit. Shrinking alone felt unsophisticated. Leaving a figure reverses and wobbles, and that figure pixelates in and out like glass. Loading the next model was laggy. He asked for time on that.

Glass edges were still too thick, then the panes themselves were too thick and were cut to half. The black hole still did not look realistic enough. He again pointed at Rock 'Em Sock 'Em, with a distortion aura and moving flares. The black hole can pixelate unevenly, the offset moving outward from the center. The sun's exit was abrupt and needed a dispersal.

A deploy went up with the Sanskrit line, the deity ring, the thinner glass, and the black hole's outward pixel shift.

## GLOW, SOUND, AND THE FREEZE
The lingam glows yellow and brightens on hover, and a red light with a white core, like a comet, traces its silhouette. The hover words stay. A second glow was added: a 2D glow around the silhouette from the viewer's vantage, along with the red trace. The yellow glow fades in and out. The white glow pulses. The pulse was too fast, so it was slowed. The yellow was too strong, so it was made more transparent.

The music skipped or stuttered. On a phone, after the sequence, it sometimes replayed or got stuck. Mobile crashed. He asked for a performance review and for real optimizations.

He drew a line under the look of the room. The scene did not need more redesign. Lighting could be fixed without ray tracing. The room has little motion, so anything that does not move can be frozen, and the shadow map can update once. Flames and smoke stay live.

Two murtis were sitting on the floor. He marked them. They do not belong there.

On a phone, panning and zoom are off. A phone taps the lingam. He said that control work could continue later.

Music on a phone often did not play when the page loaded or when the animation started, and sometimes started only at the end. He asked that the fix be verified, and he asked for a Maestro test. The end of the journey was leaving the viewer zoomed in. It finishes fully zoomed out.

The audio fix that went live: play inside the gesture, attach the element to an AudioContext only once that context is running, prime both tracks on the first tap, and let gains do the levels. Maestro on an iPhone simulator checked it. The live site serves that fix. Nothing plays until a tap.

## WHAT THE PHONE CUTS ARE
They are a degradation of the desk room, aimed at an iPhone 14, with a tablet step between. The same models stay. The tier is chosen once from a coarse pointer and the short side of the screen. It is not a GPU measurement. On a phone the shadow map is off, antialiasing is off, the extra lamp lights are off, smoke puffs are fewer, pixel ratio and the journey buffer are capped, the frame rate is capped, look and zoom are locked, and a control can start the journey from anywhere. The heavier glass and black-hole modules are not fetched. Inline versions still run. He experienced this as a loss of quality. He asked for the desk room to be made good enough for that phone.

## THE FILM
He asked for a high-resolution render, 1K, 16:9, choreographed. Move forward slowly. Pan left, then right. Look up slightly. Hover the lingam for a second and a half. Click, so the real sequence plays. Cut at the end. Then replay the journey in a side panel with the music ducked, while credits scroll: what it is, how it was built, and that the creator is Key Clark.

Quotes of his own could be used. Leave out the part about an executive at the museum. Say how the space is used, and that it inspired a digital shrine as a digital liminal space. He tried to build it from pictures and then had to describe the look from memory, and working on it recalled the pandemic, when people used VR to clear the mind. Do not claim the museum show is open.

Pans ease. They do not go all the way to the back wall. They go far enough to see the objects on the sides. Choreograph with a low-quality render first, so the full frames are not burned while the camera is still being found.

Moving left and right still hitched, and it had not really been fixed. He wanted it detected before anyone claimed the film would be smooth. He pointed at performance information, then at Motion, and asked whether the Motion CLI from Vercel was installed. The useful tools are the ones that profile WebGL, the GPU, and the canvas.

The measurement: the first pan onto each wall uploads textures and compiles shaders. Holding still after that is a few milliseconds. A second pass over the same walls is smooth. MotionScore graded the page highly and saw no texture memory, because it does not drive the WebGL camera. It cannot see this hitch. A prewarm was written so one render compiles the current materials and uploads the textures before the camera moves. Effect modules still compile when they arrive, so a recorder waits for them. A remeasure of that prewarm was started and then stopped.

For the final frames he wanted high-quality lighting and detail, and he wanted it smooth. Baking or pre-rendering was allowed if it genuinely helped. He wanted a video worth sharing and a poster frame at the start.

The film and the poster were not finished. The choreography was being written. The recording plan was the page itself: capture the canvas and the audio, then encode. The interactive site keeps the lighter lighting. The film rig is a separate, higher one.

## HOW THE WORK WENT
Key directed by looking. He sent screenshots, marked regions, and named the object that was wrong. The room was rebuilt in the browser, often with several subagents at once, and he kept correcting the picture while that was in progress. He asked that a fix be verified before it was called done. Deploys happened when he said to deploy. The page stayed open the whole time, so scene.js carries a cache-bust. Effect files were written while the page polled for them.

## THE APPROACH
Study a real room. Build a 3D page. Throw out the fake parts when they show. Change the subject from a copy of the Mia shrine to a Shiva–Shakti mandir with rules. Replace primitive ritual objects with real models. Dress a small wooden room until it is dense, dim, and seated. Add a chant. Add one framebuffer journey on the altar lingam, revised by watching it. Put it on Netlify as a static site with a share card. Cut it down so an iPhone 14 can run it. Freeze what does not move, and fix the sound. The film is a later pass on the same scene, and it was still being made.
