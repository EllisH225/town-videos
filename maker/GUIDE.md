# How to make the daily "In this town…" shorts

Accounts, all Ellis's own and all fed from the same queue since 31 Dec 2026: TikTok @shorts4468 (Windsor.ai connector `tiktok_organic`), YouTube channel DoomscrollingVideos (`youtube`, account 306149) and Instagram @doomscrollingvideos (`instagram`, account 17841432153079268). Ellis asked for 5 new videos a day, fully automatic, **every video over a minute** (his rule since 29 Dec 2026: `q.py add` refuses anything of 61 seconds or less), and captions that get people commenting.

**AI labels (Ellis asked for them off, 31 Dec 2026).** Off on TikTok and nothing in the YouTube description: both apps ask for a label only on content that looks real, and these are cartoons with a generic computer voice. ON for Instagram: Meta requires it for realistic-sounding AI audio, and unlabelled posts lose their reach. So the pictures must stay clearly cartoon, the voice must never imitate a real person, and no caption may claim that a person drew, animated or voiced a video. If a video ever looks like real footage, it needs the label everywhere. Check these three rules on Sundays; if one changes, follow it and tell Ellis.

## 1. Set up (about 5 minutes)
`bash maker/setup.sh` rebuilds everything in `/home/claude/ten` and downloads the voices. It must end with READY. Work in `/home/claude/ten` from then on.

## 2. Look before you write
1. Read `maker/log.json`: every idea already used. Never repeat a premise, a punchline or a twist.
2. Pull the account's numbers (Windsor `get_data`, `tiktok_organic`, `last_28dT`: video_create_datetime, video_caption, video_views_count, video_likes, video_shares, video_comments, video_average_time_watched, video_full_watched_rate, video_duration). Make more of what holds people longest; small numbers prove nothing, so don't swing on one video.
   **The other two apps** (note what differs, never mix their numbers with TikTok's): YouTube `video, video_title, published_at, video_view_count, video_like_count, average_view_duration, average_view_percentage`; Instagram `media_id, media_caption, timestamp, media_views, media_like_count, media_reel_avg_watch_time` (milliseconds) and `media_reel_skip_rate` (share who left in the first 3 seconds: the same question as TikTok's 3-second number).
   **Then see where people leave** (`last_7dT`, saved to files): `video_id, video_view_retention_second, video_view_retention_percentage` for `python3 maker/ret.py retention.json names.json`, and `video_id, video_impression_sources_impression_source, video_impression_sources_percentage` for where views came from. The number to beat is **how many are still there at 3 seconds**: 45% over the first 19 videos (29-31 Dec). If a curve has a cliff later on, find the shot at that second and learn what was wrong with it.
