cd /home/claude/ten
while true; do
  L=$(head -1 q.txt 2>/dev/null)
  if [ -n "$L" ]; then sed -i 1d q.txt; echo "$L start $(date +%H:%M)" >> done.log; bash go.sh $L >> go.log 2>&1; else sleep 3; fi
  [ -f stopq ] && break
done
