---
name: write-blog-thread-vietnamese
description: >-
  Writes Vietnamese blog posts for Tui đi đâu in the candid, scannable
  Vietnamese Threads tone, backed by live official web research, for
  `src/content/blog/vi/` only (do not mirror Vietnamese posts into `en/`).
  Use when asked to write, draft, or rewrite a blog post in Vietnamese Threads
  style or using write-blog-thread-vietnamese.
---

# Write Blog (Threads Việt Nam Style)

Creates honest, practical relocation blog posts in the conversational voice of
Vietnamese Threads, grounded in fresh official sources, for
`src/content/blog/vi/`. Country-specific visa guides (`*-visas-for-young-people.md`)
live **only** in `src/content/blog/vi/` — never mirror verbatim Vietnamese files
into `src/content/blog/en/`. Only universal concept/glossary explainers should
have an adapted English version in `src/content/blog/en/`.

## Workflow

1. **Research online first.** Always verify volatile facts (visa routes,
   salary/income floors, tuition, fees, discontinued schemes, effective dates,
   language rules) via web search against official sources (immigration
   agencies, ministries, universities) rather than relying solely on existing
   repo data.
2. **Draft in Vietnamese only** using the Threads Việt Nam voice rules below.
   If the user asks to preview the tone, share a draft in chat before writing
   files.
3. **Save the Vietnamese post** to `src/content/blog/vi/<slug>.md` with a full
   ISO 8601 `pubDate` timestamp including local time and offset
   (`YYYY-MM-DDTHH:MM:SS+07:00`, e.g., `date "+%Y-%m-%dT%H:%M:%S+07:00"`) so
   multiple posts published on the same day sort newest-first by creation time
   instead of falling back to alphabetical slug order.
4. **Do NOT mirror to `en/`:** leave Vietnamese-only posts (including all
   `*-visas-for-young-people.md` country visa guides) solely in
   `src/content/blog/vi/`. `vercel.json` 301-redirects `/en/blog/*-visas-for-young-people/`
   to `/vi/blog/`, and `scripts/qc-visa-profiles.mjs` validates `vi/` only.
   If the post is a universal concept explainer that also belongs in English,
   write a separate native English adaptation in `src/content/blog/en/` instead
   of copying the Vietnamese file.
5. **Verify the build:** run `npm run build` so Astro validates the content
   collection schema (`src/content.config.ts`), especially `description` ≤ 160
   characters, and confirms `/vi/blog/<slug>/` (plus its `.md` mirror)
   prerenders cleanly.

## Voice & Style Rules

### Vietnamese (`vi`)
- **Rhythm:** Short paragraphs, frequent line breaks, easy to skim on mobile.
- **Tone:** Friendly, candid, practical, slightly wry when pointing out myths
  (*reality check*)—like a well-informed friend talking straight, never preachy
  or overly literary.
- **Address:** Natural *mình – bạn* or *mọi người*.
- **Headings & wording:** Use plain, clean, natural Vietnamese that anyone
  would actually say or use as a section title (e.g., `Hiểu nhầm phổ biến`
  instead of stiff phrasing like `Mấy đường đừng kỳ vọng nhầm`).
- **Spoken texture (light touch):** Natural phrases like *Nói chứ*, *thiệt lòng
  mà nói*, *chốt lại*, *hơi khoai*, *gạch ngay*, *lưu ý đau ví* are fine in the
  body, without forcing slang or spamming emojis/hashtags. **Hạn chế/tránh dùng
  *"ê"*** vì nghe quá văn nói.
- **Title rule:** Keep titles plain, short, and clean (e.g., `Visa Mỹ cho người trẻ muốn định cư` or `Au Pair là gì và có nên đi theo diện này không`). **Do not** add trailing particles like *"nha"*, *"nhé"*, *"nè"*, and **do not** force formulaic `Title: catchy subtitle` colon taglines (like `Visa Mỹ cho người trẻ: khó hơn ở bước bốc thăm...`).
- **Currency conversion (`vi`):** Always look up the current exchange rate
  online and add approximate VND conversions in parentheses next to foreign
  amounts (e.g., `545.400 NOK/năm (~1,43 tỷ đồng)`, `6.300 NOK (~16,5 triệu đồng)`).
  State the reference exchange rate once near the top.
- **Opening:** Hook with the common daydream, then pivot immediately to the
  honest reality.
- **Closing:** Add a tight TL;DR (*Tóm gọn cho ai lười đọc*), remind readers to
  verify current rules on the official site, and close naturally (an open
  question only if it actually fits the piece).

