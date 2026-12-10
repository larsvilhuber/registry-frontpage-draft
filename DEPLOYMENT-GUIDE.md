# Deployment guide: Google Scholar (and RePEc) for the production registry

This repository is a **demonstration**. The production implementation is
expected to live on `socialscienceregistry.org`, not on this GitHub Pages site,
and need not use Hugo. What has to carry over is the *page metadata and
structure* described here, not the generator.

Scholar takes 6–9 months to reflect new or changed metadata, so decide
everything in sections 1–4 **before** production pages carry `citation_*` tags.
Iterating on a live site is slow and leaves stale records behind.

Findings below were checked on 2026-12-08 against Crossref, DataCite, and the
live pages of the AEA RCT Registry, OSF Registries, ISRCTN, ClinicalTrials.gov
and RIDIE.

## 1. Domain and URLs

Scholar indexes the publisher's copy of an item. Other copies are grouped
under it as secondary versions. The `citation_*` tags must therefore be on the
publisher's own pages, at the URLs the DOIs lead to.

Current state:

- `https://doi.org/10.1257/rct.5-8.0` → `aeaweb.org/doi/…` →
  `socialscienceregistry.org/trials/5/history/17187`, a *version history* page.
- `socialscienceregistry.org/trials/5` emits **no** `citation_*` tags, no
  canonical link and no meta description.

Needed:

- [ ] Each trial has one indexable landing page, `/trials/<n>`, carrying the tags
      in section 5.
- [ ] Version/history pages either carry
      `<link rel="canonical" href=".../trials/<n>">` or are `noindex`. Otherwise
      one trial becomes many Scholar records, one per revision.
- [ ] Pages are served as complete HTML to a crawler: no JavaScript-only
      rendering and no bot challenge. ClinicalTrials.gov (a JavaScript app) and
      ISRCTN (a cookie/JavaScript challenge) both fail this test today, and
      neither carries Scholar tags.
- [ ] `robots.txt` keeps `/trials/` allowed (it is today). Publish a sitemap
      listing every `/trials/<n>` and reference it from `robots.txt`.
- [ ] No login wall and no session parameters in trial URLs.
- [ ] **Retire the demonstration site** when production goes live: take it down,
      or mark it `noindex` and point its canonical links at production. Two
      copies with identical tags split Scholar's view of each record, and an
      early crawl of the demo could make *it* the primary version.

## 2. Naming: one title for the serial, everywhere

The registry currently goes by three names:

| Where | Name |
| --- | --- |
| Site, citation text, this demo's `citation_journal_title` | AEA RCT Registry |
| Crossref `container-title` on every DOI | AEA Randomized Controlled Trials |
| Crossref institution acronym | AEARCT |

Scholar groups items and matches incoming citations partly on venue name. Pick
**one** title and use it in all of these:

- [ ] `citation_journal_title` on every trial page
- [ ] Crossref deposits (container title). This requires a re-deposit by the
      AEA, Crossref member 11.
- [ ] The ISSN record (section 3). The ISSN "key title" is derived from the
      title the resource displays, so the site banner must show the same name.
- [ ] Recommended citation text, BibTeX/RIS/COinS exports, and any RePEc series
      name (section 7)

"AEA RCT Registry" is the name researchers already cite. Choosing it means
updating Crossref, not the other way round.

## 3. ISSN

The registry has no ISSN. Crossref carries none for these DOIs.

- [ ] Apply to the **ISSN US Center** at the Library of Congress, since the
      publisher is US-based. The ISSN network covers *continuing resources*, and
      a continuously updated database like this one is an **integrating
      resource**, not a serial published in issues. Apply for the online
      version; the application needs the live site showing its title.
- [ ] Display the ISSN on the site (footer or About page).
- [ ] Add it to the pages: set `issn` in `hugo.toml` `[params]` and the
      templates emit `citation_issn` and JSON-LD `issn`. Production must do the
      same.
- [ ] Ask Crossref whether the ISSN can be recorded on the registry's
      database-level record.

## 4. What item type is a registration?

There is no settled answer. What others do:

