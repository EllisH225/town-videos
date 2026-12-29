# How to make the daily "In this town…" shorts

Account: TikTok @shorts4468 (Windsor.ai connector `tiktok_organic`). Ellis asked for 5 new videos a day, fully automatic, AI label on.

## 1. Set up (about 5 minutes)
`bash maker/setup.sh` rebuilds everything in `/home/claude/ten` and downloads the voices. It must end with READY. Work in `/home/claude/ten` from then on.

## 2. Look before you write
1. Read `maker/log.json`: every idea already used. Never repeat a premise, a punchline or a twist.
2. Pull the account's numbers (Windsor `get_data`, `tiktok_organic`, `last_28dT`: video_create_datetime, video_caption, video_views_count, video_likes, video_shares, video_comments, video_average_time_watched, video_full_watched_rate, video_duration). Make more of what holds people longest; small numbers prove nothing, so don't swing on one video.
3. Up to 5 web searches: what "in this town" / Roblox-story videos and TikTok trends are up this week, and what day or season is coming in the next 3 days. Use trends as a THEME only.

## 3. Rules for the stories
- Original scripts, characters and jokes every time. Never copy someone's script, lyrics, sound or catchphrase.
- No real people, brands, real Roblox avatars or logos, known characters, politics, religion, news tragedies, sex, slurs, drugs, weapons or self-harm. Safe for a 10-year-old. Nothing dangerous kids could copy.
- 25-36 seconds, 85-110 words. Viewers leave early, so: the rule in the first sentence, a big word on screen in the first second, a cut every 1.2-1.9 s.
- Shape: rule -> three quick examples, the third the silliest (often the mayor) -> "me" (kid in the red hat) -> plan or problem -> twist -> a last line of 1-4 words that flips it. Best endings make people comment or watch again.
- Mix each day: about 3 funny, 1 creepy (never gory), 1 heartfelt. Different sets and hero problems across the five.
- Deadpan narrator, short sentences, plain words, American spelling (Mom).

## 4. Files for one video: `st/<name>.js` (copy the newest one as a pattern: `st/hide.js`, `st/dadj.js`, `st/rent.js`)
- `meta`: title, `who:{}`, `nar:[speed,pitch]` (1.10-1.16, 1.06-1.12), `hl` = CAPS words drawn big, `music:[[line,style,word?],…]` (comedy soft heart scary epic party none), `tail` .5-.8.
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
- New props are welcome: add them to the end of `eng_cast.js` with `prop('name',g=>{…})`, sounds to `FX` in `audio.py`, then `bash build.sh`.

## 5. Make it
For each name: `python3 vo.py NAME` (check the words) -> `ST=NAME python3 render.py m .7 > m.log 2>&1; bash sheet.sh NAME 9 280x498` -> LOOK at NAME.jpg -> fix -> `python3 audio.py NAME` (voice 8 dB or more over backing) -> `echo "NAME NN_short_title" >> q.txt`, with `nohup bash queue.sh &` running. About 5 minutes of rendering each; `done.log` says when. Changing `meta` or `sfx` after vo.py needs vo.py again.

Look for: a prop or the caption (at 73% height) covering a face, signs cut off (use 5 letters or fewer in close shots), pitch-dark characters, one prop used twice, shots longer than 2.5 s.

## 6. Check the finished file (never skip)
`ffmpeg -v error -y -i out/F.mp4 -vf "fps=1.4,scale=200:-1,tile=9x6" -frames:v 1 c.jpg` and look; `ffprobe` must show h264 1080x1920 and aac, 24-40 s. Drop a video that isn't good. Four good ones beat five with a bad one.

## 7. Queue it
Write `items.json`: `[{"path":"/home/claude/ten/out/F.mp4","title":"…","caption":"…"}]`, best one first, then `python3 maker/q.py add YYYY-MM-DD items.json`.
Caption: one short line that makes people comment (a question works), then 3-5 tags, always #inthistown and #roblox, plus #animation #storytime or what fits. No promises, no fake claims, no other people's names.

Top up the queue to 7 ready videos (5 for the day and 2 spare), never more than 5 new ones in one run. Put anything tied to a date first, and don't queue a themed video that would go out after its day.

## 8. Save what you learned
Add each video to `maker/log.json` ({date,name,title,premise,twist}), copy new or changed engine and story files back into `maker/` (keep only the 12 newest stories), commit to the `maker` branch and push.
