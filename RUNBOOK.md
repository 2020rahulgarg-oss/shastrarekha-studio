# Shastra Rekha Studio — runbook for the scheduled tasks

Each scheduled run starts in a fresh session and follows one section below. Work in the repo root.

## 0. Common start (every task)

1. Attach the repo with push access: call `add_repo` with owner `2020rahulgarg-oss`, repo `shastrarekha-studio`, access `push`. Then clone it as that tool says, to `/home/claude/shastrarekha-studio`.
2. `cd /home/claude/shastrarekha-studio`. Set the git identity: `git config user.name "Shastra Rekha Studio"; git config user.email "shastrarekha-bot@users.noreply.github.com"`.
3. Read `queue/strategy.json`. If `paused` is true, stop now and send a push notification: "Shastra Rekha is paused: <pause_reason>".
4. Fixed values:
   - Instagram account (Windsor.ai, connector `instagram`): `17841480384684844` (@shastrarekha).
   - Cartesia voice: Anuj `7e8cb11d-37af-476b-ab8f-25da99b18644`; language `hi`; model `sonic-latest`; output `{"container":"wav","encoding":"pcm_s16le","sample_rate":48000}`.
   - Public video URL: `https://raw.githubusercontent.com/2020rahulgarg-oss/shastrarekha-studio/media/<ID>.mp4`.
5. Before every commit: `git pull --rebase -q origin main`. Then commit and `git push -q origin main`.

**Channel rules (never break):**
- Never write "follow", "subscribe" or "like" as a request, in captions, replies or on screen. The share line ("इसे उस दोस्त को भेजो…") does that job.
- Every reel is posted with `is_ai_generated: true`.
- Never publish more than 3 reels in 24 hours.
- Never reply to or send DMs; the owner handles DMs.
- Every factual claim names its source text. Folk versions are called that. Nothing is presented as proven science.

## Story format (from 29 Dec 2026): use this for every new reel

Why: the first reels spent 7 s on effects before any story and nobody shared them.
- **Second 0:** characters and conflict already on screen, voice speaking within 0.2 s, big Hindi title for the first 2.5 s. No countdown, static, confetti, "LET'S GO", or WOW/OMG stickers.
- **One story, one question, one answer.** Character stories first; number and list topics later.
- **Hindi captions burned in**, phrase by phrase, timed to the voice. Key phrases in yellow.
- **Length 52–60 s** (check.py allows 30–62). After the last word the closing scene holds 1 s, then the end card fades in for about 2.6 s: story number, next story, source.
- **End warm (owner, 2 Jan 2027).** The last line is a calm closing line taken from the source: the resolution, a blessing or the lesson in the text's own words. Never end on a question, a cliffhanger or a shock. Voice it slowly and softly, and draw a warm, bright closing scene (dawn, soft light, characters at peace). prep.py brings the music home by itself: the drum stops at the last line, the flute settles on the root over a warm chord with bells, and everything fades out over about 2 s. Never put `booms` on the last line.
- **Cover:** the opening frame (`thumb_offset` 300). Keep the title below y = 290, because the profile grid crops the top and bottom 240 px.
- Captions stay between y = 1300 and 1500, clear of Instagram's buttons.
- Files: `story/stories/<ID>.json` (lines split into spoken phrases), `story/stories/<ID>.js` (scenes), `story/cast.js` (shared characters). Setup: `cd story && npm install`. Put voice clips in `story/vo/<ID>/0.wav`…, then `python3 prep.py <ID>`, `python3 render.py <ID>`.
- Fully automatic (owner, 29 Dec 2026): a reel that passes every check in section 1 becomes `ready`. If anything is doubtful, mark it `review` and tell the owner. `hold` and `review` posts are never published.

## 1. Studio (daily 02:17 IST)

Goal: at least 3 posts with `status: "ready"`. Build at most 2 reels per run; if 3 or more are ready, stop.

