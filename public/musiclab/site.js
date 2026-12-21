{
const PAGES=[
['index','index.html','My path','Today\'s practice and your 8-week plan.','',''],
['chords','chords.html','Chords','Chord finder, chords in a key, voicings.','Play','music'],
['controllers','controllers.html','Controller maps','Tap any button on Push 2 or the Launchkey to learn it.','Gear','grid'],
['push','push.html','Push 2','Loops, kits, step sequencing, playing in key.','Gear',''],
['launchkey','launchkey.html','Launchkey','Every Mini MK4 combo, scales, Chord Map, Arp.','Gear',''],
['live','live.html','Live guide','Clickable Live 12 screen map and step-by-step workflows.','Gear',''],
['ableton','ableton.html','Shortcuts','Live keyboard shortcuts and extra workflows.','Gear',''],
['instruments','instruments.html','Instruments','Synth basics and which Live synth for which job.','Sound','wave'],
['effects','effects.html','Effects','What each device does and where to start.','Sound',''],
['recipes','recipes.html','Sound recipes','Lofi and synthwave techniques.','Sound',''],
['mixing','mixing.html','Mixing','Checks before you call a loop done.','Sound',''],
['browse','browse.html','Browse and search','Every page, and search across all of them.','Reference','search'],
['glossary','glossary.html','Glossary','Plain-English music and production terms.','Reference',''],
['shelf','shelf.html','Resources','Courses, manuals and channels.','Reference','']
];
const K=s=>s.split(' + ').map(x=>`<kbd>${x}</kbd>`).join(' + ');
const D={
chords:[
{t:'Building blocks',d:'How chords are built, so you can find your own. Every one of these shows up in the finder above.',c:[
{h:'Build any triad',m:'FP-10 or Launchkey · 2 min',l:['Count half steps (every key, black or white) from the root.','Major: root, up 4, up 3. C to E to G.','Minor: root, up 3, up 4. C to E♭ to G.','Diminished: up 3, up 3. Sus2 and sus4 swap the 3rd for the 2nd or 4th.'],tip:'Major sounds bright, minor sounds wistful. Most lofi leans on minor and 7th chords.'},
{h:'Add a 7th or 9th',m:'FP-10 · 3 min',l:['Start from a triad.','Maj7: add the note a half step below the root, up top. Dreamy, Ghibli-ish.','m7 and dominant 7: add the note a whole step below the root.','9th: the 2nd, an octave up. Add it to any 7th chord.'],tip:'<strong>Lofi:</strong> 7ths and 9ths are where the soft, jazzy color comes from.'},
{h:'Inversions',m:'FP-10 · 3 min',l:['Root position: root on the bottom.','1st inversion: move the bottom note up an octave.','2nd inversion: do it again.','The finder\'s Next inversion button shows each shape.'],tip:'Inversions let your hand stay in one spot while chords change.'},
{h:'Smooth voice leading',m:'FP-10 · 5 min',l:['Moving between two chords, keep shared notes still.','Move every other note to the nearest note of the next chord.','Choose the inversion that makes the moves smallest.'],tip:'If your hand jumps a lot, an inversion is usually the fix.'},
{h:'The chords that live in a key',m:'Theory · 5 min',l:['Stack a triad on each scale note, using only notes from that scale.','In major you always get: major, minor, minor, major, major, minor, diminished.','Those are numbered I ii iii IV V vi vii°.','Use Chords in a key above to see them for any key.'],tip:'Knowing this pattern is how you find chords that belong together.'},
{h:'Relative minor',m:'Theory · 2 min',l:['Every major key shares its notes with a minor key.','Find it on chord vi: C major and A minor use the same notes.','Same chords, different home: the mood comes from which chord feels like home.'],tip:'Lots of lofi lives in a minor key with major 7th chords mixed in.'},
{h:'Split the hands: shells',m:'FP-10 · 5 min',l:['Left hand: root and 7th (or root and 5th).','Right hand: the 3rd plus color notes (9th, 6th) on top.','Practice one chord type in a few keys.'],tip:'The classic jazzy voicing behind a lot of lofi keys.'},
{h:'Spread voicings',m:'FP-10 · 5 min',l:['Take a close chord and move one middle note up an octave.','The notes spread out and sound bigger, more like a pad.','Great for synthwave pads and anime-style piano.'],tip:'Wide on the bottom, closer on top sounds clearest.'}
]}],
push:[
{t:'Recording and loops',d:'Push needs a control surface slot in Live: if it stops responding, set Push2 in Live Settings, Link Tempo MIDI.',c:[
{h:'Record a loop that stops on time',m:'Push 2 · 1 min',l:['Hold <kbd>Fixed Length</kbd> and choose a length (2 or 4 bars).','Make sure Fixed Length is lit.','Press <kbd>Record</kbd> and play. Recording ends at the bar line and loops.','Press <kbd>Record</kbd> again to overdub more parts.'],tip:'Without Fixed Length, recording runs until you press Record, New or Play.'},
{h:'Click and tempo',m:'Push 2 · 10 sec',l:['<kbd>Metronome</kbd> toggles the click.','Tempo is the small encoder above Tap Tempo. Hold Shift while turning for 0.1 BPM steps.','Swing is the small encoder above Metronome.','Or press <kbd>Tap Tempo</kbd> in time a few times.'],tip:'Lofi often sits around 70 to 90 BPM, synthwave around 85 to 118.'},
{h:'Save the take you just played',m:'Push 2 + Live · 10 sec',l:['Played something good on the pads while not recording?','Push 2 has no Capture button, so press Cmd Shift C in Live (or the Capture MIDI button in Live\'s Control Bar).','Live turns what you just played into a clip.'],tip:'Noodle freely. Capture means nothing is lost.'},
{h:'New, duplicate, undo, delete',m:'Push 2 · reference',l:['<kbd>New</kbd>: stop the clip and get an empty slot.','<kbd>Duplicate</kbd> plus a clip: copy it.','<kbd>Undo</kbd>: step back. Shift plus Undo: redo.','Hold <kbd>Delete</kbd> and press a clip, pad or step to clear it.'],tip:'Duplicate before experimenting so the original stays safe.'},
{h:'Record knob moves',m:'Push 2 · 2 min',l:['Turn on <kbd>Automate</kbd> (it lights red).','Play the clip and turn an encoder. The moves are recorded.','Turn Automate off when you\'re done.'],tip:'A slow filter sweep over 4 bars is the easiest first automation.'}
]},
{t:'Beats',d:'Drums on the pads.',alt:1,c:[
{h:'Load a drum kit',m:'Push 2 · 1 min',l:['Select or create a MIDI track.','Press <kbd>Browse</kbd> and go to Drums.','Scroll with the encoders, preview, then press Load on the display.'],tip:'Swap any pad\'s sound later by selecting the pad and browsing again.'},
{h:'Step-sequence a beat',m:'Push 2 · 3 min',l:['On a Drum Rack track, the lower-left 16 pads pick the drum.','Tap a drum, then tap steps in the upper pads.','Hold a step and turn an encoder to change velocity or nudge it.','Hold <kbd>Mute</kbd> and press a step to switch it off without deleting.'],tip:'Vary hat velocities. Same-loud hats sound robotic.'},
{h:'Note repeat rolls',m:'Push 2 · 1 min',l:['Press <kbd>Repeat</kbd>.','Pick a rate with the buttons to the right of the pads.','Hold a hat pad and vary pressure for rolls.'],tip:'Great for trap-style hat rolls or quick fills.'},
{h:'Quantize and swing',m:'Push 2 · 1 min',l:['Press <kbd>Quantize</kbd> to snap the clip to the grid.','Hold Quantize for grid, amount and swing.','Hold Quantize and press a drum pad to quantize only that drum.','Turn on Rec. Quantize there to quantize while recording.'],tip:'Quantize Amount around 50 to 70% keeps some human feel.'},
{h:'Accent',m:'Push 2 · 10 sec',l:['Turn on <kbd>Accent</kbd> to make every hit full velocity.','Turn it off for expressive playing.'],tip:'Handy for kicks, not for hats.'}
]},
{t:'Playing and mixing',d:'Melodies, chords and levels from the hardware.',c:[
{h:'Play in key',m:'Push 2 · 2 min',l:['Press <kbd>Note</kbd> on a melodic track.','Press <kbd>Scale</kbd>, pick a root and a scale.','In Key shows only scale notes; Chromatic shows all.'],tip:'Chord shapes become fixed grid shapes. Learn one, move it anywhere.'},
{h:'Launch clips',m:'Push 2 · 1 min',l:['Press <kbd>Session</kbd> to see clips on the pads.','Tap a pad to launch, the right-side buttons launch whole scenes.','Press <kbd>Note</kbd> to go back to playing.'],tip:'Build a few scenes (intro, beat, full) and jam between them.'},
{h:'Mix on Push',m:'Push 2 · 2 min',l:['Press <kbd>Mix</kbd>.','Encoders control each track\'s volume; display buttons switch to pan and sends.','Hold <kbd>Solo</kbd> or <kbd>Mute</kbd> and press a track button.'],tip:'Mix with eyes off the screen; trust your ears.'},
{h:'Tweak a device',m:'Push 2 · 1 min',l:['Press <kbd>Device</kbd>.','The 8 encoders map to the selected device\'s main controls.','Use the display buttons to move through devices on the track.'],tip:'Racks with Macros give you the best 8 knobs.'}
]}],
launchkey:[
{t:'Every Shift combo',d:'Launchkey Mini 25 MK4, from Novation\'s user guide. Shift can be double-pressed to latch.',keys:[
['Capture MIDI','Shift + Record'],['Transpose up or down','Shift + Octave'],['Reset octave','Octave + and Octave − together'],['Track left or right','Shift + Track arrows'],['Arp latch','Shift + Arp'],['Fixed Chord on or off','Shift + Scale'],['Knobs: Plugin','Shift + Pad 1'],['Knobs: Mixer','Shift + Pad 2'],['Knobs: Sends','Shift + Pad 3'],['Knobs: Transport','Shift + Pad 4'],['Knobs: Custom 1 to 4','Shift + Pads 5 to 8'],['Pads: DAW (clips)','Shift + Pad 9'],['Pads: Drum','Shift + Pad 10'],['Pads: User Chord','Shift + Pad 11'],['Pads: Chord Map','Shift + Pad 12'],['Pads: Custom 1 to 4','Shift + Pads 13 to 16'],['Peek a knob value','Shift + turn knob'],['Standby','Shift + hold Settings 2 sec']
]},
{t:'Recipes',d:'Your Mini MK4 25 is the keys. It plays whichever track is selected in Live.',alt:1,c:[
{h:'Is it talking to Live?',m:'Launchkey · 30 sec',l:['Hold <kbd>Shift</kbd>: the DAW pads should light.','If not: Live Settings, Link Tempo MIDI, Control Surface "Launchkey MK4" with the DAW ports.'],tip:'Already set up on your Mac as of Dec 13.'},
{h:'Play a synth',m:'Launchkey · 1 min',l:['Drag Drift, Wavetable or Novation Play onto a MIDI track.','Select that track. The keys now play it.','Octave buttons move the range.'],tip:'No sound? Check Live\'s output is the Scarlett Solo.'},
{h:'Scale mode',m:'Launchkey · 2 min',l:['Press <kbd>Scale</kbd>.','Knob 1 sets the root, knob 2 the scale.','Knob 3 picks how wrong notes behave: Snap to Scale, Filter out of Scale, or Easy Scale.'],tip:'In Live 12 the Launchkey follows Live\'s own Scale setting too.'},
{h:'Arp',m:'Launchkey · 3 min',l:['Press <kbd>Arp</kbd> and hold a chord.','Knobs 1 to 8: tempo, swing, rate, gate, type, octaves, mutate, rhythm.','<kbd>Shift</kbd> + <kbd>Arp</kbd> latches it, so it keeps going after you let go.'],tip:'Rate 1/16, gate around 30%, a bit of swing: instant synthwave motion.'},
{h:'Arp pattern editor',m:'Launchkey · 3 min',l:['Hold <kbd>Arp</kbd> to open Arp Pattern mode.','Top pads switch steps on or off.','<kbd>Func</kbd> cycles the bottom row: Tie, Accent, Ratchet, Snapshots.','In Snapshots, hold a pad 1 sec to save, tap to recall.'],tip:'Turning off a few steps makes an arp sound like a rhythm part.'},
{h:'Fixed Chord',m:'Launchkey · 2 min',l:['Hold <kbd>Shift</kbd> + <kbd>Scale</kbd>.','Play up to 6 notes, then let go of both.','Now one key plays that whole shape, moved to that key.','Shift + Scale toggles it; set again to replace.'],tip:'Build the shape yourself on the FP-10 first, then store it.'},
{h:'Chord Map',m:'Launchkey · 3 min',l:['<kbd>Shift</kbd> + <kbd>Pad 12</kbd>.','The pads play chords that fit your scale.','Explore which ones feel like home and which pull away.'],tip:'A listening tool: then find those chords with your own hands.'},
{h:'Knobs on a synth',m:'Launchkey · 1 min',l:['<kbd>Shift</kbd> + <kbd>Pad 1</kbd> for Plugin mode.','The 8 knobs control the selected device.','Encoder bank buttons move to more controls.'],tip:'Turning cutoff while a loop plays is the fastest way to learn filters.'},
{h:'Never lose an idea',m:'Launchkey · 10 sec',l:['Play freely with Live running.','<kbd>Shift</kbd> + <kbd>Record</kbd> for Capture MIDI.'],tip:'Same as Cmd Shift C in Live.'}
]}],
ableton:[
{t:'Shortcuts',d:'Mac shortcuts worth keeping in your fingers.',keys:[
['Play or stop','Space'],['Session or Arrangement','Tab'],['Undo','Cmd + Z'],['Duplicate','Cmd + D'],['New MIDI track','Cmd + Shift + T'],['New audio track','Cmd + T'],['Insert empty MIDI clip','Cmd + Shift + M'],['Capture MIDI','Cmd + Shift + C'],['Quantize','Cmd + U'],['Loop selection','Cmd + L'],['Split clip','Cmd + E'],['Consolidate','Cmd + J'],['Group tracks','Cmd + G'],['Rename','Cmd + R'],['Draw mode','B'],['Device or clip on or off','0'],['Clip or device view','Shift + Tab'],['Export audio','Cmd + Shift + R'],['Open Learn View','Cmd + Option + 7']
]},
{t:'Workflows',d:'Everyday Live moves.',alt:1,c:[
{h:'Session vs Arrangement',m:'Live · concept',l:['Session (grid): jam with loops in clips and scenes.','Arrangement (timeline): lay out the finished song left to right.','Hit the record button in Session while launching scenes to print a jam to Arrangement.'],tip:'Sketch in Session, finish in Arrangement.'},
{h:'Groove Pool swing',m:'Live · 2 min',l:['Open the Groove Pool (wavy icon, bottom left of the browser).','Drag a groove like MPC 16 Swing-58 onto a clip.','Adjust Base, Amount and Random in the pool.'],tip:'Grooves move notes in time without editing them. Easy to undo.'},
{h:'Warp a sample',m:'Live · 3 min',l:['Drop audio in; Warp is on by default.','Beats mode for drums, Complex for full songs, Tones for single notes.','Drag warp markers to line up hits with the grid.'],tip:'Turn Warp off for that untimed, dusty sample feel.'},
{h:'Sends and returns',m:'Live · 2 min',l:['Put Reverb or Delay on a Return track, Dry/Wet 100%.','Each track\'s Send knob sets how much it gets.'],tip:'One reverb for everything makes a mix sound like one room.'},
{h:'Racks and Macros',m:'Live · 5 min',l:['Select devices, Cmd + G to group into a Rack.','Map key knobs to Macros (right-click a control, Map to Macro).','Push and the Launchkey see Macros first.'],tip:'Make one "Lofi" rack and reuse it.'},
{h:'Save safely',m:'Live · 1 min',l:['Cmd + S often.','File, Collect All and Save before moving a project.','Save useful racks to your User Library.'],tip:'Collect All and Save stops "media file missing".'},
{h:'Bounce a loop to listen',m:'Live · 2 min',l:['Select the loop region in Arrangement.','Cmd + Shift + R, WAV or MP3.','Listen on your phone or another speaker.'],tip:'Mixes sound different away from the desk. That is useful.'}
]}],
instruments:[
{t:'Synth basics',d:'Four ideas that explain almost every synth.',c:[
{h:'Oscillator',m:'Where sound starts',l:['Saw: bright and buzzy. Synthwave leads and pads.','Square: hollow, retro game feel.','Sine: pure, deep. Sub bass.','Triangle: soft, flute-like.'],tip:'Two saws slightly detuned is the classic fat synth.'},
{h:'Filter',m:'Tone over time',l:['Low-pass cuts the highs; lower cutoff = darker.','Resonance boosts the cutoff point for a squelchy peak.','Sweeping cutoff is the most expressive move on any synth.'],tip:'Lofi lives at low cutoff; synthwave leads open it up.'},
{h:'Envelope (ADSR)',m:'Shape of a note',l:['Attack: how fast it starts. Slow = swelling pad.','Decay and Sustain: how it settles while held.','Release: how long it rings after you let go.'],tip:'Pluck: fast attack, short decay, no sustain.'},
{h:'LFO',m:'Movement',l:['A slow, repeating wobble you point at another control.','On pitch: vibrato. On cutoff: wah sweeps. On volume: tremolo.'],tip:'Very slow LFO on pitch, tiny amount: tape wobble.'}
]},
{t:'Live 12 Suite instruments',d:'Which instrument for which job.',alt:1,c:[
{h:'Drift',m:'Simple analog-style synth',l:['Two oscillators, one filter, easy to read.','Best first synth to learn on.'],tip:'Good for: synthwave bass, soft pads.'},
{h:'Wavetable',m:'Modern, rich synth',l:['Scans through wavetables for evolving tones.','Built-in unison for huge sounds.'],tip:'Good for: big pads, leads.'},
{h:'Analog',m:'Classic subtractive synth',l:['Warm, vintage-style.','Many 80s-flavored presets.'],tip:'Good for: synthwave bass and brass stabs.'},
{h:'Operator',m:'FM synth',l:['Bell, electric piano and glassy tones.','Same family as your FM-1.'],tip:'Good for: DX-style electric pianos, bells.'},
{h:'Meld',m:'Two-engine synth',l:['Two macro oscillators with many character types.','Scale-aware modulation.'],tip:'Good for: textures and evolving pads.'},
{h:'Electric',m:'Electric piano',l:['Modeled Rhodes-style keys.','Pairs well with Chorus and Vinyl Distortion.'],tip:'Good for: lofi keys.'},
{h:'Simpler',m:'One-sample player',l:['Classic: play a sample across keys.','One-Shot: drum hits.','Slice: chop a sample to pads.'],tip:'Good for: chopping and flipping samples.'},
{h:'Sampler',m:'Deep sample instrument',l:['Multiple samples across keys and velocities.','Filters and modulation built in.'],tip:'Good for: realistic instruments.'},
{h:'Drum Rack',m:'Kit container',l:['16 pads, each with its own sound and effects.','Drag samples onto pads to build your kit.'],tip:'Good for: every beat.'},
{h:'Novation Play',m:'Plugin you installed',l:['Novation x Klevgrand synth.','Works with the Launchkey out of the box.'],tip:'Good for: quick playable presets.'}
]}],
effects:[
{t:'All devices',d:'Filter by job with the buttons above.',chips:1,c:[
{k:'Tone',h:'EQ Eight',m:'Tone shaper',l:['Turns frequency areas up or down.','Start: low cut around 100 to 150 Hz on anything not bass or kick.','For lofi softness: high cut around 6 to 10 kHz.'],tip:'<strong>Listen for:</strong> less mud, more room for bass.'},
{k:'Tone',h:'Auto Filter',m:'Movement',l:['A filter you can sweep or wobble.','Low-pass and lower Frequency to darken.','Raise LFO amount for a slow sweep.'],tip:'<strong>Listen for:</strong> muffled-then-open builds.'},
{k:'Character',h:'Saturator',m:'Warmth and grit',l:['Adds harmonics, like tape pushed a little.','Start: Analog Clip or Soft Sine, Drive 3 to 6 dB.','Lower Output so it\'s not just louder.'],tip:'<strong>Listen for:</strong> fuller, not distorted.'},
{k:'Character',h:'Roar',m:'Character, soft to wild',l:['Live 12 saturation and distortion with filters and modulation.','Start: a preset, one stage, Dry/Wet 20 to 40%.'],tip:'<strong>Listen for:</strong> attitude. Back off if harsh.'},
{k:'Character',h:'Drum Buss',m:'Punch for drums',l:['Drive and Crunch add grit; Boom adds a tuned low thump.','Transients makes hits snappier or softer.'],tip:'<strong>Listen for:</strong> drums that feel like one kit.'},
{k:'Character',h:'Vinyl Distortion',m:'Record texture',l:['Crackle and a slightly pinched tone.','Raise Crackle volume, keep distortion low.'],tip:'<strong>Listen for:</strong> dust behind, not on top.'},
{k:'Character',h:'Redux',m:'Old-sampler crunch',l:['Lowers bit depth and sample rate.','Small moves only.'],tip:'<strong>Listen for:</strong> grainy crunch on drums.'},
{k:'Dynamics',h:'Compressor',m:'Evens out volume',l:['Threshold: where it starts working. Ratio: how hard.','Start: ratio 3, attack 10 ms, aim for 3 to 5 dB reduction.','Has a Sidechain section for pumping.'],tip:'<strong>Listen for:</strong> steadier, closer sound.'},
{k:'Dynamics',h:'Glue Compressor',m:'Holds a group together',l:['On a drum group or master.','Ratio 2, attack 10 ms, release Auto, 2 to 3 dB reduction.'],tip:'<strong>Listen for:</strong> parts that feel played together.'},
{k:'Dynamics',h:'Gate',m:'Cuts quiet parts',l:['Silences anything below the threshold.','After a reverb, it chops the tail for gated snares.'],tip:'<strong>Listen for:</strong> tight, sudden stops.'},
{k:'Dynamics',h:'Limiter',m:'Safety ceiling',l:['Stops peaks going over a ceiling.','Last device on the master, ceiling around −1 dB.'],tip:'<strong>Listen for:</strong> nothing squashed. Less is more.'},
{k:'Space',h:'Reverb',m:'Room and space',l:['On a Return, Dry/Wet 100%, use Sends.','Cut the reverb\'s lows to avoid boom.'],tip:'<strong>Listen for:</strong> depth, not blur.'},
{k:'Space',h:'Hybrid Reverb',m:'Bigger, stranger spaces',l:['Mixes a real-space engine with algorithmic tails.','Great for huge synthwave pads.'],tip:'<strong>Listen for:</strong> lush, long tails.'},
{k:'Space',h:'Echo',m:'Tape-style delay',l:['Synced delay with wobble and noise built in.','Start: 1/4 or dotted 1/8, feedback 20 to 35%.'],tip:'<strong>Listen for:</strong> repeats sitting behind the sound.'},
{k:'Width',h:'Chorus-Ensemble',m:'Width and shimmer',l:['Copies the sound with small pitch wobbles.','Slow rate, modest amount.'],tip:'<strong>Listen for:</strong> wider, softer edges.'},
{k:'Width',h:'Auto Pan-Tremolo',m:'Motion left to right',l:['Moves sound between speakers, or pulses volume.','Sync to the beat for rhythmic pads.'],tip:'<strong>Listen for:</strong> gentle movement, not seasickness.'},
{k:'Width',h:'Phaser-Flanger',m:'Swirl',l:['Sweeping, jet-like movement.','Slow and subtle on pads and guitars.'],tip:'<strong>Listen for:</strong> slow swirl.'},
{k:'Utility',h:'Utility',m:'The quiet helper',l:['Gain without changing tone.','Width 0% for mono checks; Bass Mono for low end.'],tip:'<strong>Listen for:</strong> nothing. It\'s control.'}
]}],
recipes:[
{t:'All recipes',d:'Filter by style with the buttons above.',chips:1,c:[
{k:'Lofi',h:'Dusty lofi keys',m:'Lofi · 10 min',l:['Electric, or any soft piano.','EQ Eight high cut around 7 kHz.','Saturator, light drive.','Chorus-Ensemble slow, for wobble.','Vinyl Distortion crackle, Reverb send.'],tip:'Play slightly behind the beat with soft velocity.'},
{k:'Lofi',h:'Lazy lofi drums',m:'Lofi · 10 min',l:['Tempo 70 to 90.','MPC 16 swing groove (55 to 60) from the Groove Pool.','Lower and vary hat velocities.','Drum Buss for weight, gentle high cut.'],tip:'A tiny bit late on the snare feels laid back.'},
{k:'Lofi',h:'Tape wobble',m:'Lofi · 5 min',l:['Echo with Modulation up and Dry/Wet low.','Or an LFO on pitch, very slow and tiny.'],tip:'Wobble that you feel more than hear.'},
{k:'Lofi',h:'Chop a sample',m:'Lofi · 15 min',l:['Drop audio into Simpler, set it to Slice.','Slices land on the pads of Push or the Launchkey.','Play the slices in a new order and record.'],tip:'Chop only samples you have rights to, or your own recordings.'},
{k:'Lofi',h:'Ambient bed',m:'Lofi · 5 min',l:['Record room noise, rain or vinyl hiss.','Low volume under the whole loop.'],tip:'Ties the track together like a Ghibli background.'},
{k:'Synthwave',h:'Sidechain pump',m:'Synthwave · 5 min',l:['Compressor on the pad or bass.','Sidechain on, source = kick track.','High ratio, fast attack, lower Threshold until it ducks.','Release so it swells back before the next kick.'],tip:'The breathing pump is a synthwave signature.'},
{k:'Synthwave',h:'Big gated snare',m:'Synthwave · 5 min',l:['Send the snare to a Return with a big Reverb.','Gate after the Reverb on that Return.','Raise threshold until the tail cuts sharply.'],tip:'Huge for a moment, then gone. Very 1980s.'},
{k:'Synthwave',h:'Driving synth bass',m:'Synthwave · 10 min',l:['Drift or Analog, saw wave.','Cutoff fairly low, a little resonance.','Short decay, no sustain.','The genre often uses steady 8th or 16th notes; the notes are yours.'],tip:'Sidechain it so the kick punches through.'},
{k:'Synthwave',h:'Wide synth pad',m:'Synthwave · 10 min',l:['Wavetable or Drift, two detuned saws.','Slow attack, long release.','Chorus-Ensemble, then a long Reverb send.'],tip:'Use spread voicings from the Chords page.'},
{k:'Synthwave',h:'Arp motion',m:'Synthwave · 5 min',l:['Launchkey Arp on, rate 1/16, gate short.','Echo dotted 1/8 after the synth.'],tip:'Arp plus dotted delay = instant 80s.'}
]}],
mixing:[
{t:'The checks',d:'Go top to bottom.',c:[
{h:'Levels first',m:'Mix · 5 min',l:['Turn everything down, bring parts up one at a time.','Keep master peaks around −6 dB.'],tip:'Most "it sounds bad" problems are just volume.'},
{h:'One thing owns the low end',m:'Mix · 3 min',l:['Decide: kick or bass holds the deepest notes.','Low cut everything else.','Sidechain if they still fight.'],tip:'Muddy mixes have too many things in the lows.'},
{h:'Make space with EQ',m:'Mix · 5 min',l:['If two parts clash, cut a little from one where the other shines.','Cut before you boost.'],tip:'Small cuts across many tracks beat big boosts on one.'},
{h:'Front and back',m:'Mix · 5 min',l:['Louder, brighter, drier = closer.','Quieter, darker, more reverb = further away.'],tip:'Decide what the star is and push it forward.'},
{h:'Check in mono',m:'Mix · 1 min',l:['Utility on the master, Width 0%.','Anything vanish or thin out? Fix that part.'],tip:'Phones and many speakers play close to mono.'},
{h:'Compare to a track you love',m:'Mix · 5 min',l:['Drop a favorite song on its own track.','Match volume by ear and flip between them.'],tip:'Your ears adjust fast; a reference keeps them honest.'},
{h:'Finish last',m:'Mix · 2 min',l:['Limiter last on the master, ceiling around −1 dB.','Don\'t chase loudness.'],tip:'Take a break before judging. Ears tire after about an hour.'}
]}],
glossary:[
{t:'Terms',d:'Alphabetical.',terms:[
['ADSR','Attack, Decay, Sustain, Release: the shape of a note over time.'],['Arpeggiator (Arp)','Plays the notes of a held chord one at a time in a pattern.'],['Automation','Recorded knob moves that play back with the song.'],['Bounce','Render part of a project to an audio file.'],['BPM','Beats per minute, the tempo.'],['Capture','Live grabbing what you just played even though you weren\'t recording.'],['Chord tone','A note that belongs to the current chord.'],['Clip','A block of MIDI or audio in Live.'],['Cutoff','The point where a filter starts removing sound.'],['Diatonic','Using only the notes of the current key.'],['Dry/Wet','Mix between the original sound (dry) and the effect (wet).'],['Gain staging','Keeping levels healthy through the chain so nothing clips.'],['Groove','A timing and velocity feel applied to notes, like swing.'],['Headroom','Space between your loudest peak and 0 dB.'],['Inversion','A chord with a note other than the root on the bottom.'],['LFO','Low-frequency oscillator: a slow wobble that moves another control.'],['Macro','One knob on a Rack that controls several settings.'],['MIDI','Note instructions (which key, how hard), not sound itself.'],['Quantize','Snap notes to the grid.'],['Rack','A container that groups devices with Macro knobs.'],['Resonance','A boost at the filter cutoff that adds a whistle or squelch.'],['Return track','A shared effects track that other tracks send to.'],['Scene','A row of clips in Session view that launch together.'],['Sidechain','Letting one sound (like the kick) control an effect on another.'],['Swing','Delaying every other note for a bouncy, human feel.'],['Velocity','How hard a note is played.'],['Voice leading','Moving each chord note the shortest distance to the next chord.'],['Voicing','How the notes of a chord are arranged on the keys.'],['Warp','Live stretching audio to match the tempo.']
]}],
shelf:[
{t:'Learn with Ableton',d:'Free official lessons. Your plan uses these in the weekend sessions of weeks 1 to 4; otherwise they are optional extras.',shelf:[
['core','Ableton Learn','Interactive browser courses: Beats, Playground and more.','https://learn.ableton.com/'],
['core','Learn Push 2 videos','Short official videos, one topic each.','https://www.ableton.com/en/help/learn-push-2/'],
['core','Learning Music','Beats, chords, melody and basslines in the browser.','https://learningmusic.ableton.com/'],
['core','Learning Synths','Filters, envelopes and oscillators, hands on.','https://learningsynths.ableton.com/']
]},
{t:'Core',d:'What to use now.',shelf:[
['core','Dr. Jay\'s Ableton course','Main track: one lesson a weeknight, hands-on in Live.','https://www.udemy.com/course/music-production-with-ableton-live-12/'],
['core','Piano Marvel','Optional piano: Method, Technique, SASR.','https://pianomarvel.com'],
['core','Practice plan','Your 8-week plan and daily routine.','https://claude.ai/artifact/89TXbXMq2PXuX2imDtJjVs'],
['core','Live 12 manual','The reference for every device here.','https://www.ableton.com/en/live-manual/12/'],
['core','Push manual','Ableton\'s Push reference.','https://www.ableton.com/en/push/manual'],
['core','Launchkey Mini 25 MK4 guide','Novation\'s hardware overview and combos.','https://userguides.novationmusic.com/hc/en-gb/articles/27441121693714-Launchkey-Mini-25-hardware-overview'],
['core','Launchkey Arp, Scale, Fixed Chord','Novation\'s built-in features guide.','https://userguides.novationmusic.com/hc/en-gb/articles/27537167308562'],
['core','Chord Map guide','Novation\'s guide to MK4 chord features.','https://support.novationmusic.com/hc/en-gb/articles/20346898821778-Chord-Map-Guide']
]},
{t:'Later',d:'Parked on purpose. The weekly sessions come first.',alt:1,shelf:[
['later','Melodics','Pads and keys lessons.','https://melodics.com'],
['later','Jon Makes Beats','YouTube beat making.','https://www.youtube.com/results?search_query=Jon+Makes+Beats'],
['later','M-VAVE FM-1','Your pocket FM synth.','https://www.google.com/search?q=M-VAVE+FM-1+manual']
]}]
};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const page=document.body.dataset.page;
const here=PAGES.find(p=>p[0]==page);

const GROUPS=['Play','Gear','Sound','Reference'];
const grpOf=id=>(PAGES.find(p=>p[0]==id)||[])[4];
const ic={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',wave:'<path d="M2 12h3l3-8 4 16 4-12 3 4h3"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>'};
const cur=PAGES.find(p=>p[0]==page);
const side=document.createElement('nav');side.className='side';side.setAttribute('aria-label','Pages');
side.innerHTML=`<a class="brand" href="index.html">Music lab</a><a class="it home" href="index.html"${page=='index'?' aria-current="page"':''}>My path</a>`+GROUPS.map(g=>`<div class="lbl">${g}</div>`+PAGES.filter(p=>p[4]==g).map(p=>`<a class="it" href="${p[1]}"${p[0]==page?' aria-current="page"':''}>${p[2]}</a>`).join('')).join('');
const mt=document.createElement('nav');mt.className='mtabs';mt.setAttribute('aria-label','Main');
const tabs=[['index.html','Today','home',page=='index'],['chords.html','Play','music',grpOf(page)=='Play'],['controllers.html','Gear','grid',grpOf(page)=='Gear'],['effects.html','Sound','wave',grpOf(page)=='Sound'],['browse.html','More','search',grpOf(page)=='Reference']];
mt.innerHTML=tabs.map(t=>`<a href="${t[0]}"${t[3]?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ic[t[2]]}</svg>${t[1]}</a>`).join('');
document.body.prepend(side);document.body.append(mt);
const ob=document.getElementById('bar');if(ob)ob.remove();

const dev={push:'Push 2 · ',launchkey:'Launchkey · ',ableton:'Live · '}[page];
const meta=m=>dev&&m.startsWith(dev)?m.slice(dev.length):m;
const card=(c,i)=>`<article class="card${c.first?' first':''}" id="${slug(c.h)}" data-k="${c.k||''}">${c.first?'<span class="st">Start here</span>':''}<h3>${c.h}</h3><div class="meta">${meta(c.m)}</div><ol>${c.l.map(x=>`<li>${x}</li>`).join('')}</ol>${c.tip?`<p class="tip">${c.tip.startsWith('<strong>')?'':'<span class="tl">Tip:</span> '}${c.tip}</p>`:''}</article>`;
const sec=(s,i)=>`<section class="band"><div class="wrap"><div class="sh"><h2>${s.t}</h2><p>${s.d}</p></div>${
 s.c?`<div class="grid">${s.c.map((c,j)=>card(i==0&&j==0&&!s.chips?{...c,first:1}:c)).join('')}</div>`:
 s.keys?`<ul class="keys">${s.keys.map(k=>`<li><span>${k[0]}</span><span>${K(k[1])}</span></li>`).join('')}</ul>`:
 s.terms?`<div class="terms">${s.terms.map(t=>`<div class="term" id="${slug(t[0])}"><b>${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div>`:
 `<div class="tiles">${s.shelf.map(x=>`<a class="tile" href="${x[3]}"><span class="tag ${x[0]}">${x[0]=='core'?'Core':'Later'}</span><b>${x[1]}</b><span>${x[2]}</span></a>`).join('')}</div>`
}</div></section>`;
const main=document.getElementById('main')||document.createElement('main');
if(D[page]&&main.isConnected)main.insertAdjacentHTML('beforeend',D[page].map(sec).join('')+'<p class="band none hide" id="none">Nothing matches that search.</p>');

const chipBox=document.getElementById('chips');
let kind='';
if(chipBox&&D[page]){const ks=[...new Set(D[page].flatMap(s=>(s.c||[]).map(c=>c.k).filter(Boolean)))];if(ks.length)chipBox.innerHTML=['All',...ks].map(k=>`<button data-k="${k=='All'?'':k}" aria-pressed="${k=='All'}">${k}</button>`).join('');
 chipBox.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kind=b.dataset.k;for(const x of chipBox.children)x.setAttribute('aria-pressed',x===b);filter()})}
const q=document.getElementById('q');
function filter(){
 const v=q?q.value.trim().toLowerCase():'';let any=0;
 for(const s of main.querySelectorAll('section')){let n=0;
  for(const it of s.querySelectorAll('.card,.keys li,.tile,.term')){const ok=(!v||it.textContent.toLowerCase().includes(v))&&(!kind||!it.dataset.k||it.dataset.k==kind);it.classList.toggle('hide',!ok);if(ok)n++}
  s.classList.toggle('hide',!n);if(n)any++}
 const no=document.getElementById('none');if(no)no.classList.toggle('hide',!!any);
}
if(q&&page!='browse')q.addEventListener('input',filter);

if(page=='browse'){
 const tl=p=>{const n=(D[p[0]]||[]).reduce((a,s)=>a+(s.c||s.keys||s.terms||s.shelf||[]).length,0);return `<a class="tile" href="${p[1]}"><b>${p[2]}</b><span>${p[3]}</span><em>${n?n+' entries':'Interactive'}</em></a>`};
 document.getElementById('tiles').innerHTML=`<p class="glbl">Start</p><div class="tiles">${tl(PAGES[0])}</div>`+GROUPS.map(g=>`<p class="glbl">${g}</p><div class="tiles">${PAGES.filter(p=>p[4]==g&&p[0]!='browse').map(tl).join('')}</div>`).join('');
 const all=[];for(const p of PAGES)for(const s of D[p[0]]||[]){for(const c of s.c||[])all.push([c.h,p,slug(c.h),c.h+' '+c.m+' '+c.l.join(' ')+' '+(c.tip||'')]);for(const k of s.keys||[])all.push([k[0]+': '+k[1],p,'',k.join(' ')]);for(const t of s.terms||[])all.push([t[0],p,slug(t[0]),t.join(' ')]);for(const x of s.shelf||[])all.push([x[1],p,'',x[1]+' '+x[2]])}
 const hits=document.getElementById('hits'),hb=document.getElementById('hitsband');
 q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();hb.classList.toggle('hide',!v);if(!v)return;
  const r=all.filter(a=>a[3].replace(/<[^>]+>/g,'').toLowerCase().includes(v)).slice(0,40);
  hits.innerHTML=r.length?r.map(a=>`<a href="${a[1][1]}${a[2]?'#'+a[2]:''}">${a[0]} <span>· ${a[1][2]}</span></a>`).join(''):'<p class="none">Nothing matches. Try a device or button name.</p>'});
}

const fEl=document.getElementById('finder');
if(fEl){
 const roots=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],flatR=[0,1,3,5,8,10,6];
 const SH=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],FL=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
 const T=[['major',[0,4,7]],['minor',[0,3,7]],['dim',[0,3,6]],['sus2',[0,2,7]],['sus4',[0,5,7]],['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['7',[0,4,7,10]],['m7♭5',[0,3,6,10]],['6',[0,4,7,9]],['add9',[0,4,7,14]],['maj9',[0,4,7,11,14]],['m9',[0,3,7,10,14]]];
 const IV={0:'R',2:'2',3:'♭3',4:'3',5:'4',6:'♭5',7:'5',9:'6',10:'♭7',11:'7',14:'9'};
 const SC={'Major':[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Dorian':[0,2,3,5,7,9,10]};
 const ROM=['i','ii','iii','iv','v','vi','vii'];
 let st={r:0,t:0,inv:0},key={r:0,s:'Major'};
 try{const s=JSON.parse(localStorage.getItem('lab-chord'));if(s&&s.r>=0&&s.r<12&&s.t>=0&&s.t<T.length)st={r:s.r,t:s.t,inv:0}}catch(e){}
 const $=id=>document.getElementById(id);
 $('roots').innerHTML=roots.map((n,i)=>`<button data-r="${i}">${n}</button>`).join('');
 $('types').innerHTML=T.map((x,i)=>`<button data-t="${i}">${x[0]}</button>`).join('');
 $('kroot').innerHTML=roots.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
 $('kscale').innerHTML=Object.keys(SC).map(n=>`<option>${n}</option>`).join('');
 const WH=[0,2,4,5,7,9,11],W=30,H=150,kb=$('kb');
 const nm=i=>({major:' major',minor:' minor',dim:' diminished'})[T[i][0]]||T[i][0];
 function draw(){
  const iv=T[st.t][1],n=iv.length,inv=st.inv%n,notes=iv.map((x,i)=>st.r+x+(i<inv?12:0)).sort((a,b)=>a-b);
  const names=flatR.includes(st.r)?FL:SH,set=new Set(notes);let w='',b='';
  for(let o=0;o<3;o++)for(let k=0;k<12;k++){const p=o*12+k,on=set.has(p),fill=on?(p%12===st.r?'#f6b693':'#ff5c7a'):null,wi=WH.indexOf(k);
   if(wi>=0){const x=(o*7+wi)*W;w+=`<rect data-p="${p}" x="${x+1}" y="1" width="${W-2}" height="${H-2}" rx="4" fill="${fill||'#f7f3ee'}" stroke="#0f2c2f"/>`;if(on)w+=`<text x="${x+W/2}" y="${H-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#1b1b1b" pointer-events="none">${names[k]}</text>`}
   else{const x=(o*7+WH.filter(v=>v<k).length)*W-9;b+=`<rect data-p="${p}" x="${x}" y="1" width="18" height="92" rx="3" fill="${fill||'#1b1b1b'}" stroke="#0f2c2f"/>`;if(on)b+=`<text x="${x+9}" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#1b1b1b" pointer-events="none">${names[k]}</text>`}}
  kb.innerHTML=w+b;
  $('cn').textContent=roots[st.r]+nm(st.t)+(inv?` (${['','1st','2nd','3rd','4th'][inv]} inversion)`:'');
  $('cnotes').textContent=notes.map(p=>names[p%12]).join(' ');
  $('cf').textContent=iv.map(x=>IV[x]).join(' ');
  for(const x of $('roots').children)x.setAttribute('aria-pressed',+x.dataset.r===st.r);
  for(const x of $('types').children)x.setAttribute('aria-pressed',+x.dataset.t===st.t);
  $('pos').disabled=!inv;
  try{localStorage.setItem('lab-chord',JSON.stringify({r:st.r,t:st.t}))}catch(e){}
 }
 function dia(){
  const sc=SC[key.s],sev=$('sev').getAttribute('aria-pressed')=='true';
  const names=flatR.includes(key.r)?FL:SH;
  $('dia').innerHTML=sc.map((d,i)=>{const g=j=>(sc[(i+j)%7]-d+12)%12,t3=g(2),t5=g(4),t7=g(6);
   let ty=t3==4&&t5==7?0:t3==3&&t5==7?1:2;
   let ti=ty;if(sev){ti=ty==0?(t7==11?5:7):ty==1?6:8}
   const r=ROM[i],lab=ty==0?r.toUpperCase():r,suf=sev?(ty==2?'ø7':ti==5?'maj7':'7'):(ty==2?'°':'');
   return `<button data-r="${(key.r+d)%12}" data-t="${ti}"><span>${lab}${suf}</span><small>${names[(key.r+d)%12]}${nm(ti).replace(' major','').replace(' minor','m').replace(' diminished','°')}</small></button>`}).join('');
 }
 $('roots').addEventListener('click',e=>{const x=e.target.closest('button');if(x){st.r=+x.dataset.r;st.inv=0;draw()}});
 $('types').addEventListener('click',e=>{const x=e.target.closest('button');if(x){st.t=+x.dataset.t;st.inv=0;draw()}});
 kb.addEventListener('click',e=>{const p=e.target.dataset&&e.target.dataset.p;if(p!=null){st.r=+p%12;st.inv=0;draw()}});
 $('inv').addEventListener('click',()=>{st.inv=(st.inv+1)%T[st.t][1].length;draw()});
 $('pos').addEventListener('click',()=>{st.inv=0;draw()});
 $('kroot').addEventListener('change',e=>{key.r=+e.target.value;dia()});
 $('kscale').addEventListener('change',e=>{key.s=e.target.value;dia()});
 $('sev').addEventListener('click',e=>{e.currentTarget.setAttribute('aria-pressed',e.currentTarget.getAttribute('aria-pressed')!='true');dia()});
 $('dia').addEventListener('click',e=>{const x=e.target.closest('button');if(x){st.r=+x.dataset.r;st.t=+x.dataset.t;st.inv=0;draw();fEl.scrollIntoView({block:'nearest'})}});

 const L=[
 ['1','What a chord is','A chord is three or more notes played together. The simplest kind, a triad, is "play one, skip one, play one, skip one, play one" on the white keys.',[[0,0]],'Right hand fingers 1, 3 and 5 (thumb, middle, pinky) on C, E and G.','Play it, let go, play it again. 10 times without looking.'],
 ['2','Your first three: C, F and G major','Keep the same 1-3-5 hand shape and move it to start on F, then on G. All white keys.',[[0,0],[5,0],[7,0]],'Right hand 1-3-5. Left hand 5-3-1 (pinky on the bottom note).','Move between them slowly. Keep the shape stiff and let the arm move.'],
 ['3','Three minor chords: A, D and E minor','Same skip-a-key shape, starting on A, D and E. Still all white keys, but they sound softer and sadder.',[[9,1],[2,1],[4,1]],'Right hand 1-3-5 again.','Play C major then A minor and listen for the change in mood.'],
 ['4','Major vs minor','The only difference is the middle note: one key lower (often a black key) makes major into minor.',[[0,0],[0,1],[7,0],[7,1]],'Keep fingers 1 and 5 still; only finger 3 moves down one key.','Switch C to C minor and back, then G to G minor. Hear the colour change.'],
 ['5','Inversions: move less','Take the bottom note and put it on top. Same chord, different shape, and often closer to the next chord.',[[0,0],[5,0]],'Root position 1-3-5. First inversion 1-2-5. Second inversion 1-3-5.','Use Next inversion in the finder above. Find the F major shape that is closest to your C major hand.'],
 ['6','Seventh chords','Add one more skip on top: a fourth note. These are the soft, jazzy sounds in lofi.',[[0,5],[9,6],[2,6],[7,7]],'Right hand 1-2-3-5 for four notes.','Play each one slowly and name its notes out loud.'],
 ['7','Both hands','Left hand plays just the bottom note of the chord (the root), low down. Right hand plays the chord.',[[0,0],[5,0],[7,0],[9,1]],'Left hand finger 5 on the root, an octave or two lower.','Play the left note first, then the chord. Then together.']
 ];
 const lad=$('ladder');
 if(lad){lad.innerHTML=L.map(l=>`<article class="card lesson" id="lesson-${l[0]}"><span class="st">Lesson ${l[0]}</span><h3>${l[1]}</h3><p>${l[2]}</p><div class="row">${l[3].map(c=>`<button class="chordbtn" data-r="${c[0]}" data-t="${c[1]}">${roots[c[0]]}${nm(c[1])}</button>`).join('')}</div><ol><li><b>Fingers:</b> ${l[4]}</li><li><b>Practice:</b> ${l[5]}</li></ol></article>`).join('');
  lad.addEventListener('click',e=>{const x=e.target.closest('.chordbtn');if(x){st.r=+x.dataset.r;st.t=+x.dataset.t;st.inv=0;draw();fEl.scrollIntoView({behavior:'smooth',block:'start'})}});}
 draw();dia();
}

if(page=='index'){
 const W=[
["Wake the hands up","Dec 14 to 20","Old plan: daily Piano Marvel and chord lessons 1 and 2","Learn your tools 1: Launchkey setup, Learn Push 2 basics, Ableton Learn Beats course","C and G five-finger patterns"],
["Fresh start in Live","Dec 21 to 27","Start the course from the top: the interface, the browser, Session View and clips. Copy every step in your own set.","Open an empty set. Build one 4 to 8 bar drum loop on Push 2, then save it as Loop 1.","Chord lesson 3: A, D and E minor"],
["Loops","Dec 28 to Jan 3","Keep going in order. Hands-on focus: MIDI clips, instruments, recording from the Launchkey and editing notes.","Empty set again: drums, then chords you play on the Launchkey or FP-10, then a simple bass line. Save it as Loop 2.","Chord lessons 4 and 5"],
["Sound and swing","Jan 4 to 10","Keep going. Hands-on focus: audio effects, groove and swing, working with samples.","Give your favourite loop the lofi chain and some swing (see Recipes). Then make one new loop.","Chord lessons 6 and 7"],
["First track","Jan 11 to 17","Keep going. Hands-on focus: Arrangement View, turning loops into a song, simple automation.","Arrange your best loop into a 1 to 2 minute lofi track: intro, main part, a break, an ending. Export it. First track done.","Play your track's chords on the FP-10"],
["Mix it","Jan 18 to 24","Keep going. Hands-on focus: mixing basics, levels, panning, EQ and compression.","Give track 1 a quick mix and export again. Then start track 2 from an empty set.","5 minutes of Piano Marvel"],
["Finish line","Jan 25 to 31","Keep going, or rewatch any lesson that didn't stick.","Finish track 2, plus a quick track 3 if it's flowing. Export them. Two or three simple finished tracks.","5 minutes of Piano Marvel"],
["Stretch: synthwave","Feb 1 to 7","Any synth lessons in the course, plus Learning Synths for filters and envelopes.","Stretch goal, no pressure: a short synthwave sketch with a Drift pad, an arp and a gated snare.","5 minutes of Piano Marvel"]
 ];

 const DN=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
 const LOG=(window.PRACTICE_LOG||[]).filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(e.date));
 const byDate={};for(const e of LOG)byDate[e.date]=e;
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const pd=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd)};
 const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),st0=new Date(2026,11,14);
 const diff=Math.round((t0-st0)/864e5),wi=diff<0?0:Math.min(7,Math.floor(diff/7)),di=diff<0?-1:diff%7,w=W[wi];
 const dayDate=(i,j)=>new Date(2026,11,14+i*7+j);
 const fmt=t0.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"});
 const $=id=>document.getElementById(id);
 $('when').textContent=diff<0?`${fmt}. Week 1 starts Monday, December 14. Here's a preview.`:diff>=56?`${fmt}. All 8 weeks done. Keep the daily habit going.`:`${fmt} · Week ${wi+1}, day ${di+1}: ${w[0]}`;
 const dow=t0.getDay(),wkend=dow===0||dow===6;
 $('todayh').textContent=wkend?'Today: weekend build in Live':'Tonight: one Dr. Jay lesson';
 const prev=LOG.filter(e=>e.date<ymd(t0)&&e.date>=ymd(new Date(t0-3*864e5))&&e.next).sort((x,y)=>x.date<y.date?1:-1)[0];
 $('tasks').innerHTML=(prev?`<div class="task"><span class="mins">Next</span><div><b>From your last session</b><span>${esc(prev.next)}</span></div></div>`:'')+(wkend?[["1.5 to 2 hr","Weekend build",w[3],'<a href="recipes.html">Open the recipes</a>'],["30 to 40 min","Or catch up on a Dr. Jay lesson",w[2],""]]:[["30 to 40 min","One Dr. Jay lesson, hands-on in Live",w[2],""]]).concat([["Optional","Piano, 5 min if you feel like it",w[4],'<a href="chords.html#ladder">Open the chord lessons</a>']]).map(t=>`<div class="task"><span class="mins">${t[0]}</span><div><b>${t[1]}</b><span>${t[2]}</span>${t[3]?'<br>'+t[3]:''}</div></div>`).join('');
 $('beat').textContent=w[3];
 $('beatwhen').textContent=wkend?'Today or tomorrow, 1.5 to 2 hours':'This weekend, 1.5 to 2 hours';
 const te=byDate[ymd(t0)];
 $('todaynote').innerHTML=te?`<b>Logged today.</b> ${esc(te.note||(te.did||[]).join('. '))}`:'<b>Not logged yet.</b> When you\'re done, tell Claude in the Music Lerning project what you worked on, and it will add it here.';
 const strip=i=>DN.map((d,j)=>{const dt=dayDate(i,j),e=byDate[ymd(dt)],isT=i==wi&&j==di;return `<span class="day${e?' on':''}${isT?' is-today':''}" title="${esc(d+(e?': '+(e.did||[]).join(', '):''))}"><i aria-hidden="true">${e?'✓':''}</i>${d.slice(0,2)}<span class="vh">${e?' practised':' no entry'}</span></span>`}).join('');
 const cnt=i=>DN.filter((d,j)=>byDate[ymd(dayDate(i,j))]).length;
 $('strip').innerHTML=strip(wi);$('wkcount').textContent=`${cnt(wi)} this week, aim for 4`;
 const inPlan=LOG.filter(e=>{const d=Math.round((pd(e.date)-st0)/864e5);return d>=0&&d<56}).length;
 $('fill').style.width=Math.min(100,inPlan/32*100)+'%';$('count').textContent=inPlan+(inPlan==1?' session':' sessions')+' logged';
 const entry=e=>`<article class="jr"><div class="jd">${esc(pd(e.date).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}))}${e.mins?` · ${esc(e.mins)} min`:''}</div><div>${(e.did||[]).length?`<ul>${e.did.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${e.note?`<p>${esc(e.note)}</p>`:''}</div></article>`;
 $('weeks').innerHTML=W.map((x,i)=>{const es=DN.map((d,j)=>byDate[ymd(dayDate(i,j))]).filter(Boolean);return `<details class="wk${i==wi?' cur':''}"${i==wi?' open':''}><summary><span class="n">${i+1}</span><span><b>${x[0]}</b><small>${x[1]}</small></span><span class="c">${es.length} logged</span></summary><div class="wkb"><dl><dt>${i?'Weeknights, 3 x 30 to 40 min':'Daily'}</dt><dd>${x[2]}</dd><dt>${i?'Weekend build, 1.5 to 2 hours':'Weekend session'}</dt><dd>${x[3]}</dd><dt>${i?'Piano, optional':'Piano'}</dt><dd>${x[4]}</dd></dl><div class="strip">${strip(i)}</div>${es.length?`<div class="jlist">${es.map(entry).join('')}</div>`:''}</div></details>`}).join('');
 const recent=LOG.slice().sort((a,b)=>a.date<b.date?1:-1).slice(0,10);
 $('journal').innerHTML=recent.length?recent.map(entry).join(''):'<p class="none">No entries yet. Tell Claude what you practised and it shows up here.</p>';
}
}