| Registry | DOI agency | DOI type | Scholar tags on landing page |
| --- | --- | --- | --- |
| AEA RCT Registry | Crossref | `dataset`; trial DOI is parent of version DOIs | none |
| ISRCTN | Crossref | `dataset` | page not crawlable (bot challenge) |
| OSF Registries | DataCite | `StudyRegistration` ("Pre-registration"); ~296,000 DOIs | `citation_title`, `_author`, `_publication_date`, `_publisher` ("OSF"), `_public_url`; JSON-LD `Dataset` |
| ClinicalTrials.gov | none | — | none (JavaScript-rendered) |
| RIDIE (3ie) | — | — | none |

Notes:

- **Crossref has no registration type.** Its 30 work types include
  `dataset`, `report`, `posted-content`, `database`, `component` and `other`,
  but nothing for a study registration. `dataset` is what both
  Crossref-registered trial registries use. It is a fallback, but at present
  it is the established practice, not an AEA-specific choice.
- **DataCite has a purpose-built type**, `StudyRegistration`, added in
  metadata schema 4.5. DataCite maps it to citeproc `article`, BibTeX `misc`
  and RIS `GEN`. The AEA's DOIs are Crossref DOIs (prefix 10.1257), so
  adopting it would mean changing registration agency. That is out of
  proportion to the benefit.
- **No registry sends `citation_technical_report_*`.** This demo used to, and
  those tags have been removed. OSF, the one registry with tags, sends none of
  `journal_title`, `technical_report_*` or `doi`.
- **Scholar does not read the Crossref type.** It reads the page tags. The
  Crossref type and the Scholar presentation can therefore be decided
  separately.

**Scholar check of OSF (2026-12-09).** None of 10 OSF pre-registrations,
searched by exact title, appeared in Google Scholar. They were registered
2016–2022 with an Economics subject (`osf.io/m8tsy`, `ntphj`, `d5p3s`, `ucwm3`,
`8jb7s`, `f625r`, `2nuwz`, `62vbz`, `7k5hs`, `u87me`). Their pages do carry
`citation_title`, `_author`, `_publication_date`, `_publisher` and
`_public_url`.

Ten is a small sample, but the result is consistent: **page tags alone, with
publisher only and no venue, did not get registrations indexed.** OSF is a site
Scholar crawls (OSF-hosted preprints are commonly found in Scholar), so the
likely difference is how the items are presented, not the platform. That is
an inference, not something Scholar has stated.

Consequences:

- OSF's tag set is not a model to copy.
- The serial presentation (journal title, publisher, ISSN, a site that looks
  and is organised like a journal) is the remaining route. It is **unproven**
  for registrations: no registry examined here demonstrates it.
- The inclusion request (section 6) should therefore explicitly ask whether
  Scholar will index registrations. Do not assume it will.

**Baseline for AEA registrations (2026-12-09).** Five AEA trials were searched
by title in Scholar (AEARCTR-0000005, -0000026, -0000027, -0000028, -0000037):

- **No registration has its own Scholar record**, not even a `[CITATION]`
  entry. There is nothing to lose and nothing existing to conflict with.
- **Trials are mentioned in the full text of indexed papers.** The trial ID
  shows up in Scholar's result snippets. For AEARCTR-0000026 (Casey, Sierra
  Leone), the hit is the NBER paper, with the registry mention highlighted.
  Papers name a trial in the text or a footnote rather than citing the
  registration in their reference list. If they did, Scholar would build
  `[CITATION]` entries from those references.
- **Title collisions.** Many registrations share their title with the paper
  that reports results (Casey; Finkelstein's Oregon Health Insurance
  Experiment). Scholar groups versions largely by title and authors, so an
  indexed registration could be merged into the paper's cluster, or the
  reverse. Scholar offers no way to prevent this. Raise it in the inclusion
  request, and watch for it after launch.

What helps independently of indexing:

- [ ] Encourage authors (AEA journal policy, registry guidance, the "How to
      cite" box on every page) to cite the registration **in the reference
      list**, with its trial-level DOI, not only by ID in the text. This
      is what creates citation records in Scholar and in DOI-based indexes.

Decisions needed:

- [ ] **Scholar presentation.** This demo presents each trial as an item in a
      serial: `citation_journal_title` plus `citation_publisher`, and
      `citation_issn` once one exists. That is what makes the registry appear
      as a venue in Scholar. The alternative, OSF's model (publisher only, no
      journal title), did not get any of the 10 OSF registrations checked into
      Scholar (see above).
