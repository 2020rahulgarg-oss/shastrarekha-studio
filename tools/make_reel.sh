#!/bin/bash
# Render a reel (video + music) from its spec. Run from repo root.
# usage: tools/make_reel.sh specs/ID.json   ->  build/ID.music.mp4, build/ID.vo.json, build/ID_s*.jpg (QA stills)
set -e
spec=$1; id=$(basename $spec .json); mkdir -p build
python3 engine/build_one.py $spec build/$id
cd engine
python3 render.py v7.html ../build/$id.cfg.json ../build/$id.video.mp4
python3 audio7.py ../build/$id.video_plan.json ../build/$id.music.wav >/dev/null
cd ..
ffmpeg -loglevel error -y -i build/$id.video.mp4 -i build/$id.music.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart build/$id.music.mp4
for t in 3 25 50; do ffmpeg -loglevel error -y -ss $t -i build/$id.video.mp4 -frames:v 1 -vf scale=360:-1 build/${id}_s$t.jpg; done
echo "rendered $id ($(ffprobe -v error -show_entries format=duration -of csv=p=0 build/$id.music.mp4)s)"
