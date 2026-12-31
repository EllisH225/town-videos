# render one story: two workers, then join with sound
if [ -n "$3" ]; then cd /home/claude/ten; python3 patch.py "$1" "$2" "$3"; exit; fi
cd /home/claude/ten; export ST=$1; NF=$(python3 -c "import json;print(round(json.load(open('st/$1.tl.json'))['dur']*30))"); H=$((NF/2)); rm -f seg/$1_*.mp4 seg/tmp_$1_*
python3 render.py r 0 $H > seg/$1.a.log 2>&1 & python3 render.py r $H $NF > seg/$1.b.log 2>&1 & wait
ls seg/$1_*.mp4 | sed "s#^#file '/home/claude/ten/#;s#\$#'#" > seg/$1.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i seg/$1.txt -i st/$1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart out/$2.mp4 && bash small.sh out/$2.mp4 && echo "$1 done $(date +%H:%M)" >> done.log
