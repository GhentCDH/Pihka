---
title: 'Pihka: a sustainable data publication platform'
tags:
- Digital humanities
- Research data publication
- Software sustainability
- SQLite
- JavaScript
- Static websites
authors:
- name: Joren Six
  orcid: 0000-0001-7671-1907
  affiliation: 1
affiliations:
- name: Ghent Centre for Digital Humanities, Ghent University, Belgium
  index: 1
date: "30 November 2026"
bibliography: paper.bib
---

## Abstract

Digital humanities projects often end with a valuable research data set and no budget to keep the software that presents it running. Static data dumps preserve such data but are hard to browse or explore. Live web applications make the data easy to browse, filter and explore, but decay without maintenance. This paper presents design choices for data publication software that assumes a *zero maintenance budget*, and their implementation in Pihka. Pihka produces an archivable interactive web application around a SQLite database. There is no back-end to maintain. It offers faceted and full-text search, maps, IIIF and text annotation views, and data export, and can be extended through a component registry. The IPEM archive of early electronic music shows a project moving from a maintenance-heavy web application to a single, statically hosted, archivable folder.

## Introduction

The results of many digital humanities research projects are captured in a *research data set*. Researchers can spend years compiling lists of annotations, historical social networks, metadata on coin finds, and so forth. An important outcome of such research is the research data itself, the data often forms a meaningful contribution to a research community which can be further built upon.

The *afterlife* of research data can take several forms. Publishing a static dump on a research data platform already makes the data reusable and is already good practice. Unfortunately, static data dumps are murky. Browsing, filtering or searching through a static data dump is not straightforward. Getting a feel for the data is difficult, even with clear metadata documentation.

An alternative is to keep a software environment alive where data can be accessed, browsed and queried. The reality of hosting databases, back-ends, microservices, or other 'live' services is that there are *costs associated with maintenance*: upkeep, security upgrades, monitoring, and so on. These costs should be avoided, since the reality of project funding is that, once a project is completed, there is effectively no budget for maintenance. Keeping infrastructure with real running costs while having no budget is not sustainable. Over time, the result is a graveyard of DH projects and, even worse, inaccessible research data [@andreose2025life; @cummings2023academics]. In the current transition where bugs and exploits are found - almost daily - in all layers of web applications, the maintenance cost is much higher than only a few years ago [see also @holmes2023introduction].

The reality of a *zero maintenance budget* should be an integral part of *the design of sustainable data publication software*. There is a need for a platform which goes beyond a static data dump and presents data in an attractive way, with the functionality expected from a data publishing platform: faceted search, full-text search, a mapping solution, data exploration and extendable data visualisation, while keeping maintenance costs virtually zero. This paper presents a set of software design choices for a sustainable data publication platform, together with an open-source implementation in the form of the Pihka platform.


Pihka means resin in Finnish. The metaphor is that resin captures the data and allows it to survive far into the future. The Finnish name also refers to Sampo-UI, which inspired Pihka (see Related software). Pihka does not optimise for bandwidth but for ease of use, clarity and limited dependencies. Figures 1 and 2 show the Pihka demo publication.

