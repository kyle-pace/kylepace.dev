{
const LM="https://www.ableton.com/en/live-manual/12/",PM=LM+"using-push-2/",NG="https://userguides.novationmusic.com/hc/en-gb/articles/";
const LKD=NG+"27441122123154",LKF=NG+"27537167308562",LKC=NG+"27441151213330",LKH=NG+"27441121693714",LKS=NG+"27441183888658";
const I=(n,k,x,y,w,h,what,how,m,r)=>({n,k,x,y,w,h,what,how:how||[],m,r});
const L=(r,c)=>[c?92.8:87,33+r*5.7,5.4,4.8];
const LC=r=>[2,33+r*5.7,9.5,4.8];
const P=(n,a,what,how)=>I(n,"btn",a[0],a[1],a[2],a[3],what,how);
const D={
push:{t:"Push 2",W:100,H:86,s:"Fixed Length",m:PM,ml:"Push 2 chapter of the Live 12 manual",note:"Drawn by area, not to scale. Find the label printed on your Push, or search. Hold Shift with many buttons for a second job.",items:[
I("Tempo encoder","knob",3,2,5,5,"The small encoder above Tap Tempo changes the tempo.",["Turn it: 1 BPM per step.","Hold Shift while turning for 0.1 BPM steps."]),
I("Swing encoder","knob",10.5,2,5,5,"The small encoder above Metronome sets the swing amount.",["Swing is used by Quantize and Repeat.","Small amounts give a lazy, lofi feel."]),
I("Tap Tempo","btn",2,8,7,3.6,"Sets the tempo from your taps.",["Tap it once per beat, a few times in a row."]),
I("Metronome","btn",9.5,8,7,3.6,"Turns Live's click on or off.",[]),
I("Delete","btn",2,12.8,7,3.6,"Deletes things.",["Hold Delete and press a clip, pad, step, device or track to delete it.","In Note mode, a plain press deletes the clip.","Delete + Automate clears a clip's automation."]),
I("Undo","btn",9.5,12.8,7,3.6,"Undoes your last action.",["Shift + Undo redoes."]),
I("Mute","btn",2,17.6,7,3.6,"Mutes the selected track.",["Hold Mute and press a track button, pad or step to mute just that.","Hold it for a moment and it stays on."]),
I("Solo","btn",9.5,17.6,7,3.6,"Solos the selected track.",["Hold Solo and press a track button or pad to solo that.","Hold it for a moment and it stays on."]),
I("Stop Clip","btn",2,22.4,14.5,3.6,"Stops the playing clip on the selected track.",["Shift + Stop Clip stops all clips.","Hold it for a moment and it stays on."]),
P("Convert",LC(0),"Converts the current instrument or clip into something else.",["The choices depend on what is selected and show on the display."]),
P("Double Loop",LC(1),"Doubles the loop length and copies what is in it.",["Turn a 1 bar beat into 2 bars, then change the second bar."]),
P("Quantize",LC(2),"Snaps notes to the grid.",["Press: quantize the selected notes, or the whole clip.","Hold: open the quantize settings.","Hold Quantize and press a drum pad to quantize only that drum."]),
P("Duplicate",LC(3),"Copies things.",["Hold Duplicate and press a clip, pad or track to copy it.","In Clip workflow, a press copies the selected clip to the next slot."]),
P("New",LC(4),"Gets you a fresh, empty clip slot.",["Stops the selected clip and gets ready for a new recording."]),
P("Fixed Length",LC(5),"Makes new recordings a set length.",["Press to turn it on or off.","Hold it to choose the length.","With it on, recording stops at the bar line and the clip loops."]),
P("Automate",LC(6),"Records encoder moves as automation.",["Turn it on, record, and move encoders.","Shift + Automate brings back automation you overrode.","Delete + Automate clears a clip's automation."]),
P("Record",LC(7),"Records clips in Session.",["Press to start, stop or overdub a clip.","Shift + Record turns Arrangement recording on or off.","Hold Record and press a lower display button to arm that track."]),
P("Play",LC(8),"Starts and stops Live.",["Shift + Play while stopped jumps back to the start."]),
I("Touch strip","strip",12.5,33,3.6,51,"Pitch bend or mod wheel while you play notes.",["Hold Select and tap the strip to switch between pitch bend and mod wheel.","On a drum track it picks which bank of 16 drums the pads show.","While step sequencing it moves the note range."]),
I("Track encoders","grp",19,2,60,5.5,"Eight encoders whose job follows the mode: device controls in Device, volume, pan and sends in Mix, clip settings in Clip.",["The display shows what each one controls.","Hold Shift while turning for fine steps."]),
I("Upper display buttons","r8",19,8.6,60,2.8,"Eight buttons above the display. Their job changes with the mode.",["Read the label on the display next to the button, then press it."]),
I("Display","screen",19,12.2,60,12,"Shows the mode you are in and what the encoders and display buttons do right now.",["Lost? Look here first."]),
I("Lower display buttons","r8",19,25.4,60,2.8,"Eight buttons below the display. In most modes they select tracks.",["Hold Record and press one to arm that track.","Hold Mute or Solo and press one to mute or solo that track.","In Browse mode, Load sits on one of these."]),
I("Pads","pads",19,33,60,51,"The 8 by 8 grid. What it does depends on the mode.",["Note mode: play notes or drums, or step sequence.","Session mode: each pad is a clip. Press to launch.","Layout changes how the pads are laid out."],PM,8),
I("Scene/Grid buttons","col",80.5,33,4.5,51,"The column of buttons to the right of the pads.",["Session mode: launch a whole row of clips (a scene).","Note mode: set the step sequencer and Repeat rate, like 1/8 or 1/16."]),
I("Master encoder","knob",90,2,5,5,"The far-right encoder sets the Main volume.",[]),
I("Setup","btn",81,8,8,3.6,"Push settings: pad brightness, velocity response and workflow.",[]),
I("User","btn",90,8,8,3.6,"Turns off Push's built-in functions so it can be remapped.",["If Push stops behaving normally, check that User is off."]),
I("Add Device","btn",81,12.8,8,3.6,"Opens the browser to add a device to the selected track.",[]),
I("Add Track","btn",90,12.8,8,3.6,"Opens the browser to add a MIDI, audio or return track, with a device if you like.",[]),
I("Device","btn",81,17.6,8,3.6,"Device mode: the encoders control the selected device.",["Hold it to peek, release to go back."]),
I("Mix","btn",90,17.6,8,3.6,"Mix mode: volume, pan and sends on the encoders.",["Press again to switch between Track and Global mix.","Hold it to peek."]),
I("Browse","btn",81,22.4,8,3.6,"Browse mode: load instruments, kits and effects.",["Scroll with the encoders, then press Load on the display buttons.","After loading, Load Next and Load Previous let you flick through."]),
I("Clip","btn",90,22.4,8,3.6,"Clip mode: settings for the selected clip.",["Hold it to peek."]),
I("Master","btn",81,27.2,8,3.6,"Selects the Main track.",["Press again to go back to the track you were on."]),
P("Repeat",L(0,0),"Note repeat: hold a pad and it retriggers.",["The rate comes from the Scene/Grid buttons.","Hold Repeat (instead of pressing) to use it just for a moment."]),
P("Accent",L(0,1),"Plays every note at full velocity.",["Hold it for a temporary accent."]),
P("Scale",L(1,0),"Pick the key and scale for the pads.",["Works in Note mode on an instrument track."]),
P("Layout",L(1,1),"Changes the pad layout.",["Instrument track: switches between playing notes and the melodic step sequencer.","Drum track: cycles Loop Selector, 16 Velocities and 64 pads.","Session mode: shows the Session Overview.","Shift + Layout locks the alternate layout."]),
P("Note",L(2,0),"Note mode: the pads play notes or drums.",[]),
P("Session",L(2,1),"Session mode: the pads launch clips.",["Hold it to peek, release to go back."]),
P("Octave Up",L(3,0),"Moves the pads up an octave, up a bank of 16 drums, or up eight scenes, depending on the mode.",[]),
P("Octave Down",L(3,1),"Moves the pads down an octave, down a bank of 16 drums, or down eight scenes, depending on the mode.",[]),
P("Page Left",L(4,0),"Previous step sequencer page, or moves the Session view eight tracks left.",[]),
P("Page Right",L(4,1),"Next step sequencer page, or moves the Session view eight tracks right.",[]),
I("Arrow keys","btn",87,61.5,11.2,10.5,"Move between tracks, scenes, clips or browser columns, depending on the mode.",[]),
I("Shift","btn",87,79.2,5.4,4.8,"Hold for second functions, and for fine steps on encoders.",[]),
I("Select","btn",92.8,79.2,5.4,4.8,"Hold Select and press a clip, pad or scene to select it without launching it.",["Select + tap the touch strip switches pitch bend and mod wheel."]),
I("Footswitch 1 (back)","x",null,0,0,0,"A pedal plugged in here acts as a sustain pedal.",[]),
I("Footswitch 2 (back)","x",null,0,0,0,"Tap to toggle Record. Double-tap acts like New.",[])
]},
lk:{t:"Launchkey Mini MK4 25",W:100,H:52,s:"Shift",m:LKD,ml:"Novation's Launchkey Mini 25 MK4 guide",note:"Drawn by area, not to scale. Encoder and pad modes are chosen with Shift + a pad.",items:[
I("Pitch strip","strip",2,4,3,24,"Bends the pitch of the notes you play.",[],LKH),
I("Mod strip","strip",6,4,3,24,"A touch strip for modulation. What it changes depends on the sound, often vibrato or a filter.",[],LKH),
I("Screen","screen",11,4,17,8,"Shows modes, control names and values, and the track name when you change tracks.",["Hold Shift and turn an encoder to see what it controls without changing it."]),
I("Shift","btn",11,14,5.5,4.5,"Hold for second jobs.",["Shift + pads 1 to 8: encoder modes (Plugin, Mixer, Sends, Transport, Custom 1 to 4).","Shift + pads 9 to 16: pad modes (DAW, Drum, User Chord, Chord Map, Custom 1 to 4).","Shift + Record: Capture MIDI.","Shift + Scale: Fixed Chord on or off.","Shift + Arp: latch the arp.","While Shift is held, the Track buttons light; press one to change track."],LKC),
I("Settings","btn",17,14,5.5,4.5,"Opens the settings pages.",["Step through the pages with the pad bank buttons."],LKS),
I("Play","btn",23,14,5.5,4.5,"Starts and stops playback in Live.",[]),
I("Record","btn",11,20,5.5,4.5,"Session Record in Session View, Arrangement Record in Arrangement View.",["Shift + Record: Capture MIDI. What you just played becomes a clip."]),
I("Octave down","btn",17,20,5.5,4.5,"Moves the keys down an octave.",["Press both octave buttons together to reset.","Shift + Octave transposes instead of shifting a whole octave."]),
I("Octave up","btn",23,20,5.5,4.5,"Moves the keys up an octave.",["Press both octave buttons together to reset.","Shift + Octave transposes instead of shifting a whole octave."]),
I("Arp","btn",31,4,5,4.5,"Built-in arpeggiator: turns a held chord into a pattern.",["Press to turn it on. The encoders become BPM, Swing, Rate, Gate, Type, Oct, Mut and Rytm.","Shift + Arp latches it, so notes keep playing after you let go.","Hold Arp to edit the pattern on the pads."],LKF),
I("Scale","btn",31,9.5,5,4.5,"Scale mode: keeps what you play in key.",["Press to turn it on. Encoder 1 sets the root, 2 the scale, 3 the mode (Snap, Filter out of Scale or Easy Scale).","Hold Shift + Scale and press keys to store a Fixed Chord. Shift + Scale turns it on or off."],LKF),
I("Encoders","grp",38,3,50,8,"Eight encoders. Their job follows the encoder mode: Shift + pads 1 to 4 in Live.",["Plugin: eight controls of the selected device.","Mixer and Sends: levels for the tracks in view.","Transport: 1 position, 2 and 3 zoom, 4 and 5 loop start and end, 6 marker, 8 tempo."]),
I("Encoder bank up","btn",90,3,4.5,3.8,"Next page of eight controls.",["In Plugin mode, Shift + this changes which device on the track you control."]),
I("Encoder bank down","btn",90,7.3,4.5,3.8,"Previous page of eight controls.",["In Plugin mode, Shift + this changes which device on the track you control."]),
I("Pad bank up","btn",31,15.5,5,5.5,"Moves up.",["Clip mode: moves the 2 by 8 focus box through clips.","Sequencer mode: previous step page."]),
I("Pad bank down","btn",31,22,5,5.5,"Moves down.",["Clip mode: moves the 2 by 8 focus box through clips.","Sequencer mode: next step page (17 to 32 and on)."]),
I("Pads","pads",38,15,50,13,"Sixteen pads. Their job follows the pad mode: Shift + pads 9 to 16.",["Drum (Shift + pad 10): play a Drum Rack. This is the default.","DAW (Shift + pad 9): press once for Clip mode to launch clips, twice for a 16-step sequencer.","Chord Map (Shift + pad 12): chords that fit your scale, one per pad.","Sequencer: hold a step and turn encoders 1 to 4 for velocity, length, fine length and nudge."],LKD,2),
I("Scene launch >","btn",90,15.5,4.5,5.5,"Launches the scene: the whole row of clips.",["In Chord Map, press it then a performance pad to latch that pad."]),
I("Func","btn",90,22,4.5,5.5,"Second functions for the current pad mode.",["Clip mode: cycles the bottom row between Clip, Stop, Mute and Solo.","Sequencer mode: Func + Down doubles the clip."]),
I("Keys","kb25",2,31,96,19,"25 mini keys. They play whichever track is selected in Live.",["The octave buttons move them up or down.","With Scale on, they snap to the scale."]),
I("USB-C (back)","x",null,0,0,0,"Data and power in one cable.",[],LKH),
I("MIDI Out (back)","x",null,0,0,0,"TRS type A MIDI out, for hardware synths.",[],LKH),
I("Sustain (back)","x",null,0,0,0,"For a sustain pedal. Other pedal types are not supported.",[],LKH)
]},
live:{t:"Live 12 screen",W:100,H:60,s:"Browser",m:LM+"live-concepts/",ml:"Open this in the Live 12 manual",note:"Live 12's main window, simplified. Some areas can be shown or hidden, so yours may differ.",items:[
I("Browser options","cb",0.5,0.6,6,4,"Shows or hides the Browser.",["Shortcut: <kbd>Cmd Option B</kbd>."],LM+"working-with-the-browser/"),
I("Tempo and metronome","cb",7.5,0.6,15,4,"Tempo, Tap and the metronome.",["Click the tempo and type a number, or drag up and down.","Click Tap in time to set the tempo.","The metronome button turns the click on or off."]),
I("Scale","cb",23.5,0.6,7,4,"The Set's key and scale, new in Live 12.",["Pick a root and scale here.","MIDI clips can highlight the scale's notes, and some devices can follow it."],LM+"editing-midi/"),
I("Follow and position","cb",31.5,0.6,8,4,"Follow keeps the view scrolling with playback. The numbers show the play position in bars, beats and sixteenths.",[]),
I("Transport","cb",40.5,0.6,10,4,"Play, Stop and Arrangement Record.",["<kbd>Space</kbd> plays or stops.","<kbd>F9</kbd> records into the Arrangement."],LM+"recording-new-clips/"),
I("Automation and Capture","cb",51.5,0.6,10,4,"Automation Arm, Re-enable Automation and Capture MIDI.",["Automation Arm on: knob moves are recorded as automation.","Capture MIDI (<kbd>Cmd Shift C</kbd>) turns what you just played into a clip."],LM+"automation/"),
I("Arrangement loop","cb",62.5,0.6,10,4,"Turns the Arrangement loop on or off and sets where it starts and how long it is.",[],LM+"arrangement-view/"),
I("MIDI and CPU","cb",73.5,0.6,11.5,4,"MIDI lights flash when Live receives MIDI. The CPU meter shows how hard your Mac is working.",["Keys not making sound? Check that the MIDI light flashes when you play."]),
I("View selector","cb",86,0.6,13.5,4,"Switches between Session and Arrangement View.",["Shortcut: <kbd>Tab</kbd>."]),
I("Browser","pane",0.5,5.6,19,37,"Every sound, instrument, effect, sample and plug-in, plus your own folders.",["<kbd>Cmd F</kbd> to search.","Click an item to preview it.","Double-click to load it onto the selected track, or drag it onto a track."],LM+"working-with-the-browser/"),
I("Session View","sess",20.5,5.6,68,27,"Tracks are columns and each cell is a clip slot. Made for jamming and trying loops.",["Click a clip's triangle to launch it.","A row of clips is a scene.","Arm a track and empty slots show record buttons."],LM+"session-view/"),
I("Scenes and Main track","pane",89.5,5.6,10,37,"Scene launch buttons, with the Main track's volume below.",["Click a scene's triangle to launch the whole row.","Stop All Clips sits at the bottom of this column."],LM+"session-view/"),
I("Mixer","pane",20.5,33.6,68,9,"Each track's volume, pan, sends, mute, solo and arm, under its clips.",["Show or hide: <kbd>Cmd Option M</kbd>.","In Arrangement View the mixer sits to the right of the tracks."],LM+"mixing/"),
I("Clip View","pane",0.5,43.6,44,11.4,"The notes of a MIDI clip (piano roll) or the waveform of an audio clip, with loop and clip settings.",["Double-click a clip to open it.","<kbd>Shift Tab</kbd> switches between Clip and Device View."],LM+"clip-view/"),
I("Device View","pane",45.5,43.6,54,11.4,"The instruments and effects on the selected track. Sound flows left to right.",["<kbd>Shift Tab</kbd> switches between Clip and Device View.","Drop effects here from the Browser."],LM+"working-with-instruments-and-effects/"),
I("Info View","cb",0.5,55.8,19,3.8,"Names whatever you hover over and says what it does. The best learning tool in Live.",["Toggle it with the button in the bottom left corner, or press <kbd>?</kbd>."],LM+"first-steps/"),
I("Status bar","cb",20.5,55.8,65,3.8,"Messages, errors and update notices.",[]),
I("View toggles","cb",86.5,55.8,13,3.8,"Bottom right switches that show or hide the Clip View, Device View and Mixer.",[]),
I("Arrangement View","x",null,0,0,0,"The timeline: tracks are rows and time runs left to right. Where a loop becomes a song.",["<kbd>Tab</kbd> switches to it."],LM+"arrangement-view/"),
I("Learn View","x",null,0,0,0,"Built-in interactive lessons inside Live.",["<kbd>Cmd Option 7</kbd>, or the Help menu."],LM+"first-steps/"),
I("Groove Pool","x",null,0,0,0,"The grooves used in your Set. Adjust how much swing each one adds.",["<kbd>Cmd Option 6</kbd>."],LM+"using-grooves/")
]}};
{
const LV=LM;
const CB=()=>[
I("Browser options","cb",0.3,0.4,7.6,4.6,"Shows or hides the Browser.",["Shortcut: <kbd>Cmd Option B</kbd>."],LV+"working-with-the-browser/"),
I("Tempo and metronome","cb",8.2,0.4,14.4,4.6,"Tempo, Tap, time signature and the metronome.",["Click the tempo and type a number, or drag up and down.","Click Tap in time to set the tempo.","The metronome button turns the click on or off."],LV+"live-concepts/"),
I("Scale","cb",23,0.4,8,4.6,"The Set's key and scale, new in Live 12.",["Pick a root and scale here.","MIDI clips can highlight the scale's notes, and some devices can follow it."],LV+"editing-midi/"),
I("Follow and position","cb",31.4,0.4,9.6,4.6,"Follow keeps the view scrolling with playback. The numbers show the play position in bars, beats and sixteenths.",[],LV+"live-concepts/"),
I("Transport","cb",41.4,0.4,9,4.6,"Play, Stop and Arrangement Record.",["<kbd>Space</kbd> plays or stops.","<kbd>F9</kbd> records into the Arrangement."],LV+"recording-new-clips/"),
I("Automation and Capture","cb",50.8,0.4,10,4.6,"Automation Arm, Re-enable Automation and Capture MIDI.",["Automation Arm on: knob moves are recorded as automation.","Capture MIDI (<kbd>Cmd Shift C</kbd>) turns what you just played into a clip."],LV+"automation/"),
I("Arrangement loop","cb",61.2,0.4,11,4.6,"Turns the Arrangement loop on or off and sets where it starts and how long it is.",[],LV+"arrangement-view/"),
I("MIDI and CPU","cb",72.6,0.4,12,4.6,"MIDI lights flash when Live receives MIDI. The CPU meter shows how hard your Mac is working.",["Keys not making sound? Check that the MIDI light flashes when you play."],LV+"live-concepts/"),
I("View selector","cb",85,0.4,14.7,4.6,"Switches between Session and Arrangement View.",["Shortcut: <kbd>Tab</kbd>."],LV+"live-concepts/")];
const BR=()=>I("Browser","lv",0.3,5.4,22,35,"Every sound, instrument, effect, sample and plug-in, plus your own folders. The left side picks a category; the right side lists what is in it.",["<kbd>Cmd F</kbd> to search.","Click an item to preview it.","Double-click to load it onto the selected track, or drag it onto a track."],LV+"working-with-the-browser/");
const BOT=()=>[
I("Clip View","lv",0.3,40.8,43.7,14.6,"The notes of a MIDI clip (piano roll) or the waveform of an audio clip, with loop and clip settings on the left.",["Double-click a clip to open it.","<kbd>Shift Tab</kbd> switches between Clip and Device View.","<kbd>B</kbd> toggles Draw Mode for adding notes."],LV+"clip-view/"),
I("Device View","lv",44.4,40.8,55.3,14.6,"The instruments and effects on the selected track. Sound flows left to right.",["<kbd>Shift Tab</kbd> switches between Clip and Device View.","Drop effects here from the Browser.","The round button in a device's title bar turns it on or off."],LV+"working-with-instruments-and-effects/"),
I("Info View","cb",0.3,55.8,22,4,"Names whatever you hover over and says what it does. The best learning tool in Live.",["Toggle it with the button in the bottom left corner, or press <kbd>?</kbd>."],LV+"first-steps/"),
I("Status bar","cb",22.7,55.8,64,4,"Messages, errors and update notices.",[],LV+"live-concepts/"),
I("View toggles","cb",87.1,55.8,12.6,4,"Bottom right switches that show or hide the Clip View, Device View and Mixer.",[],LV+"live-concepts/")];
const XS=()=>[
I("Learn View","x",null,0,0,0,"Built-in interactive lessons inside Live.",["<kbd>Cmd Option 7</kbd>, or the Help menu."],LV+"first-steps/"),
I("Groove Pool","x",null,0,0,0,"The grooves used in your Set. Adjust how much swing each one adds.",["<kbd>Cmd Option 6</kbd>."],LV+"using-grooves/")];
D.live={t:"Session View",W:100,H:60,s:"Session View",m:LV+"session-view/",ml:"Open this in the Live 12 manual",note:"Live 12's main window in Session View, simplified, with example content. Press Tab in Live to switch views.",items:[...CB(),BR(),
I("Session View","lv",22.7,5.4,64,24.4,"Tracks are columns and each cell is a clip slot. Made for jamming and trying loops.",["Click a clip's triangle to launch it.","A row of clips is a scene.","Arm a track and empty slots show record buttons."],LV+"session-view/"),
I("Scenes and Main track","lv",87.1,5.4,12.6,35,"Scene launch buttons, with the Main track's volume below.",["Click a scene's triangle to launch the whole row.","Stop All Clips sits at the bottom of this column."],LV+"session-view/"),
I("Mixer","lv",22.7,30.2,64,10.2,"Each track's volume, pan, sends, mute, solo and arm, under its clips.",["Show or hide: <kbd>Cmd Option M</kbd>.","The number button is the track activator: off mutes the track."],LV+"mixing/"),
...BOT(),...XS()]};
D.arr={t:"Arrangement View",W:100,H:60,s:"Track lanes",m:LV+"arrangement-view/",ml:"Open this in the Live 12 manual",note:"Live 12's main window in Arrangement View, simplified, with example content. Press Tab in Live to switch views.",items:[...CB(),BR(),
I("Overview","lv",22.7,5.4,64,3.4,"A zoomed-out picture of the whole song. Click or drag in it to jump around.",[],LV+"arrangement-view/"),
I("Ruler and loop brace","lv",22.7,9.2,64,3.8,"Bar numbers along the top, with the loop brace showing the looped section.",["Drag the ends of the loop brace to change the loop.","Click in the ruler to move the start marker."],LV+"arrangement-view/"),
I("Track lanes","lv",22.7,13.4,49,27,"Your song over time: tracks are rows, time runs left to right.",["Drag clips to move them.","<kbd>Cmd E</kbd> splits a clip at the selection.","<kbd>A</kbd> shows automation lanes.","<kbd>Cmd J</kbd> consolidates a selection into one clip."],LV+"arrangement-view/"),
I("Track headers","lv",72.1,13.4,14.6,27,"Each track's name, with its activator (mute), solo and arm buttons.",["<kbd>Cmd R</kbd> renames the selected track.","<kbd>U</kbd> folds and unfolds tracks."],LV+"arrangement-view/"),
I("Arrangement mixer","lv",87.1,5.4,12.6,35,"Volume, pan and sends right next to the tracks.",["Show or hide the mixer with <kbd>Cmd Option M</kbd>."],LV+"mixing/"),
...BOT(),...XS()]};
}
const $=id=>document.getElementById(id);
const dev=$("dev"),chips=$("chips"),found=$("found"),info=$("minfo"),mq=$("mq"),tabs=$("mtabs"),note=$("dnote");
const ON=[...tabs.children].map(b=>b.dataset.d);for(const k in D)if(!ON.includes(k))delete D[k];
let cur=ON[0],hits=[];
try{const s=localStorage.getItem("lab-map");if(D[s])cur=s}catch(e){}
const pct=(v,t)=>v/t*100+"%";
function keys(){let h="";const B=[0,1,3,4,5,7,8,10,11,12];for(let i=0;i<15;i++)h+=`<i class="w" style="left:${i/15*100}%;width:${100/15}%"></i>`;for(const b of B)h+=`<i class="b" style="left:${(b+1)/15*100-2.2}%;width:4.4%"></i>`;return h}
const TC=["#ff6b6b","#ffb84d","#5ad1a7","#5aa9ff"],TN=["Drums","Keys","Bass","Pad"];
function padsPush(){let h="";for(let r=0;r<8;r++)for(let c=0;c<8;c++){let col="#2c3133";if(r<4)col=[0,4].includes(r*8+c)||[2,6,10,14,16,20,24,28].includes(r*8+c)?"#e8e8e8":"#3a4a5c";else if(c<4)col=(r==7&&c==0)?"#7CFC9A":"#f2c84b";else col=(r==4&&c==4)?"#7cc8ff":"#2f3a44";h+=`<i style="background:${col}"></i>`}return h}
function padsLk(){let h="";const C=["#ff5c7a","#ff5c7a","#f6b693","#f6b693","#5aa9ff","#5aa9ff","#5ad1a7","#5ad1a7"];for(let r=0;r<2;r++)for(let c=0;c<8;c++)h+=`<i style="background:${C[c]};opacity:${r?0.55:0.9}"></i>`;return h}
function disp(){let h="";for(let i=0;i<8;i++){const on=i<4;h+=`<b style="color:${on?TC[i]:"#8a979b"}">${on?TN[i]:"—"}</b>`}for(let i=0;i<8;i++){const on=i<4,v=[70,55,62,40][i]||0;h+=`<em style="--v:${on?v:0}%;--c:${on?TC[i]:"#333"}"></em>`}for(let i=0;i<8;i++)h+=`<s>${i<4?"Volume":""}</s>`;return`<span class="disp">${h}</span><small class="dlab">Mix mode, example</small>`}
function sess(){let h="";const cl=[[1,1,1,0,1,0],[1,1,0,1,0,0],[1,0,1,1,0,0],[0,1,1,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]];for(let c=0;c<8;c++){h+=`<span class="trk"><b style="background:${TC[c]||"#4a4a4a"};color:${c<4?"#111":"#eee"}">${c<4?(c+1)+" "+TN[c]:(c+1)+" MIDI"}</b>${cl[c].map((x,r)=>`<i style="${x?`background:${TC[c]}`:""}">${x&&r==0&&c<3?"▶":""}</i>`).join("")}</span>`}return`<span class="nm">${"Session View"}</span><span class="sg">${h}</span>`}
const TRK=[["1 Drums","#ff6b6b"],["2 Keys","#ffb84d"],["3 Bass","#5ad1a7"],["4 Pad","#5aa9ff"],["5 Lead","#c792ea"],["6 FX","#9aa0a6"]];
const SLOT=[["Beat A","Keys A","Bass A","Pad A",""],["Beat B","Keys B","","Pad B",""],["Beat A","","Bass B","","Lead"],["Fill","Keys C","Bass A","",""],["","","","",""]];
function lvMock(t){
 const row=(a)=>a.join("");
 switch(t){
 case"Browser":return`<span class="bw"><span class="bs">${["Search","Collections","Sounds","Drums","Instruments","Audio Effects","MIDI Effects","Plug-Ins","Clips","Samples","Grooves"].map((x,i)=>`<i${i==4?" class='on'":""}>${x}</i>`).join("")}</span><span class="bc">${["Analog","Collision","Drift","Drum Rack","Electric","Meld","Operator","Sampler","Simpler","Tension","Wavetable"].map((x,i)=>`<i${i==2?" class='on'":""}>${x}</i>`).join("")}</span></span>`;
 case"Session View":return`<span class="ss">${TRK.map((tr,c)=>`<span class="col6"><b style="background:${tr[1]}">${tr[0]}</b>${[0,1,2,3,4].map(r=>{const n=(SLOT[r]||[])[c]||"";return n?`<i style="--c:${tr[1]}"><u>${r==0&&c<3?"▶":"▷"}</u>${n}</i>`:`<i class="e"><u>■</u></i>`}).join("")}</span>`).join("")}</span>`;
 case"Scenes and Main track":return`<span class="sc"><b>Main</b>${[1,2,3,4,5].map(n=>`<i><u>▶</u>${n}</i>`).join("")}<em><s></s></em><i class="st">■ Stop</i></span>`;
 case"Mixer":return`<span class="mxr">${TRK.map((tr,c)=>`<span><em><s style="height:${[72,58,64,44,50,30][c]}%;background:${tr[1]}"></s></em><b style="background:${tr[1]}">${c+1}</b><b>S</b><b class="r">●</b></span>`).join("")}</span>`;
 case"Arrangement mixer":return`<span class="amx">${TRK.slice(0,4).map((tr,c)=>`<i><s style="width:${[72,58,64,44][c]}%;background:${tr[1]}"></s>${["0.0","−3.0","−1.5","−6.0"][c]}</i>`).join("")}</span>`;
 case"Clip View":return`<span class="cv"><span class="cp"><b>Keys A</b><i>Start 1.1.1</i><i>End 3.1.1</i><i>Loop on</i></span><span class="pr">${["C4","B3","A3","G3","F3","E3","D3","C3"].map(k=>`<i>${k}</i>`).join("")}<span class="nts">${[[4,2,20],[26,5,16],[48,1,22],[70,3,14],[10,6,12],[56,4,18]].map(n=>`<s style="left:${n[0]}%;top:${n[1]*12.5}%;width:${n[2]}%"></s>`).join("")}</span></span></span>`;
 case"Device View":return`<span class="dv">${[["Drift",4],["EQ Eight",0],["Reverb",3]].map(d=>`<span class="dd"><b><u>●</u>${d[0]}</b>${d[1]?`<span class="kn">${"<i></i>".repeat(d[1])}</span>`:`<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 30 C20 30 25 12 40 18 S70 22 100 8" fill="none" stroke="#ffb84d" stroke-width="2"/></svg>`}</span>`).join("<em>›</em>")}</span>`;
 case"Overview":return`<span class="ov">${[[0,30,"#ff6b6b"],[10,70,"#ffb84d"],[20,60,"#5ad1a7"],[30,50,"#5aa9ff"]].map((b,i)=>`<s style="left:${b[0]}%;width:${b[1]}%;top:${i*25}%;background:${b[2]}"></s>`).join("")}<i></i></span>`;
 case"Ruler and loop brace":return`<span class="rl"><s></s>${[1,5,9,13,17,21,25].map((n,i)=>`<i style="left:${i*16}%">${n}</i>`).join("")}</span>`;
 case"Track lanes":return`<span class="tl">${[[[0,32,"Beat A"],[32,32,"Beat B"],[64,16,"Fill"]],[[16,48,"Keys A"],[64,32,"Keys C"]],[[16,32,"Bass A"],[48,48,"Bass B"]],[[0,64,"Pad A"],[64,32,"Pad B"]]].map((r,ri)=>`<span>${r.map(c=>`<s style="left:${c[0]}%;width:${c[1]}%;--c:${TRK[ri][1]}">${c[2]}</s>`).join("")}</span>`).join("")}<i class="ph"></i></span>`;
 case"Track headers":return`<span class="th">${TRK.slice(0,4).map((tr,c)=>`<span><b style="border-color:${tr[1]}">${tr[0]}</b><u style="background:${tr[1]}">${c+1}</u><u>S</u><u class="r">●</u></span>`).join("")}</span>`;
 }
 return"";
}
function inner(it){
 const t=it.n;
 switch(it.k){
 case"cb":{const sh={"Browser options":"Browser","Tempo and metronome":"Tempo","Follow and position":"Position","Automation and Capture":"Capture","Arrangement loop":"Loop","MIDI and CPU":"MIDI / CPU","View selector":"Views"}[t];if(sh&&dev.classList.length&&/live|arr/.test(dev.className))return sh;return t}
 case"lv":return`<span class="lvb">${{"Scenes and Main track":"Scenes","Arrangement mixer":"Mixer","Ruler and loop brace":"Ruler"}[t]||t}</span>${lvMock(t)}`;
 case"grp":return"<i></i>".repeat(8);
 case"r8":return t.startsWith("Lower")?TC.concat(["","","",""]).map(c=>`<i style="${c?`background:${c}`:""}"></i>`).join(""):"<i class='w8'></i>".repeat(8);
 case"col":return`<span class="g" style="grid-template-rows:repeat(8,1fr)">${["1/4","1/4t","1/8","1/8t","1/16","1/16t","1/32","1/32t"].map((x,i)=>`<i${i==4?" class='lit'":""}>${x}</i>`).join("")}</span>`;
 case"pads":return`<span class="g" style="grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(${it.r},1fr)">${it.r==8?padsPush():padsLk()}</span>`;
 case"kb25":return keys();
 case"knob":return"";
 case"strip":return"<span class='leds'>"+"<i></i>".repeat(t=="Touch strip"?31:12)+"</span>";
 case"screen":return t=="Display"?disp():`<span class="lks"><small>Pad Mode</small>Drum</span>`;
 case"sess":return sess();
 case"pane":{
  if(t=="Browser")return`<span class="nm">Browser</span><span class="list">${["Sounds","Drums","Instruments","Audio Effects","MIDI Effects","Plug-Ins","Clips","Samples","Grooves"].map((x,i)=>`<i${i==2?" class='on'":""}>${x}</i>`).join("")}</span>`;
  if(t=="Mixer")return`<span class="nm">Mixer</span><span class="mx">${[0,1,2,3,4,5,6,7].map(c=>`<i><b style="height:${[70,55,62,40,0,0,0,0][c]}%;background:${TC[c]||"#555"}"></b></i>`).join("")}</span>`;
  if(t=="Clip View")return`<span class="nm">Clip View</span><span class="roll">${[[8,30,20,40],[40,20,55,25],[62,30,70,15],[20,60,12,55]].map(n=>`<i style="left:${n[0]}%;top:${n[1]}%;width:${n[2]/4}%"></i><i style="left:${n[2]+20}%;top:${n[3]}%;width:9%"></i>`).join("")}</span>`;
  if(t=="Device View")return`<span class="nm">Device View</span><span class="devs">${["Drift","EQ Eight","Reverb"].map(x=>`<i><b>${x}</b>${"<u></u>".repeat(4)}</i>`).join("<em>›</em>")}</span>`;
  if(t.startsWith("Scenes"))return`<span class="nm">Main</span><span class="scn">${"<i>▶</i>".repeat(6)}</span>`;
  return`<span class="nm">${t}</span>`}
 default:{
  const lab=t.replace(/^(Encoder|Pad) bank up$/,"▲").replace(/^(Encoder|Pad) bank down$/,"▼").replace("Scene launch >","&gt;").replace(" (back)","");
  const led={Play:"#5ee08a",Record:"#ff5c5c",Metronome:"#fff",Session:"#fff",Note:"#fff",Shift:"#fff"}[t];
  return led&&it.k=="btn"?`<span style="color:${led}">${lab}</span>`:lab}
 }
}
function lbl(it){const v=inner(it),plain=v.replace(/<[^>]*>/g,"");return plain==it.n&&!/<(i|b|em|s|small|span class)/.test(v)?v:`<span class="vh">${it.n}</span><span class="dk" aria-hidden="true">${v}</span>`}
function render(){
 const d=D[cur],sy=d.sy||1,H=d.H*sy;
 dev.className="dev "+cur;dev.style.aspectRatio=d.W+"/"+H;
 dev.innerHTML=d.items.map((it,i)=>it.x==null?"":`<button data-i="${i}" class="${it.k}" style="left:${it.x}%;top:${pct(it.y*sy,H)};width:${it.w}%;height:${pct(it.k=="knob"?it.w:it.h*sy,H)}">${lbl(it)}</button>`).join("");
 const x=d.items.map((it,i)=>it.x==null?`<button data-i="${i}">${it.n}</button>`:"").join("");
 chips.innerHTML=x?`<span>Not drawn:</span>${x}`:"";
 note.textContent=d.note;
 for(const b of tabs.children)b.setAttribute("aria-pressed",b.dataset.d==cur);
 mark();
 show(d.items.findIndex(it=>it.n==d.s));
}
function show(i){
 const d=D[cur],it=d.items[i];if(!it)return;
 for(const b of dev.children)b.classList.toggle("sel",+b.dataset.i===i);
 info.innerHTML=`<h3>${it.n}</h3><div class="meta">${d.t}</div><p>${it.what}</p>${it.how.length?`<ol>${it.how.map(x=>`<li>${x}</li>`).join("")}</ol>`:""}<p class="tip"><a href="${it.m||d.m}">${d.ml}</a></p>`;
}
function setDev(k,i){cur=k;try{localStorage.setItem("lab-map",k)}catch(e){}render();if(i!=null)show(i)}
function mark(){for(const b of dev.children)b.classList.toggle("hit",hits.some(h=>h[0]==cur&&h[1]==+b.dataset.i))}
mq.addEventListener("input",()=>{
 const v=mq.value.trim().toLowerCase();hits=[];
 if(v)for(const k in D)D[k].items.forEach((it,i)=>{if((it.n+" "+it.what+" "+it.how.join(" ")).toLowerCase().includes(v))hits.push([k,i])});
 hits.sort((a,b)=>(b[0]==cur)-(a[0]==cur));
 found.innerHTML=hits.slice(0,12).map(h=>`<button data-d="${h[0]}" data-i="${h[1]}">${D[h[0]].items[h[1]].n}${h[0]==cur?"":" · "+D[h[0]].t}</button>`).join("")+(v&&!hits.length?`<span class="dnote">No match. Try a word printed on the gear, like Record or Shift.</span>`:"");
 mark();
});
dev.addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(+b.dataset.i)});
chips.addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(+b.dataset.i)});
found.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.d!=cur)setDev(b.dataset.d,+b.dataset.i);else show(+b.dataset.i)});
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(b)setDev(b.dataset.d)});
render();
}
