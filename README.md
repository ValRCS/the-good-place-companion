# The Good Place Companion

An independent, unofficial, spoiler-conscious companion to *The Good Place*, combining original episode recaps, moral philosophy, scholarly references, trivia, and discussion questions.

- **Repository:** https://github.com/ValRCS/the-good-place-companion
- **Intended website:** https://valrcs.github.io/the-good-place-companion/

**Status (2026-12-23):** Season 1 episodes 1–13 have complete public HTML companion articles, including a separate Episode 7–9 synthesis page marked for viewing through Episode 9. Season 2 has public companions for the double-length premiere (Chapters 14–15) and Chapters 16–24; Seasons 3–4 remain spoiler-free placeholders. GitHub Pages deployment must still be checked separately from the source files.

## The essential rule

An episode page must not reveal anything after its stated episode boundary—not in its recap, metadata, images, hidden content, link names, or navigation. The companion is designed for both a first-time viewer and a returning viewer who has not completed the final season.

## Layout

| Path | Role |
| --- | --- |
| `docs/` | GitHub Pages-ready public static site (HTML/CSS) |
| `docs/seasons/` | Season indexes and episode-by-episode notes |
| `docs/philosophy/` | Standalone spoiler-neutral philosophical reading library |
| `docs/trivia/` | Source-checked cultural, visual, and production notes |
| `docs/guide/` | Spoiler policy and editorial standards |
| `research/` | Source bibliography, investigations, and verification, not duplicate canonical articles |
| `notes/` | Canonical Markdown: episodes, characters, philosophers, concepts, works, observations |
| `templates/` | Reusable Markdown authoring templates |
| `scripts/check_site.py` | Static HTML internal-link and basic accessibility checks |

**Important:** Only `docs/` is served by GitHub Pages, but files elsewhere in this *public repository are still publicly accessible on GitHub*. Do not store private notes or future-season spoilers here.

## Preview

No Node.js, framework, or build step is required:

```bash
python -m http.server 8000 --directory docs
```

Open http://localhost:8000/ to preview. All internal links are relative, so pages work at the project URL.

Run the checker:

```bash
python scripts/check_site.py
```

## Enable GitHub Pages

Go to repository **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then choose branch `main` and folder `/docs`. Save the settings and use GitHub's Pages status to confirm deployment. The code commit alone does not enable deployment.

## Add an episode

1. Draft the canonical Markdown record under `notes/episodes/season-XX/` using `templates/episode-template.md`; keep scene evidence separately in `notes/episode-observations/`.
2. Verify explicit names, quotations, and references in the episode; distinguish these from editorial interpretations.
3. Once the notes have been reviewed and reference uncertainties explicitly identified, add the edited HTML page to `docs/seasons/season-XX/episode-YY.html`.
4. Add a spoiler-neutral link to the season index without exposing later episode details.
5. Run `python scripts/check_notes.py` and `python scripts/check_site.py`; review each page's spoiler boundary and scholarly sources.

See [CONTRIBUTING.md](CONTRIBUTING.md), [spoiler policy](docs/guide/spoilers.html), and [editorial standards](docs/guide/editorial.html).

## Independence and rights

This is an unofficial educational and critical-commentary project. *The Good Place* and related marks and characters belong to their respective rights holders. Prefer original summaries and analysis to reproduced dialogue or images. No blanket reuse license for the repository has yet been selected.

## First thirteen episodes: research corpus and publication

Start with the [Markdown notes index](notes/INDEX.md) or [Season 1 episode index](notes/episodes/season-01/README.md). The notes are the canonical research source; the GitHub Pages site remains a separate curated publication. **Maximum current narrative boundary in research notes: S02E12 (Chapter 26).** Published HTML episode companions extend through **S02E12**, with Chapter 25 not yet published, with an additional, separately spoiler-labeled synthesis for E07–E09. All thirteen episode notes remain canonical research records on the public repository. Some scene-level timestamps and on-screen reference details still await direct verification.

Episode 10 adds five plot-neutral reference pages covering Rawls, his major book, justice as fairness, moral decision-making, and love and friendship. The fairness page includes a local JavaScript demonstration.

Episode 11 adds moral motivation, Kant, and the Groundwork reference pages, including a local interactive comparison of motives and consequences.


Episode 12 adds moral luck, egoism and reciprocity, supererogation, justice and punishment, three plot-neutral philosopher profiles and an interactive moral-priorities exercise.

Episode 13 completes Season 1 with eight default-closed protected sections, a full-season retrospective, Sartre and existentialism, reasoning, autonomy, identity, and a cooperative-resilience exercise. The finale page uses noindex as defense in depth; source files remain public.

Season 2 follows combined streaming numbering: the first entry includes production chapters 14–15 (201–202). The premiere introduces separate chapter disclosure controls and interactive identity and autonomy exercises. No subsequent episodes are exposed.

Seven plot-neutral library pages extend the premiere's philosophical context: extended cognition, testimony, Clark, Chalmers, Parfit, The Extended Mind and What We Owe to Each Other.

Chapter 16 adds ten closed spoiler sections, a probability model, a cooperation game and a personal-identity exercise, plus six plot-neutral reference pages. Episode metadata and contemporary recaps are corroborated; direct audiovisual verification remains pending.

Chapters 17–18 add two episode companions, four interactive thought experiments, source audits and expanded plot-neutral reference material. Viewing checkpoint: 2026-12-13.

Chapter 19 adds a seven-case trolley laboratory, relationship counselling exercise, moral repair, and twelve plot-neutral reference pages. Viewing checkpoint 2026-12-13; direct timestamps pending.

Chapter 20 adds three interactive exercises on artificial moral status, diagnosis and identity-preserving responses; twelve spoiler-neutral philosophy references, textual source audit, and discussion questions. Direct audiovisual timestamps remain pending.

Chapter 21 adds the double-effect laboratory, new plot-neutral Aquinas and Summa Theologiae references, and reuses the Chapter 19–20 library. Textual source audit included; direct audiovisual verification pending.

Chapters 22–23 add trust, ethics of belief, moral perfectionism and epistemic humility, with two interactive exercises and textual source audits. Direct audiovisual verification remains pending.

Chapter 24 adds moral particularism, a comparative treatment of Kantian protective deception and voluntary assumption of costs, and three unscored exercises. The existing supererogation and trolley references are extended. The chapter follows streaming episode 10 (broadcast episode 11).

Chapter 26, “Somewhere Else,” revisits Scanlon, moral motivation and moral growth through Eleanor’s second chance. Chapter 25 remains a gap in the current published episode sequence.
