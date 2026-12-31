# keep a finished video well under GitHub's 100 MB a file (film grain makes them huge)
for f in "$@"; do ffmpeg -y -loglevel error -i "$f" -map 0 -c:v libx264 -preset veryfast -crf 21 -maxrate 4200k -bufsize 8400k -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$f.tmp.mp4" && mv "$f.tmp.mp4" "$f"; done