1. Run `tools/story_setup.sh`.
2. **Topic:** read `lessons` in `story/topics.json` if present, then take the first entry of `story/topics.json` `topics`. The previous reel's end card already promised it, so don't reorder. ID = `Kahani_<next_num>`. If fewer than 5 topics are left, add 5 new character stories, each with an exact source.
3. **Check the story first.** Read the source passage with WebSearch/WebFetch (a translation of the named text), and write down the facts used. Say only what the source says. Never invent dialogue that changes the meaning. Leave out caste judgements, present-day politics and comparisons with other faiths. If the source can't be confirmed, skip to the next topic, and fix the previous reel's end card if it isn't posted yet.
4. **Script: write it the way a storyteller speaks it** (owner, 2 Jan 2027). 8–11 lines, 100–125 Hindi words, 52–60 s.
   - Line 1 is the most shocking moment of the story, in at most 14 words. Then go back and tell it in order. One question, one answer, and the answer comes near the end, followed by the warm closing line (see Story format).
   - Talk to the viewer the way a dadi or kathavachak would: a short question that pulls them in ("हुआ क्या था?", "पता है फिर क्या हुआ?"), reactions ("अरे…", "बस!"), and the question the viewer is already thinking ("भीम नहीं? अर्जुन नहीं?").
   - Mix short punchy beats with longer flowing sentences. Build rhythm by repeating ("फिर सहदेव… फिर अर्जुन… फिर भीम।"; "बीच से? नमकीन! और तल से? नमकीन!").
   - Put dialogue in the character's own words and mood: a command ("रुको! पहले मेरे सवालों का जवाब दो।"), a boast ("मैं अग्नि! सब कुछ जला सकता हूँ।"), calm wisdom.
   - Write the breaks in. Put "…" where the narrator holds before a reveal ("तभी… एक आवाज़ गूँजी…", "नमक… ग़ायब!"). Use "!" for surprise and "?" for real questions. Every phrase, which is also one caption, is one breath of the narrator.
   - Plain spoken Hindi with no filler. Keep the facts to what the source says; a reaction word or a question to the viewer is delivery, not new fact.
   - Write `story/stories/<ID>.json` in the format of `Kahani_7.json`: `lines` = lists of phrases; new `seed`; change `root` (130–175) and `scale` from the last reel; `booms` = [line, phrase] of 3–5 big moments (none in the last line); `end` 2.4; `pace` 1.15; `pausek` 0.75–0.85; `tone` = for each line, one `[speed, volume, pause_after_seconds]` per phrase.
   - Plan `tone` like a performance. Hook and reveals: volume 1.15–1.3, speed 0.95–1.05. Suspense and "…" build-ups: speed 0.85–0.92, volume 0.85–0.95. Dialogue: lively, 1.0–1.05. Last two lines: slow and gentle (speed about 0.95; `pace` does not apply to them), volume 0.9–1.0. Pauses: 0.25–0.35 s inside a flow, 0.45–0.6 s before a reveal or at the end of a line.
5. **Voice: one natural take per line, with written breaks.** Cartesia's `emotion` has no effect in Hindi, and its mid-sentence `<speed>` tags are mostly ignored, so a whole sentence is voiced at once for natural flow and prep.py applies each phrase's speed, volume and pause from `tone`.
   - For each line, join its phrases with ` <break time="1100ms"/> ` and call `text_to_speech` (section 0 voice, `language` hi, no `emotion`, no `speed`). Download at once to `story/vo/<ID>/<line from 0>.wav`. The 1.1 s breaks are how prep.py finds phrase boundaries, since "…" inside a phrase makes pauses of up to 0.9 s; prep.py then replaces each break with the pause from `tone`.
   - Check each take with Cartesia `speech_to_text` (`file_id`, language hi): the words must match the script, with nothing added or dropped. Redo a take that doesn't match.
   - If no `download_url` comes back, retry once, then stop and tell the owner.
6. `cd story && python3 prep.py <ID>`. If it prints a NOTE, a break wasn't found: check the take. If the total is over 61 s, shorten the script or lower `pausek`.
7. **Scenes:** write `story/stories/<ID>.js` in the format of `Kahani_2.js` (read it, `Kahani_1.js`, `cast.js` and `cast2.js` first). One scene function per line.
   - Characters: `person({...})` for any adult (woman, crown, beard, sit, colours, arms, expression), `boyStand`, `boySit`, `father`, `yama`. Props and places: `hall`, `gate`, `cow`, `elephant`, `gold`, `palace`, `fire`, `earth`, `wave`, `arrow`, `stars`, `glow`, `motes`, `ground`, `sky`. Draw anything missing as a new function in `cast2.js`, in the same flat style with dark outlines.
   - Use `PH(line, phrase)` so pictures change exactly on the spoken words. Something new must happen in every phrase. Alternate wide shots and close-ups; vary the place and colours.
   - `title`: 2 short lines, at most about 14 characters each. `hot`: the key phrases, shown in yellow. `next`: the title of the next topic. `num`, `src`.
   - Gods are shown with respect: calm, dignified, never comic or in a humiliating pose. No blood or gore.
8. Preview: `python3 render.py <ID> <times>` at the middle of each phrase, and look at the pictures. Fix faces covered by text, cut-off bodies, overlapping characters, empty frames. Then `python3 render.py <ID>`.
9. **Final check:** `python3 check.py <ID>` must print `"ok": true`, and you must look at `build/<ID>_sheet.jpg`. Every line must be readable, every face clear, every spelling right. If it still fails after 2 fixes, set `status: "review"`.
10. Write the caption (rules below, plus one question to the viewer) and add to `queue/queue.json`: `{"id","series":"kahani","style":"story","title","status":"ready","url","caption","thumb_offset":300}`.
11. In `story/topics.json`, move the topic to `used` and raise `next_num`.
12. `tools/push_media.sh`; check that the URL returns 200. Commit `queue/`, `story/` and push.
13. Send the owner each new reel's video with SendUserFile, with its title and planned posting date.