### Anti-AI Rules
- **No em dashes (`—`).** Replace with commas, periods, colons, or parentheses.
- **No dramatic ellipses (`…`).** Avoid fake-pause phrasing like *"cái khó nhất
  chỉ là… đoạn được tuyển thôi"*. Write the sentence straight.
- **No English-calque / stiff translationese:** read every Vietnamese sentence
  aloud to make sure it sounds like something a Vietnamese person actually
  writes (e.g., avoid awkward phrases like *"tính tiền tỉnh táo và kiểm tra
  mọi điều kiện mới nhất trực tiếp"*, *"qua bài thi"* instead of *"thi đỗ bài
  thi"*, *"chuyện đó có thật"*, *"một cái bẫy rất gắt"*, or overusing *"cửa"*
  like *"cửa thực tế nhất"*, *"cửa mở"* to translate *"route/pathway/door"* —
  use plain words like *cách*, *hướng*, *diện*, *đường*).
- **No AI cliché contrasts:** avoid *"không chỉ X, mà còn Y"* or excessive
  *"X không phải là Y, mà là Z"* framing.
- **No stock AI filler / buzzwords:** avoid *hành trình*, *bức tranh toàn cảnh*,
  *chìa khóa*, *đáng chú ý là*, *tuy nhiên điều quan trọng là*, *một cách bền
  vững*, *khám phá*.
- **No forced rhythm:** avoid stacking bold phrases in every sentence, overly
  neat parallel slogans, or artificially grouping everything into exactly three
  matching items.
- **No formulaic openers:** skip *"Trong thời đại..."*, *"Nhiều người trong
  chúng ta..."*, or *"Tưởng tượng xem..."*.

## Structure Template

```markdown
---
title: "<Clean, punchy title, no 'nha'/'nhé'/'nè' and no em dash>"
description: "<Concise summary, strictly <= 160 characters>"
pubDate: YYYY-MM-DDTHH:MM:SS+07:00
---

<1–2 short hook lines: daydream vs. reality check + source disclaimer>

## 1. Hiểu nhầm phổ biến
## 2. <Strongest / most direct route with exact numbers & PR impact>
## 3. <Alternative / indirect route (e.g., study, fees, work rights, caveats)>
## 4. <Other viable routes if relevant>
## 5. <Long-term finish line: PR & citizenship requirements>

## Tóm gọn cho ai lười đọc
<One bold takeaway line + 3 practical steps + official link + open question>
```

## Mandatory 6-Block Checklist (for `*-visas-for-young-people.md`)

Every country visa blog post for young professionals & long-term settlement feeds the site's structured `visaProfiles.ts` dataset and quiz scoring. Every new or updated country post **must** cover all 6 blocks (state closed/absent routes explicitly rather than omitting them):

1. **Myths & Closed Doors (`Hiểu nhầm phổ biến`):**
   - **Working Holiday** availability for Vietnamese passports (explicitly state if closed).
   - **Digital Nomad / Remote visa** status (explicitly state if no DNV exists, or if DNV does **not** count toward PR).
   - **Apostille** status for Vietnamese documents (accepted vs. objected DE/AT/CZ vs. non-member TH/MY).
   - Major 2025–2027 law changes / discontinued schemes.
2. **Direct & Unsponsored Work Routes:**
   - **Employer-sponsored skilled work** (EU Blue Card, Skilled Worker, EP, H-1B, Gijinkoku, RWR, Non-B, etc.) with gross salary floor + VND conversion.
   - **Unsponsored talent / job-seeker / points / startup** (*Chancenkarte*, *Zoekjaar*, J-Find, HPI, Gold Card, K-visa, Express Entry / 189, Startup Visa) when available.
   - **Vocational / skilled trade** (*Ausbildung*, *Ikusei Shuro* / SSW, EPS → E-7-4, Positive List trades) when relevant.
3. **Remote / Digital Nomad / Freelance:**
   - Official remote/nomad/freelance permit (if any), exact monthly/annual income or savings floor + VND conversion, max duration, and whether time counts toward PR.
4. **Postgrad Study → Work Bridge:**
   - Brief professional-bridge summary (do **not** turn the post into a high-school undergrad admissions guide — that track is parked separately in `docs/plan-study-abroad-high-school.md`). Include post-study open work permit length and whether study years count toward PR (`0%`, `50%`, `100%`, or year-deduction).
5. **Spouse / Partner Work Rights:**
   - 1–2 concise sentences on whether the main skilled-work / Blue Card / DNV holder can bring a spouse/partner and whether the partner gets **open work rights**, **conditional/separate work permit**, or **no dependent/work rights**.
