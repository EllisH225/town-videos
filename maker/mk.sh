# rebuild one story from parts and draw its sheet
n=$1; [ -f parts2/$n.M ] && python3 mkL2.py $n; [ -f parts2/$n.S ] && cat parts2/$n.L parts2/$n.S > st/$n.js; python3 meta.py $n; ST=$n python3 render.py m ${2:-.7} > m_$n.log 2>&1; grep -v '^\[' m_$n.log | sort | uniq -c | head -20; bash sheet.sh $n 10 210x373
