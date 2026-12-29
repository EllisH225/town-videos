montage $(ls sh_$1/*.jpg) -tile ${2:-12}x -geometry ${3:-210x373}+2+2 $1.jpg; identify $1.jpg | cut -d' ' -f3
