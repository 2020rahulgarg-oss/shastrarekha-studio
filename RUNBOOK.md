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
- **Length 30–45 s.** End card at most 2 s: story number, next story, source.
- **Cover:** the opening frame (`thumb_offset` 300). Keep the title below y = 290, because the profile grid crops the top and bottom 240 px.
- Captions stay between y = 1300 and 1500, clear of Instagram's buttons.
- Files: `story/stories/<ID>.json` (lines split into spoken phrases), `story/stories/<ID>.js` (scenes), `story/cast.js` (shared characters). Setup: `cd story && npm install`. Put voice clips in `story/vo/<ID>/0.wav`…, then `python3 prep.py <ID>`, `python3 render.py <ID>`.
- New reels start as `status: "review"`. Only the owner's approval turns them into `ready`. `hold` and `review` posts are never published.

## 1. Studio (daily 02:30 IST)

Goal: at least 8 posts with `status: "ready"` in `queue/queue.json` (4 days of buffer). Build at most 3 reels per run.

1. Run `tools/setup.sh`.
2. Pick what to build: the first posts with `status: "planned"`, in queue order.
   - If fewer than 4 posts are planned, plan new ones first (step 3).
3. **Planning new reels** (only when the library runs low). Append posts in pairs, morning then evening:
   - **Morning (core):** next `PART <core_next_part>` from `topics.core`; then increment `core_next_part`.
   - **Evening (rotation):** series `rotation[rotation_index % len]`, then increment `rotation_index`. Take the next unused topic from `topics.<series>`. Pill labels: `RAHASYA #n`, `KAHANI 60 #n`, `SHLOK DECODE #n`, `SHASTRA × SCIENCE #n` (n = `series_count.<series>` + 1, then increment it).
   - Write `specs/<ID>.json` (IDs: `Core_37`, `Rahasya_1`, `Kahani_1`, `Shlok_1`, `Science_1`, and so on) in the same schema as `specs/Reel_1.1.json`:
     - `title`: Hindi, at most 22 characters.
     - `ep`: palette 1–6. Rotate it so neighbouring reels differ.
     - `hook`: `big` at most 10 characters (a number or a 1–2 word shock); `q` is a Hindi question; `flash` is 3 short words.
     - `hookvo`: `[direction, line]`, at most 14 words.
     - Exactly 9 `scenes` of `[icon, word, [direction, line], opts]`. `word` is at most 18 characters. Each `line` is at most 9 Hindi words, or 14 words in a scene with `{"big":1}`. Use exactly 2 `big` scenes (a mid reveal and the final one). `{"count": N}` animates a number.
     - `icon` and `icon2` must be names from `engine/icons.js`: atom bird boat book bow bull chariot circ coins conch crown door drop elephant eye falcon fish flame flute foot gem geometry globe grid group heart herb horse hourglass kalash ladder lotus merge mic moon mountain note om pen pillars question rope rr sage scales scroll seed stack star stars7 sun sunmoon temple tree trishul veena wave wheel.
     - Directions use these words so the engine finds the calm scene: Curious, Bright, Warm, Storytelling, Grand, Wonder, Hushed, Tender, Calm, Reverent, Emotional, Playful, Suspenseful, Amazed.
     - `next`: `{icon, pill, title}` of the next reel in the same series. Pick the next topic now and keep it in `strategy.used` so it is made next.
     - Build the story as a thriller: a shock in the hook, a reveal every 1–2 scenes, and a satisfying final reveal.
     - Add each new post to the queue as `{"id","series","title","spec","status":"planned"}`. Mark the topic as used.
4. **Build each reel** (about 6 minutes each):
   1. `tools/make_reel.sh specs/<ID>.json`.
   2. Look at `build/<ID>_s3.jpg`, `_s25.jpg` and `_s50.jpg` with the Read tool. If text overlaps or runs off screen, shorten the words in the spec and render again (once).
   3. Voice: for each line in `build/<ID>.vo.json`, call Cartesia `text_to_speech` with the line's `text`, voice and format above, and an `emotion` from its direction. Map directions to emotions: Curious → curious; Bright, Playful or Warm → happy; Grand or Heroic → proud; Wonder, Amazed or Awe → amazed; Hushed or Calm → calm; Tender, Wistful or Emotional → sad; Suspenseful or Mystical → mysterious; Excited → excited; otherwise content. Write each returned `download_url` into that line as `"url"`. Save the file.
   4. `python3 tools/finish_reel.py <ID>`. It prints a line for any line sped up to fit. If a line was sped up by 1.18×, it was too long: shorten it, voice it again, and run finish again.
   5. Write the caption (rules below). Set `status: "ready"`, `url` = public URL, `caption`.
5. `tools/push_media.sh`. Then check `curl -sI <url>` returns 200 for each new reel.
6. Commit `queue/`, `specs/` and `log/`, and push.
7. If something failed twice, mark that post `status: "failed"` with a `note`, and move on to the next post.

**Caption rules** (at most about 150 words, Hinglish):
1. A hook line with one emoji.
2. A blank line, then 2–3 lines of context with the key number.
3. `📜 Source: <text and chapter>`.
4. A share line: "इसे उस दोस्त को भेजो जो …" (fit it to the topic) and 📩.
5. `PART <x> · अगला भाग: <next title>`. Side series use `<SERIES> #n · अगला: <next title>`.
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
2. Per reel: shares per 1,000 views, follows per 1,000 views, and average watch time as a share of its length (from `build_one` totals: about 67–75 s).
3. Milestone line, end of month: 31 Jan 10K · 28 Feb 50K · 31 Mar 150K · 30 Apr 350K · 31 May 650K · 30 Jun 1M. State whether the account is ahead of or behind this line.
4. Change next week's plan by editing `queue/strategy.json`:
   - Reorder `rotation` so the best series by shares per 1,000 views appears twice.
   - Drop a series that was last for 2 weeks running.
   - For any reel above 3× the median views: add 2 new `topics` in the same format to its series, near the front.
   - Set `trial_enabled` true only when it is 31 Jan 2027 or later AND followers are at least 200 (Instagram's minimum for a professional account). The Studio then marks one evening reel a day as `trial: true`.
   - Keep each topic list at 15 or more unused topics, and add new ones from the scriptures.
5. Append a summary to `log/reviews.json`: date, followers, top 3 reels, KPIs, and what changed. Commit and push.
6. Send a push notification of 3 lines: followers versus the milestone, the best reel and why, and what changes next week.
