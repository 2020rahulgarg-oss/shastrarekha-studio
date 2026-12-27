#!/bin/bash
# Publish post/*.mp4 to the public `media` branch, keeping only files still in the queue (not posted more than 3 days ago).
# usage: tools/push_media.sh     (run from repo root, on main, after queue/queue.json is updated)
set -e
keep=$(python3 -c "
import json,datetime as d
q=json.load(open('queue/queue.json'));now=d.datetime.now(d.timezone.utc).replace(tzinfo=None)
print(' '.join((p.get('url') or p['id']+'.mp4').rsplit('/',1)[-1] for p in q['posts'] if p['status']!='posted' or (now-d.datetime.fromisoformat(p['posted_at'][:19])).days<3))")
ORIGIN=$(git remote get-url origin); tmp=$(mktemp -d); git fetch -q --depth 1 origin +media:refs/remotes/origin/media && git archive origin/media | tar -x -C $tmp || true
cp post/*.mp4 $tmp/ 2>/dev/null || true
cd $tmp && for f in *.mp4; do case " $keep " in *" $f "*) ;; *) rm -f "$f";; esac; done
git init -q && git checkout -q --orphan media && git add -A && git -c user.name="Shastra Rekha Studio" -c user.email="shastrarekha-bot@users.noreply.github.com" commit -qm "media $(date -u +%F)"
git push -q -f "$ORIGIN" media
echo "media branch now holds: $(ls *.mp4 | tr '\n' ' ')"