- [ ] **Crossref type.** Keep `dataset` (consistent with ISRCTN). Ask Crossref
      whether a registration type or a `posted-content` subtype is planned, and
      pick it up if one appears.
- [ ] **Exports.** Once the above is decided, align BibTeX (`@techreport`
      today), RIS (`RPRT`) and COinS (`report`) with it. The DataCite mapping
      (`@misc`/`GEN`) is a reasonable neutral choice.

## 5. Trial landing page checklist

What this demo emits (`layouts/_partials/citation-meta.html`). Production must
emit the equivalent:

- [ ] `citation_title`
- [ ] `citation_author`: one per investigator, `Last, First`, no affiliation or
      email. 21 authors in the database have single-token names, one of them an
      organisation (`NBER`). Clean these in the source database.
- [ ] `citation_publication_date`: first registration date, `YYYY/MM/DD`.
      `citation_online_date` is the same date.
- [ ] `citation_journal_title`: the title chosen in section 2
- [ ] `citation_publisher`: American Economic Association
- [ ] `citation_issn`: once assigned (section 3)
- [ ] `citation_doi`: the **trial-level** DOI `10.1257/rct.<n>`, not the version
      DOI. Crossref records it as the parent of every version, and it stays the
      same across revisions. It is also the natural key for the incoming
      citations dataset.
- [ ] `citation_abstract_html_url` / `citation_public_url`: the landing page
- [ ] `citation_keywords`
- [ ] `citation_pdf_url` **only** if a fetchable PDF exists. There is none today.
- [ ] **Not** `citation_technical_report_*`, and no Dublin Core alongside
      `citation_*`

Page layout:

- [ ] Title as the page's `<h1>`, with the **authors on the line directly
      below it**. Nothing (such as a "How to cite" box) goes between the two.
- [ ] Abstract visible on the page as text
- [ ] Both DOIs visible: trial-level and this-version
- [ ] Meta description taken from the abstract, not one sentence repeated on
      every page
- [ ] JSON-LD for general web search (`layouts/_partials/jsonld.html`). This
      does not affect Scholar.

## 6. After launch

- [ ] Submit the site through Google Scholar's **inclusion request for
      publishers**
      (<https://scholar.google.com/intl/en/scholar/inclusion.html>). Expect
      weeks for a response and 6–9 months for full indexing.
- [ ] Register the domain in Google Search Console and submit the sitemap.
- [ ] Rebuild on a schedule if the site stays static: re-enable the commented
      `schedule:` in `.github/workflows/hugo.yml`, or the production
      equivalent. New trials only reach the sitemap when the site rebuilds.
- [ ] After a few months, spot-check `site:socialscienceregistry.org` in
      Scholar, and check that a sample of trials shows the right authors, year
      and venue.

## 7. RePEc

RePEc is not built yet. Requirements, from RePEc's own documentation:

- **Only the publisher, or someone acting on its behalf, may list items.**
  RePEc does not issue archives to individuals. The AEA already has the RePEc
  archive `aea` (series such as `aecrev`, `aejapp`, `jeclit`). RePEc asks
  existing archives to add a series rather than request a new archive, so the
  route is for the AEA to add a series (six characters, for example `rctreg`).
- **Accepted content** is working papers, articles, software, books and
  chapters. Registrations are not mentioned. Confirm with `repec@repec.org`
  before building anything.
- **Format.** UTF-8 `.redif` files: `RePEc/aea/aeaarch.redif`, `aeaseri.redif`,
  and a series directory holding the item records. Many records can share one
  file. Hosting on any static HTTP(S) server, GitHub Pages included, is
  accepted. Required fields per item: `Template-Type`, `Author-Name`, `Title`,
  `Handle` (for example `RePEc:aea:rctreg:5`). `File-URL` is optional. Also
  useful: `Abstract` (flattened to one line), `Creation-Date`,
  `Revision-Date`, `Classification-JEL`, `Keywords`, `Number`, and `DOI` (the
  trial-level DOI).
- **Record type.** `ReDIF-Paper 1.0` fits a stand-alone item.
  `ReDIF-Article 1.0` (with `Journal`/`Year`) fits if the registry is presented
  as a serial. Follow the decision in section 4.

Generating these files from the same data export is a small addition, either a
Hugo output format or a step in `bin/export_hugo_data.py`. Build it once the AEA
and RePEc have agreed on the series.