6. **PR vs. Citizenship & Dual Nationality:**
   - **Permanent Residence (PR)** separated from Citizenship: standard years (+ major fast-tracks), PR predictability (rule-based vs. quota/opaque), and approximate **CEFR level** (`A2`/`B1`/`B2`) if a language test is required.
   - **Citizenship:** years required, approximate **CEFR level** (`A2`/`B1`/`B2`), and explicit **dual citizenship (`song tịch`)** policy (*allowed*, *restricted*, or *not allowed*).

## Mandatory 8-Block Checklist (for `*-study-abroad-guide.md`)

Each country needs only **2 hub guides total**: `*-study-abroad-guide.md` (study) and `*-visas-for-young-people.md` (work & settlement). Do **not** split undergrad, postgrad, and a hollow middle hub into 3–4 separate posts.

**Structure rule (no duplicate summary boxes):**
- Right after the intro hook, add **one short teaser sentence** (e.g., *"Nói nhanh để bạn đỡ sốt ruột: ..."*) hinting at the 3 top parent/student questions (**annual cost**, **scholarship reality**, **post-study work stay**).
- Put the **single structured 3-bullet breakdown** in `## Tóm gọn cho ai lười đọc` at the bottom (same 3 priorities: chi phí 1 năm, học bổng theo bậc, ở lại làm sau tốt nghiệp) + official verification links.

**Required 8 blocks (covering both Cử nhân from THPT and Thạc sĩ/Tiến sĩ where they differ):**

1. **Entry Eligibility (THPT vs. Đại học):** state whether a Vietnamese THPT diploma enters Bachelor's Year 1 directly or needs a prep year (*Studienkolleg* / Foundation), 1–2 years of Vietnamese university, or a language school bridge; state credential verification steps (e.g., APS, *anabin*). Separately note direct Master's/PhD entry (no prep year needed).
2. **Annual Tuition Bands:** separate local-language vs. English-taught public tuition, note state/university exceptions and announced future increases, and cover Master's fee differences when applicable.
3. **Year-1 Proof of Funds & Living Cost:** official amount + VND conversion, acceptable format (blocked account / GIC / bank book / sponsorship), and practical buffer/city-cost caveats.
4. **Scholarships & Bonded Grants:** split honestly between **Bachelor's** (rare vs. open) and **Master's / PhD** (flagship government schemes like DAAD/MEXT/GKS/CSC, stipends, paid PhD positions, or bonded tuition grants like Singapore MOE).
5. **Language of Instruction:** contrast Bachelor's vs. Master's/PhD English-taught availability plus required language certificates (IELTS/TOEFL vs. CEFR local language).
6. **Student Part-Time Work Rules & Traps:** legal hours/days per term vs. holidays, exemptions (e.g., on-campus *HiWi*, mandatory internships), hard traps (on-campus Year-1 only, bans, automated caps), and realistic cost-offset warning.
7. **Non-University / Vocational Pathways:** paid dual training or practical colleges where relevant (e.g., *Ausbildung*, *senmon gakko*, Polytechnics, TAFE, Canada Colleges + PGWP caveats) with stipend/language requirements.
8. **Post-Graduation Stay & Settlement Handoff:** post-study open work permit duration and direct internal link to `/vi/blog/<country>-visas-for-young-people/`.

## Quality Checklist

- [ ] Numbers, dates, and discontinued programs verified online from official
      sources
- [ ] All 6 mandatory blocks covered for `*-visas-for-young-people.md` posts
      (closed routes stated explicitly, dual citizenship stated, CEFR levels
      named, spouse work rights noted)
- [ ] All 8 mandatory blocks covered for `*-study-abroad-guide.md` posts
      (both Cử nhân and Thạc sĩ/Tiến sĩ addressed, 1-line top teaser, 3-bullet
      bottom TL;DR covering cost / scholarship / post-study stay, link to
      `*-visas-for-young-people`)
- [ ] Title has no *"nha"*, *"nhé"*, *"nè"*
- [ ] Zero em dashes (`—`), zero dramatic ellipses (`…`), and no *"ê"*
- [ ] Scanned for AI tells (cliché contrasts, filler buzzwords, over-bolding,
      forced slogan cadence)
- [ ] Foreign amounts in the Vietnamese post include approximate VND in
      parentheses using a live exchange rate stated once near the top
- [ ] Read aloud in Vietnamese to catch stiff/translationese phrasing
- [ ] Frontmatter `description` is ≤ 160 characters
- [ ] Frontmatter `pubDate` includes full time and `+07:00` offset
      (`YYYY-MM-DDTHH:MM:SS+07:00`)
- [ ] Saved in `src/content/blog/vi/<slug>.md` only (no verbatim Vietnamese
      copy placed in `src/content/blog/en/`)
- [ ] `npm run build` exits 0