3. **Money tracker.** Pull `date, total_followers_count, video_views` for `last_30dT`. Followers = the newest value above 0. 30-day views = the sum of `video_views` (today's is empty until tomorrow). Add `{date, followers, views30}` to `maker/numbers.json`. When a mark is crossed for the first time (followers 1,000 / 5,000 / 8,000 / 10,000; views 50,000 / 100,000), add it to `told` there and put it FIRST in the final message. With both 10,000 followers and 100,000 views, tell Ellis plainly that he can apply now: TikTok app, Creator Rewards, and that TikTok decides.
4. Up to 5 web searches: what "in this town" / Roblox-story videos and TikTok trends are up this week, and what day or season is coming in the next 3 days. Use trends as a THEME only.

## 3. Rules for the stories
Ellis's reference is the TikTok account @synelite1 (Huss Hero). Match the FORMAT and the energy, never the content: no "huss" chant, no basketball or partying story, none of its premises, characters, music or lines. If an idea could be mistaken for one of its videos, drop it.

**THE STYLE FROM 30 DEC 2026. Ellis sent a clip of @bellhollow.stories and said "I want our videos to look like that".** Night-time, real-looking, tense stories. Every new video uses the cinema look (`look:'cine'` in `meta`). **Pattern to copy for everything: `st/lost.js`** (script, shots, light, sound). `RESEARCH.md` has the facts about that account.

**The day's five:** five complete stories, one per video. (Their newest videos put all the parts of a story into one; we have hardly any followers yet, so nobody would find a Part 2.)

**Shape of a story**
1. First sentence: the rule, with something wrong in it. Second: it has just become Benny's problem. Both inside 6 seconds. "In this town, the lost and found has things you haven't lost yet. This morning, it had my hat."
2. Two or three small, exact, ordinary details that make it feel real. The grown-ups act as if it's normal. That is the scary bit.
3. It gets closer: his things, then his family, then him.
4. A warning from somebody who knows more than they say. A clock running.
5. The worst minute: alone, quiet, lights going, one sound.
6. He works it out from something the viewer has seen all along (the sign says lost AND FOUND), and does the thing nobody has ever done. Brave and kind beats clever.
7. Calm. Everything is fixed, except one thing only he notices.
8. A last line of ten words or fewer that opens it all up again, and one second of silence.
One dry, funny line per story at most, said straight.

**The first three seconds (31 Dec 2026: this is where we lose more than half of everybody).** Two openings, tested against each other every day; put `"hook":"cold"` or `"hook":"rule"` in log.json.
- `cold`, for three of the five: open ON the strangest picture of the story, already moving, close up, with a real sound on frame one (a phone ringing, a knock, a click). The first spoken words are the wrong thing itself, 8 words or fewer: "This box had my hat before I lost it." The rule comes second: "In this town, the lost and found gets things first."
- `rule`, for the other two: "In this town, ..." first, as now, but never on a still or empty wide shot. Something moves toward us, or somebody is looking at us, in the first half second.
- Both: a new picture by 1.2 s and another by 2.5 s, Benny's problem said by second 5, and no scenery shot before second 6. The first sheet picture must make sense with the sound off.

**The look (from the clip)**
- Night, dusk or a dim room. One lamp or window lights the scene from the side; the rest falls into dark. `e:'inN'` or `'in'` indoors, `'night'`, `'dread'` or `'sunset'` outside. Avoid `'day'`.
- Shots of 1-3 s. In turn: a wide shot with somebody small in it, a thing seen from above and slightly tilted (`down(...)` in `lost.js`), Benny's face straight on, and back. Low camera, slow push in. A new picture for every new fact.
- Faces hold still: `neu`, `wor`, `half`, `wide`, small eye moves. No waving about.
- Nothing floats over heads: no `tag`, `big`, confetti or hearts. Words only where they'd really be: a sign, a clock, a note, a photo.
- Captions, grain, shadows, cloth and hair come by themselves.
- `key:[side,height,colour,strength,width]` moves the main lamp for one shot (side -1..1, strength about 1, width .2-.95), `rim` / `rimI` the light behind, `amb` lifts the dark parts (1.5-2 if a sheet looks black), `fl` adds a small lamp in the scene, `br` and `sat` the whole picture.
- New places and things: `s:'hall'` (school hallway, `hall(n)` = how many ceiling lights are on), `s:'void'` (black), `lbox`, `clock(x,y,z,hour,minute,second)`, `photo(O)` in `post` for an old photo, `pcam(from,to,lookAt,zoom)` for a moving camera. Build new ones in `eng_cine.js`: real-looking, plain colours.
- Keep signs out of the caption band (the middle of the caption is two thirds of the way down).
- **Look at the sheet for black shots.** If you can't tell in half a second what a shot shows, light it or reframe it.

**The cover (rewritten 1 Jan 2027: Ellis said they all looked the same).** A cover is a real moment of THIS story with words on it, never a portrait of Benny on black. In `meta`: `cover:{t:['IT WAS AT','THE WINDOW'],tag:'THE WRONG DOOR',at:66.5,shot:{br:1.5},lay:'low',hue:'#ff7a3c',tc:'#0b7a2c'}`.
- `at` = the moment of the video to draw, with no caption on it: `[line,'word',offset]` (stays right when the voice changes) or a number of seconds. `shot` changes that shot for the cover only: `br` brighter (1.3-1.9 for dark scenes), `cam`, `rim`, `fn`. Choose the strangest thing you can see, big and simple: eyes at a window, a glowing button, an endless staircase, two sets of footprints.
- `lay` = where the words go: `top`, `low`, `split` (first line above, second below), `tilt` (tilted, second line on a colour block), `stack` (one word a line down the left; `z` size, `w` width, `hi` = which word is coloured). `hue` = colour of the second line, `tc` = label colour.
- **No two of the last six covers may share the same layout and colour, or the same main subject, and Benny's face is the subject of at most one in four.** Before queueing, put the new cover next to the last eight (`ffmpeg -frames:v 1` from each waiting file, older ones from `st/*.js`) and look at them together at thumbnail size. If you could mix two up, change one.
- Keep faces and the thing itself clear of the words, and everything important between y 240 and 1680: the profile grids cut off the rest.
- New cover on a finished video: change `cover` in `st/NAME.js`, then `python3 recover.py NAME FILE.mp4` (redraws two frames, leaves the rest as it was).

**Sound:** `music` `'dark'` (a hum and one far note), `'tense'` (adds a slow pulse), `'none'` just before the worst moment and for the last line. Small real sounds: `steps`, `click`, `tick`, `door`, `wind`, `breath`, `heart`. `nar:[1.1,1.02]`, natural and calm.

**Length:** three of the five 90-130 s (300-400 words), two of them 66-78 s (210-250 words, one place, one problem, no side story). So far people watch about 12-23 s whatever the length, so we test whether a tighter story gets finished more. Spread it: one of the short ones `cold`, one `rule`. Never 61 s or less. Theirs run nearly three minutes; go longer once ours hold people. About 12-15 minutes to render each, so queue each one as soon as it is ready and write the next meanwhile. If time gets short, make four good ones, not five rushed ones.

**Never copy theirs.** Their stories so far, all off limits: the man in the long coat, seven nails, the lottery family being hunted, missing posters with your face, the midnight alert with a price, playing dead at ten, digging in your sleep, the family word at the door, the edge of the world, the hole and the army, the gate and the siren, the cracked dome, houses that stand up, the upside-down town, the face in the window, parents hunting kids, the Checker on the porch, the second family in the house, the wooden clock men, the parade, masks, staring, smiles, "don't look away", the bridge and the fog, the burning, the election, the call from your own room, the season, "Bell Hollow". Nor their orange-haired boy in the green hoodie, or their yellow label on the cover. Same feeling, our own ideas, Benny's town.

**Scary for a 10-year-old, never cruel:** waiting, rules, empty places, things slightly wrong. Nobody is shown dying or being hurt, no blood, no weapons, no hunting or shooting people, no grown-up harming a child, nothing dangerous to copy. It ends with someone safe, even if something is still out there.

**What our best stories do (1 Jan 2027, The Dry House: 1,993 Instagram views, watched for 67 of 130 s).** Check every script against these before voicing it:
1. **It is about us by the second sentence.** "It snows on every house except one. This winter, it's our house." / "Nobody ever forgets anything. Except me." The weaker ones opened on a rule about nobody ("nobody makes a sound", "a stop where nobody gets on").
2. **Somebody might be lost, not something.** Dad four days late. A man nobody remembers. Write down the person and what they could lose before you write line one.
3. **No explaining between seconds 5 and 20.** `quiet` fell from 24% to 8% of viewers exactly while it said "You have to understand. Everybody stops. Cars stop..." Show how the rule works through something that happens to the teller. Every sentence there is a new event or makes it worse.
4. **The middle changes what the rule means.** "The snow only falls where somebody is still waiting. And we had stopped." Put that line at 40-55%. Until then the viewer has the wrong idea about it.
5. **The teller does one small, brave, kind thing** you can see: a lamp in a window, a yellow note, a scream out of a window. Never a fight, never luck.
6. **The last line is under eight words, sends you back to the start, and is not explained.** "There were two sets." "You kept my bear."
7. **One joke in every story,** dry and early, so the sad part lands. ("I don't have a dog.")
Read it out loud. Cut every line that only repeats the picture. If you can swap the town for any other place and nothing changes, it isn't finished.
**`maker/scripts.json` holds finished scripts: use them first, word for word,** best first, and set `used` to true. Add any really good new ones there when there is time left over.

**Every story needs** one emotional core you can say in five words, one small clue in the first ten seconds that pays off at the end, and one thing left unsaid that people will argue about in the comments.

**Ideas** come from `maker/scripts.json` (finished scripts) first, then `maker/ideas.json` (set `used` to true when you take one) or from something better you think of. They are seeds: rewrite them, and drop any that has since been done by somebody else.

**The narrator is always a man, and his tone changes all the way through (1 Jan 2027, Ellis: "I don't want a woman doing it", "different tones").** Never a woman's or a girl's voice as `N`. Mom, Grandma and girls may still speak their own short lines.
- **Who tells it:** `narr:'benny'` in `meta` picks the man: `benny` (the usual one, about half the videos), `benny2`, `leo` (best friend, funny, a bit of a liar), `dad` (drives a truck), `mailman` (old, kind), `driver` (the bus), `mayor`, `monster` (slow, gentle). He is the "I" of the story and it has to be a story only he could tell. Not the same one twice running. Put `"narr"` in log.json.
- **How each line is said:** `tones:'low calm hush ...'` in `meta`, one word for every line of `L`, `-` for lines other people say. `calm` ordinary; `low` slow and uneasy; `hush` nearly a whisper; `tense` quicker; `scared` fast and high; `warm` soft and slow; `dry` flat, for jokes; `big` slow and loud, for the one moment that changes everything.
- **Change tone at least every second line, and never three the same in a row.** Go DOWN to `hush` just before a shock, not up. One `big` in a story, two at most. `scared` at most twice. Jokes are `dry`. The last line is nearly always `hush` or `low`. Read the script out loud in those tones first: if a tone feels wrong, the line is wrong.
- A single line can carry its own: `['N','text',.35,'hush']`.

**Our own running joke (at most once a day now, and only where it is funny in a tense moment):** "Nope, nope, nope." said by whoever has just understood what is about to happen, while leaving. The boat is the other one: things in this town are always losing a boat.

<!-- The joke-list shape used up to 30 Dec is in git history, commit d34e6f5. -->
**Rules for all of them**
- The town takes the rule as far as it can go. Keep asking "and then what?".
- Something wrong in the picture in the first second. Short sentences, plain words, American spelling (Mom), calm deadpan voice.
- Mix the day: different places, times and problems across the stories.
- Original scripts, characters and jokes every time. Never copy a script, lyric, sound or catchphrase.
- No real people, brands, real Roblox avatars or logos, known characters, politics, religion, tragedies, sex, slurs, drugs, weapons or self-harm. Safe for a 10-year-old. Nothing dangerous kids could copy.

## 4. Files for one video: `st/<name>.js` (copy a pattern file)
- Write every story in one piece, like `st/lost.js`. Keep the 12 newest stories here; older ones are in git history.
- `meta`: title, `who:{}`, `nar:[speed,pitch]`, `hl` = CAPS words drawn big, `music:[[line,style,word?],…]` (comedy soft heart scary epic party none), `tail` .5-.8.
- `L`: `[voice,text,gap?]`, `{.2}` = pause. Voices: N narrator, K kid, P girl, M mom, D dad/mayor, G gran, B British man, Y other man. Write numbers as words.
- `sfx`: `[line,word(-1=last),name,gain,offset]`. Names: siren achoo quack ducks pop ding cash coin uncoin boing thud whoosh scratch boom beep down up heli truck horn bark cheer glass door knock rewind sparkle heart fail meow baa neigh snore wind storm tick splat shrink grow alarm buzz steps runs write sting click water bubble crash fanfare. Keep siren/crash under .5.
- `SH=X=>[…]`: shots `[[line,word,offset],{s:set,e:env,fn:(u,t,d)=>{…},cam:[…],sign:{…},fx:[…],fl:[x,y,z,color,power],flash:1,sh:.04,post:cop(.4),stage:1,nofount:1}]`. `u` = seconds into the shot, `t` = seconds into the video. Words count from 0.
- Sets: road yard plaza home bed class court shop office ward border bath sea jail. People stand near z 1-2 (road, yard, home), -3.4 (class, front), -5.8 with y 1.2 (plaza stage), -3.6 with y .7 (office), -1.6,-3.6 with y 1.45 (in bed). Envs: day sunset night dread in inN white. Dark rooms need `fl`.
- `place(name,[x,z,pose,face,{y,yaw,k,hx,hy,hz,af,bf,ao,bo,hair,nohat,suit}],u,t)`. Cast: kid maya leo mom dad dad2 gran grandpa teach bro mayor doc f0-f7. yaw PI = back to camera.
- Poses: stand idle walk run cheer panic talk point hold carry shrug sit lie dead back dance wave think cry proud hug kneel knock mic lift look float.
- Faces: neu happy joy laugh sad cry shock scared worry angry smug dead sleep proud up down side sideR star sly creep glow yell yawn wide teeth, or `brow|eyes|mouth` (neu ang wor up one | open half shut wide tear side star x glow happy down | flat smile frown grin o sly t1 t2 t3 teeth1-10). For a talking close-up flip `|t2` with a flat mouth at 9 Hz until `le(line)`.
- Props, ONE of each per shot: `put(name,x,y,z,{rx,ry,rz,k})`: ball cake splat sand toast mug book button pancakes heli truck car bike boat balloon note money bill trophy medal batt tooth sweater cup mic chair bench crib baby umb sub fire toilet pizza slice cop mon shade bush mailb grill broom case. `noteT(PR.note,'TEXT',bg,fg)`; `jbars(y,z)` = jail bars that miss the face; `pcat('dog|cat|sheep|pony|squir',[x,y,z],{yaw,t,k})`; `reach('armA',[from],[to])`; `orb(x,y,z,w,h,color)` glowing eyes; `X.pt(x,y,z,s,color,rot,sx,sy,sz)` flat box.
- Text: `big('TEXT',y,size,color,{k})` centred (y 290-340), `tag(who|[x,y,z],'TEXT',color,{pop,z})`, `gauge(who,percent)`.
- Cameras: `[cu|ms|fs|low|hi|ws, who|[x,y,z], {d,h,ly,a,push}]`. Distances that work: cu 4.9-5.4, ms 6.4-7.4, fs 7.6-10, ws 11.6-12.6.
- Added 30 Dec: `door(x,y,z,open,{c,v,t,k})` = a door in its own frame, `open` in radians, `v` the light behind it, `t` a number plate; `key(x,y,z,{c,e,t,k})`; `cell(x,y,z,'TEXT',bg,{fg,k})` = mobile phone; props `dial` (old phone, handset `.h`) and `banana`; sounds `ring lock breath`. Portrait frames are narrow: two people side by side need `fs` d 9 or more, and doors in `home` go at z .4 or more (the table is at -1.6). In `class`, stand people at z 4.7 to keep the desks out of the way. A phone at the ear: `af:2.05,ao:-.12`.
- Added 31 Dec, all in the cinema look (see `st/bus.js`, `quiet.js`, `snow.js`, `name.js`): sets `bus` (inside a school bus, front is +z; `bus({door,sink,on})`, `busOut(t)` = lights going by), `snowst` and `lane` (snowy streets; `lamps(us,others)`, `ourS(1)` = snow on Benny's house, `snowf(t,{gap})`, `print1` = one footprint), `sill` (looking in through a window); props `xbus pole rbtn fingr pipe tube boots soup lamp basket sneak`; `fogw('HELLO',letters)` = writing on a foggy window; `tall(x,z,size,{bend})` = the dark visitor; `one('TEXT')`, `nwall` = sticky notes. Bus driver = `grandpa` with `C.grandpa.cap.visible=true`.
- `mk.sh NAME` joins `parts2/NAME.L` (script) and `parts2/NAME.S` (shots), refreshes the meta and draws the sheet. Write all the scripts first and let `vo.py` run through them while you write shots. Put a `door` in front of a house in `yard` at z -6.55. Signs and notes: about 60% of the width at most, and above the caption.
- Added 1 Jan (see `st/mirr.js`, `step.js`, `elev.js`, `wrong.js`, `green.js`): **shots, `wt`, sounds and music accept a word instead of a number** (`[3,'hand']` = the first time "hand" is said in line 3; careful, it takes the FIRST match, so use the number for a repeated word). Sets `mirr` (look through a mirror into a reversed bathroom; `bulb(on)`), `stairs` (`stairs(n,bigDoor)` returns [height,z] of the landing, `stY(i)` = step i), `nurs`, `lift` (`lift(open,light,sign)`), `arch` (endless shelves, `arch(n)` = lamps on), `k66` (1966 kitchen, `k66t(0)` hides the table), `edge` (road out of town, `edgeFar(1)` = the other town); things `panel` `abox(x,y,z,{t,lid,glow})` `tlight(0 red|1 yellow|2 green|-1 off)` `sheet radio kettl bread cook drawr obean`; people `gg` (Grandma at nine), `pops` (Grandpa); `hat2(1)` = kid2 in a blue hat, `hat2(2)` = faded; sounds `kettle creak`.
- Labels and notes sit in the upper third: aim the camera BELOW the thing (`[0,-.1,0]` for a box on the floor) so the caption doesn't cover the word. Speech runs about 185 words a minute with pauses, so a 66-78 s story is 200-235 words, not 260.
- Added 2 Jan (see `st/twoset.js`, `moon.js`, `hers.js`, `fine.js`, `letter.js`): sets `wild` (snow and pines, no houses), `hilltop` (`hill({t,moon 1|.3|0,sun:height,sw,sw2,mx,my,buzz})`, stand people at `y:hY(x,z)`), `kroom` (a bedroom with a bed to hide under, `kroom({win:0..1,lit,nl})`); `yS(0|1)` = snow on the yellow house; things `env page pen mbag pbox pud achair lunch wrap bear`, `dish(y,z,[[x,z]..])`, `dog(x,z,{k,yaw,p})`, `bigm(x,z,{k,t,a,f,teeth,e,lx,ly})` = the kind monster; people `mboy myng mman mold` (the mailman at 10, 20, 40, 80), `ears earw`, `baker`, Leo's `lmom lgp leop`, `astro`, `girl gwom gson`, `kid7`, `momw`, `walker`; sounds `crunch roar hum`.
- Light: a cap with a brim throws the whole face into shadow unless the key is low (`key:[-.5,.15,...]`). Dark skin in cold light needs about `key` 1.7 and `amb` 2.6, or the face disappears. A white page or envelope burns out above `key` .6.
- A word in a shot time takes the FIRST match and ignores capitals: "He", "And", "The", "She" nearly always hit the wrong one. Use numbers for those, and check the sheet for a caption that comes out of order.
- `mk.sh` also builds from `parts2/NAME.M` (cover and music), `.V` (script), `.X` (sounds), `.S` (shots) and `.J` (who, narr, tones): `mkL2.py` joins them. Two renders at once share two processors: about 12 minutes for a 90 s story alone, 20 while sheets are being drawn.
- New props are welcome: add them to the end of `eng_cast.js` with `prop('name',g=>{…})`, sounds to `FX` in `audio.py`, then `bash build.sh`.

## 5. Make it
For each name: `python3 vo.py NAME` (check the words) -> `ST=NAME python3 render.py m .7 > m.log 2>&1; bash sheet.sh NAME 9 280x498` -> LOOK at NAME.jpg -> fix -> `python3 audio.py NAME` (voice 8 dB or more over backing) -> `echo "NAME NN_short_title" >> q.txt`, with `nohup bash queue.sh &` running. `done.log` says when each is finished. After changing only `meta` or `sfx`, run `python3 meta.py NAME` before audio.py. Each video takes about 7 minutes to render, so start the queue early and write the next story meanwhile. To redo only some shots of a finished one: `python3 patch.py NAME NN_short_title 3,7-9` (shot numbers from 0, after `render.py m`).

Look for: a prop or the caption (at 73% height) covering a face, signs cut off (use 5 letters or fewer in close shots), pitch-dark characters, one prop used twice, shots longer than 2.5 s.

**The narrator (30 Dec 2026: Ellis said some words sound weird).** `vo.py` now takes its sounds from the dictionary the voice was trained on (`say.py`), talks 8% slower than the `nar` speed in the story, and two recognisers listen to every line, clean and over noise, and take it again if words are misheard. It ends with `SOUNDS WRONG?`:
- `nothing`, or only homophones ("pros / prose", "OK / O K", numbers as digits): fine.
- Anything else: reword the line (another word, or not two unstressed words together, like "They're our"), or add the word to `FIX` in `say.py` with its sounds, then run `vo.py` again. Never queue a video with a real misheard word left in.
- One-word lines ("Click.") go wrong most. Prefer three words or more.
- Never go back to a faster pace: tested over noise, the faster takes were misheard clearly more often.
You can't hear it yourself, so never claim that it sounds good, only what the checks said.

## 6. Check the finished file (never skip)
`ffmpeg -v error -y -i out/F.mp4 -vf "fps=1.4,scale=200:-1,tile=9x6" -frames:v 1 c.jpg` and look; `ffprobe` must show h264 1080x1920 and aac, and **more than 61 seconds**. Drop a video that isn't good. Four good ones beat five with a bad one.

Files must stay under GitHub's 100 MB: `render.py` caps the bitrate now; `bash small.sh out/F.mp4` shrinks a big one.

## 7. Queue it
One caption and one file serve all three apps, so no TikTok-only words ("on my TikTok", "For You"). The `title` is the YouTube title: 90 characters or fewer, the hook in plain words, no clickbait that the story doesn't deliver. Every file must be under 100 MB and under 3 minutes (YouTube Shorts and Instagram both stop there).
**YouTube audience setting.** The videos are written to suit a 10-year-old, so they go up as "made for kids" (comments and personalised ads off). Ellis was asked on 31 Dec whether to aim at teens and up instead and has not chosen yet. Only he can change this, and it changes the writing as well as the setting. Never switch the setting alone.
Write `items.json`: `[{"path":"/home/claude/ten/out/F.mp4","title":"…","caption":"…"}]`, best one first, then `python3 maker/q.py add YYYY-MM-DD items.json`.
**Caption (the text under the video), 150-300 characters:**
0. Search already brings about 1 view in 6, and over half on two videos, so write the plain words a kid would type ("in this town roblox story", "scary roblox story", the thing the story is about), once each and never as a list.
1. First line = the hook in words people search: "In this town, …" with the rule, and "Roblox story" where it reads naturally.
2. One line that opens a gap without giving the ending away. Never spoil the twist.
3. ONE question a 10-year-old can answer in a few words from their own life or by picking a side: "Pay him or kick him out?", "What would you go to jail for?" Not "What do you think?".
4. The story's name in brackets: (The Lost and Found).
5. 5 tags: #inthistown #robloxstory #robloxanimation #storytime #scarystory. One emoji.
The best questions here are a hard choice with two sides: "Would you leave the hat there, or take it home?"
Never write: like / follow / share / tag a friend for something, "part 2 if…", "comment X to get Y", a fake claim, a prize, a promise, or somebody's name. TikTok keeps that kind of bait off the For You feed, and asking for likes lowers them.
Every fifth video, leave the question out (`"cap":"noq"` in log.json, otherwise `"cap":"q"`), so we can see what questions really do for us.

Top up the queue to 7 ready videos (5 for the day and 2 spare), never more than 5 new ones in one run. Put anything tied to a date first, and don't queue a themed video that would go out after its day.

## 8. Save what you learned
Add each video to `maker/log.json` ({date,name,title,premise,twist,type,len,cap}), copy new or changed engine and story files back into `maker/` (keep only the 12 newest stories), commit to the `maker` branch and push.

## 9. Keep researching
**Every night** (at most 5 web searches): what's rising or fading in this format, and anything big coming up in the next 3 days. If you learn something that would change what we make, put it in `maker/RESEARCH.md` with its source and date.

**On Sundays, go deeper** (at most 15 web calls in all):
1. Our own numbers: compare types and lengths as RESEARCH.md describes, and say plainly what is and isn't proven yet.
2. Which kinds of story broke out for SMALL accounts this week, and why.
3. Changes to TikTok's rules on AI, originality or posting.
4. Rewrite RESEARCH.md: correct what turned out wrong, delete what's stale, update the dates.
5. Add 10 fresh original ideas to `maker/ideas.json`, mostly of the types that are doing best, and remove weak ones.
6. If the evidence is clear, change "The day's five" in this guide to match. Change one thing at a time.

Learn from other people's videos by type, pace and structure only. Never save their scripts, lines or characters.