**Caption rules** (at most about 150 words, Hinglish):
1. A hook line with one emoji.
2. A blank line, then 2–3 lines of context with the key number.
3. `📜 Source: <text and chapter>`.
4. A share line: "इसे उस दोस्त को भेजो जो …" (fit it to the topic) and 📩.
5. `कहानी <n> · अगली कहानी: <next title>`.
6. 5 hashtags: `#shastrarekha` and `#sanatandharma`, plus 3 topic tags (for example `#bhagavadgita #mahabharat #shiv`). No other links or @mentions.

## 2. Post (once a day, 19:13 IST; the morning post is off from 29 Dec 2026)

1. Take the first post with `status: "ready"` in queue order.
   - If none exists, post nothing. Send a push notification: "No reel ready for the <slot> slot", and stop.
2. Check that `curl -sI <url>` returns 200. If it doesn't, run `tools/push_media.sh` only if `post/<ID>.mp4` exists. Otherwise mark the post `failed` and try the next ready one.
3. Call Windsor `instagram_create_video_post` with:
   - `account` `17841480384684844`, `video_url` = the post's `url`, `caption`
   - `is_ai_generated` true, `share_to_feed` true, `thumb_offset` = the post's own `thumb_offset` (use 9000 only if the post has none)
4. On success: set `status: "posted"`, `posted_at` (UTC ISO), `media_id`. Read `media_permalink` with Windsor `get_data` (fields `media_id`, `media_permalink`, `date_preset` `last_1dT`) and store it. Commit and push.
5. If the error mentions an action block, spam, a policy problem or a restriction: set `strategy.paused = true` with `pause_reason`, commit and push. Send a push notification with the error. Do not retry.
6. Trial Reels: on the evening run only, when `strategy.trial_enabled` is true, take the next ready post whose `trial` is true, if any. Post it the same way with `trial_params: {"graduation_strategy": "SS_PERFORMANCE"}`.

## 3. Comments (10:00, 13:00, 16:00, 22:00 IST)

1. Read comments with Windsor `get_data`: connector `instagram`, fields `media_id`, `comment_id`, `comment_text`, `comment_username`, `comment_timestamp` and `comment_parent_id`, with `date_preset` `last_3dT`.
2. Candidates: top-level comments (no `comment_parent_id`) not written by `shastrarekha`, whose `comment_id` is not in `log/replies.json`. Newest posts first.
3. Limits: at most 10 replies this run, and at most 40 a day (count today's IST entries in the log). Wait at least 180 seconds between replies (`sleep 180` in bash).
4. For each candidate, decide:
   - **Skip** and log a reason, without replying: abuse or insults, caste or communal fights, politics, attacks on any faith, medical, legal or financial questions, spam, links, money, self-promotion, and anything you are unsure is safe.
   - **Reply** (Windsor `instagram_reply_to_comment`):
     - Write in the commenter's language (Hindi, Hinglish or English), 1–2 short lines, warm and natural, at most one emoji.
     - Answer real questions from the texts and name the source. If the texts differ, say so. If a future part covers it, say "इस पर पूरा भाग आ रहा है".
     - Thank praise in varied words, never the same reply twice.
     - Never ask anyone to follow, like or subscribe. Never promise dates you don't know.
5. Append every decision to `log/replies.json` as `{comment_id, media_id, at, action: "replied"|"skipped", reason?, text?}`. Commit and push.
6. If a reply call fails with a block or spam error: set paused (as in Post step 5) and stop.

## 4. Weekly review (Sunday 21:00 IST)

1. Use Windsor `get_data` for the last 7 days:
   - Per media: `media_id`, `media_permalink`, `timestamp`, `media_views`, `media_reach`, `media_shares`, `media_saved`, `media_reel_avg_watch_time`, `media_follows`, `media_comments_count`.
   - Account: `followers_count`.
   - Map media to queue posts by `media_id`.
2. Per reel: shares per 1,000 views, follows per 1,000 views, and average watch time as a share of its length (story reels: 30–48 s), and skip rate (`media_reel_skip_rate`).
3. Milestone line, end of month: 31 Jan 10K · 28 Feb 50K · 31 Mar 150K · 30 Apr 350K · 31 May 650K · 30 Jun 1M. State whether the account is ahead of or behind this line.
4. Change next week's plan by editing `story/topics.json` (story reels) and `queue/strategy.json`:
   - Leave the first topic where it is; the last end card already promised it.
   - Move topics most like the best reel (same kind of character, source or question) nearer the front. For any reel above 3× the median views, add 2 similar stories with exact sources.
   - Write one line in `story/topics.json` `lessons` on what the best and worst openings had in common. The Studio reads it before scripting.
   - Set `trial_enabled` true only when it is 31 Jan 2027 or later AND followers are at least 200 (Instagram's minimum for a professional account).
   - Keep 10 or more unused topics.
5. Append a summary to `log/reviews.json`: date, followers, top 3 reels, KPIs, and what changed. Commit and push.
6. Send a push notification of 3 lines: followers versus the milestone, the best reel and why, and what changes next week.