![The home page of the Pihka demo (https://ghentcdh.github.io/Pihka/).](paper/images/screenshot-home.png){alt="The Pihka demo home page: dataset title and description, a search box over the whole database, curated views and the tables in the dataset."}

![A faceted list view in the Pihka demo, filtered on one category.](paper/images/screenshot-table.png){alt="A Pihka list view: facets in the sidebar (author, year range, categories), the filtered results as a table, and view switches for table, cards, export and map."}

## Related software

Pihka is inspired by Sampo-UI [@ikkala2022sampo], a framework for semantic portals that offers faceted search across multiple views of SPARQL data, with integrated visualisations. It shares ideas At GhentCDH, Sampo-UI is combined with Ontop, a virtual knowledge graph system, to publish existing relational databases through a SPARQL endpoint [@six2026sampoui]. This setup still needs a SPARQL endpoint, a Node.js back-end and a database server, each with its own maintenance. Pihka keeps Sampo-UI's faceted perspectives on the data, but drops the server side.

Conceptually Pihka shares ideas with Datasette [@datasette]. Datasette also turns SQLite databases into browsable, queryable websites. However, it requires an active Python back-end, which needs update cycles for the server, Python and its plugins. This goes against a core philosophy of Pihka: avoiding a back-end.

Static sites, as advocated by the Endings project [@endings], are often built once. A build step transforms the data into static HTML pages, and changing the data means rebuilding the site. Pihka sits in between. Its structure and JavaScript are static and need no build step, but the pages are generated in the browser from the database. The SQLite file can be replaced by an updated or extended version without touching the code. In that sense a Pihka publication is not static: the data can change, while the software stays the same.



## Pihka software architecture - Requirements and sustainable software

Pihka draws on two sets of principles: general hallmarks of sustainable software [@venters2018software; @venters2023sustainable] and the Endings project principles for digital humanities products [@endings]. Combined and narrowed to the publication of research data, they become:

* **Open, archival data**: the data is a single SQLite file, an open format recommended for archiving with several independent implementations.
* **No back-end**: a publication is a set of static files. There is no server-side software, database server or external service to keep running.
* **Few, strategic dependencies**: standard browser technologies (HTML, CSS, JavaScript) and a small number of libraries, vendored with the publication. No CDNs, external libraries or third-party services.
* **No boutique technologies**: common, well-documented technologies that need no specialised, rare expertise, and no build step, bundler or transpiler.
* **Easy deployment and migration**: publishing or moving a publication means copying a folder to any static host.
* **Documentation kept with the data**: data model, descriptions, licences and credits are published next to the data.
* **Stable URLs**: every record and every view, including filters and search, has its own URL that can be cited and bookmarked.
* **Data outlives code**: the code is treated as contingent. The data stays usable without it and can be downloaded in full.
* **Release and archive as a whole**: data, code and media form one versioned folder that can be archived and cited.

Pihka assumes a read-only setting focused on data publishing, data exploration and data description, with a database of limited size.

Extensions register list views, detail views, cell renderers and facets in the same registries as core, so they can add new views or override core ones. The extensions below ship with Pihka.

### Core: JavaScript programming language

Browsers serve as a stable platform with a good track record of backwards compatibility, and JavaScript itself runs on many independent engines, including lightweight ones [@wu2023empirical].

Modern JavaScript libraries like React, Vue and Lit offer a great deal of functionality, but this comes at the cost of an explosion of dependencies on bundlers, ecosystems and tooling. Pihka is *bundleless*: the source files are served to the browser as they are.

We make the radical choice of targeting plain JavaScript and a limited set of documented browser APIs, which avoids hard coupling to a browser rendering engine and its dependencies. The cost is, of course, that some functionality available in frameworks is duplicated and needs to be maintained by the project itself. Having a clear scope and focus should keep this duplicated functionality in check and protect Pihka against software erosion. The one exception is Preact, a small rendering library, which is vendored and used without transpilation.

Examples of this approach are the browser-based image editor DPaint-js (<https://github.com/steffest/DPaint-js>) and the overview of modern bundleless JavaScript at <https://playfulprogramming.com/posts/modern-js-bundleless>.

Avoiding a build step also avoids deployment issues later on.

We explicitly avoid TypeScript, since additional tooling is needed to transpile TypeScript to JavaScript.


### Core: SQLite as relational database

SQLite is the most widely deployed database in the world, and its file format is recommended for archiving by the Library of Congress (<https://www.loc.gov/preservation/resources/rfs/data.html>). Several independent implementations can read it, for example Turso, written in Rust.

### Core: Independent query engine and replaceable user interface

The implementation separates a browser-based query engine from presentation. A single `openDataset` entry point loads a datasource, discovers structural metadata, prepares or discovers search indexes and perspectives, and returns a query facade with explicit cleanup. Queries and filters use plain data; SQL and database handles remain inside the engine. Labels, visibility, formatting, routes, and widget choices belong to the user interface.

The default datasource downloads and deserialises a complete SQLite file. An optional HTTP VFS reads immutable published databases through HTTP ranges. The default prioritises simplicity; the optional source accommodates larger publications without making range support mandatory for every host. Both implementations share query contracts and are tested independently. The range source requires prebuilt indexes and views and never silently falls back to downloading.

The current UI uses vendored Preact without transpilation. Pihka's shell, pages, views, cells, and facets register through a UI component registry. Default core components use the same mechanism as optional extensions, including tables embedded in search results, related records, and map views. The Preact rendering and error boundaries reside in the UI runtime. If it is ever needed, replacing the framework entails replacing its runtime and renderers, while preserving the data engine and query contracts.

Engine and UI plugins have separate configuration lists and explicit registration functions. Registries belong to individual sessions, and a failed plugin installation does not leave partial registrations. This small set of boundaries avoids a general-purpose plugin framework while making the dependency graph testable. Architecture checks, real-browser tests for both datasources, and interactive checks verify the boundaries between the different Pihka layers and the user-facing behaviour.

The IPEM archive, described in the use case below, shows what this separation allows: it has its own user interface on top of the Pihka engine.


### Extension: Mapping without external services

DH projects often have a mapping component. Like the rest of Pihka, mapping works without external services or software running on a server. The implementation uses locally hosted PMTiles basemaps, with independently swappable assets for the map and location-filter extensions. A publication can provide a basemap suited to its region of interest without depending on a third-party tile service. A rough version of the world map (6 MB) is provided; if building-level deep zoom is needed, a 120 GB file can replace the 6 MB version.

There is no dependency on external mapping services, expiring API keys or rate limiting.

The maps are built on Protomaps (<https://protomaps.com/>) and the associated PMTiles technology for static map hosting (<https://docs.protomaps.com/pmtiles/>).

![The map extension in the Pihka demo, showing authors on a locally hosted PMTiles basemap.](paper/images/screenshot-map.png){alt="A Pihka map view of authors: clustered markers on a locally hosted world basemap, with a location facet in the sidebar."}


### Extension: IIIF viewer

IIIF is a standard way to describe and use images and their metadata on the web. With a rich ecosystem of viewers, tooling and annotation platforms, it has become the de facto standard to publish historic manuscripts and other scanned material.

A selling point of IIIF is that archives allow image infrastructure reuse and implicitly promise to keep IIIF endpoints running. The advantage is that heterogeneous data sets can be combined in a single endpoint and that storage, hosting and infrastructure are reused. However, relying on external archival partners to host IIIF is a concern and breaks the Pihka philosophy of keeping everything local. There are solutions to keep manifests and IIIF tiles completely static and local; see the IIIF training material for such a setup (<https://training.iiif.io/>).

In practice, Pihka includes the lightweight IIIF viewer TIFY (<https://tify.rocks/>). The extension does not rely on external code but keeps everything local.

![The IIIF extension: a record's manifest opened in the TIFY viewer.](paper/images/screenshot-iiif.png){alt="A record in the Pihka demo shown in the IIIF view: the TIFY viewer with page navigation and zoom controls above the record's related categories."}


### Extension: Text annotation

Next to maps and images, annotations on text are another common type of data which requires a bespoke visualisation. Lists of where person names, place names or other entities occur in a text quickly become unwieldy if no custom visualisation is used.

In practice, the extension uses the `@ghentcdh/annotated-text` library (<https://www.npmjs.com/package/@ghentcdh/annotated-text>) to highlight annotated spans in the text.

![The text annotation extension, highlighting person and place annotations in a text.](paper/images/screenshot-annotations.png){alt="A text page in the Pihka demo with person names highlighted and a legend for the annotation types person and place."}


### Extension: other custom extensions and context dependent machine-readable formats

Extensions are not limited to views for people. With a suitable mapping, an extension can serve the same records in a machine-readable form used in the field: GeoJSON, a subset of TEI, IIIF manifests, or another representation that fits the data. Core already offers export as CSV, JSON and the full SQLite file.


## Use case: the IPEM archive of early electronic music

IPEM, the Institute for Psychoacoustics and Electronic Music, was founded in Ghent in 1963 as a joint venture of the Belgian broadcaster BRT and Ghent University. Until 1987 it was one of the most productive electronic music studios in Europe. Its archive holds about 1000 hours of electro-acoustic music on more than a thousand open-reel tapes: some 470 works by 92 composers, 39 of them Belgian. The studio's sketches, preparatory material and handwritten notebooks are part of it too.

The archive has had three web applications. Around 2000, the tapes were digitised to CD and catalogued piece by piece in a relational database built on a work/version model [@leman2001ipem]. A PHP application on top of it let users browse the catalogue and order custom CDs. The source code of that application was archived, but the database was lost, along with much of the background information on the composers.

The tapes were later digitised again at higher resolution, as one recording per tape side and without a catalogue. Duplicate detection with acoustic fingerprinting matched the new transfers to the old CD tracks, so the descriptions and track boundaries carried over [@bressan2017applications; @six2018applications]. The result was published as a standard Ruby on Rails application: a database, an application server and a reverse proxy, each layer needing maintenance. After ten years of limited upkeep, the application was no longer compatible with current versions of Rails, Ruby and its database. Keeping it running without a budget was not sustainable.

The current version (<https://ipem-archive.ugent.be/>, Figures 6 and 7) is built on Pihka. The catalogue is a single SQLite file of about 5 MB, served as a static file next to the application, the audio and the scans. Only the operating system and a web server remain to be maintained. Pihka provides search, facets and data export (CSV, JSON or the full database). Custom components add tape timelines with waveforms and audio playback, cover galleries, and a notebook reader with machine-generated transcriptions. Database, code and media live in one folder that can be archived and copied as a whole, so the data can no longer be lost separately from the software that presents it.

![The home page of the IPEM archive.](paper/images/screenshot-ipem-home.png){alt="The IPEM archive home page, with its own layout and navigation across works, composers, tapes, CDs, notebooks and instruments."}

![A tape record in the IPEM archive, with a timeline of its segments and audio playback.](paper/images/screenshot-ipem-tape.png){alt="A tape record in the IPEM archive: identifiers, a tape timeline with waveform and play button, and the segments on the tape."}

Several other projects at the Ghent Centre for Digital Humanities are migrating to Pihka for the same reason.


## Limitations and non-goals

Pihka is made for presenting data, not for editing or managing it. It also serves as a quick way to browse and check research data while a project is still running.

A Pihka publication is, in Linked Open Data terms, a *data island*. It has a URL per record and offers its data for download, but has no SPARQL endpoint and does not link to other datasets. LOD has its own sustainability problem, however: it fails when SPARQL endpoints disappear or become so rate-limited that using them is a burden. With Linked Data Fragments [@verborgh2016tpf] and the Comunica query engine [@taelman2018comunica], the idea of static, maintainable back-ends is gaining traction in the LOD community as well.

Maintenance is reduced, not removed. A web server and the operating system under it still need upkeep. These layers are generic and shared across many sites, and nothing project-specific needs updating. Free or low-cost static file hosts remove even this layer for the publisher.

By default the complete database is downloaded before the first query, which limits publications to databases of moderate size. The optional HTTP range source shifts this limit but requires prebuilt indexes.


## Conclusion

Pihka treats a zero maintenance budget as a design constraint rather than an afterthought. A SQLite file, plain JavaScript and vendored dependencies are enough for a publication with faceted search, maps, images and annotated text, served from any static host. The IPEM archive shows that a long-running project can move to this model and gain an archive in which data, software and media are kept together.


## References

see paper.bib bibliography.