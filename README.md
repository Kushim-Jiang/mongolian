# Encoding and Shaping of the Mongolian Script

This repository maintains the documentation and the data files behind [UTN \#57, Encoding and Shaping of the Mongolian Script](https://www.unicode.org/notes/tn57/) (the **Mongolian UTN**), the `mongfontbuilder` Python library that implements them, the font templates generated from that library, and the tests that validate the result.

The documentation is published at [mongolian.kushim.workers.dev](https://mongolian.kushim.workers.dev/).

The documentation site is the repository root itself; the parts it documents sit around it in directories of their own, each of the larger ones with a README:

| Part | What it is |
| --- | --- |
| [`data/`](data/README.md) | the specification data (TypeScript, the single source of truth) |
| [`mongfontbuilder/`](mongfontbuilder/README.md) | the Python project: the library, its CLI, and the tests |
| [`templates/`](templates/README.md) | the Glyphs templates and the script that updates them |

The root [`pyproject.toml`](pyproject.toml) declares the [uv workspace](https://docs.astral.sh/uv/concepts/projects/workspaces/) that gives the Python one environment and one lockfile.

## Documentation site

The documentation is an [Astro](https://astro.build/) site built with [Starlight](https://starlight.astro.build/), and it is the repository root itself: its pages are the `.mdx` files in [`docs/`](docs/), its Svelte components and styles are in [`src/`](src/), its static assets are in [`public/`](public/), and its configuration and sidebar are [`astro.config.ts`](astro.config.ts). The site imports the data in [`data/`](data/README.md) directly, so the tables it renders stay in sync with the exported JSON.

Install the Node dependencies and start a local development server with:

```sh
npm install
npm run dev
```

The site is served at `http://localhost:4321`; [`CONTRIBUTING.md`](CONTRIBUTING.md) covers the other npm scripts and the contribution workflow.

## Continuous integration and publishing

The repository uses GitHub Actions:

- [`.github/workflows/test.yml`](.github/workflows/test.yml) syncs the workspace and runs the test suite of the package on pushes to `main`;
- [`.github/workflows/pypi.yml`](.github/workflows/pypi.yml) builds the package and publishes it to PyPI when a release is published;
- [`.github/workflows/pdf.yml`](.github/workflows/pdf.yml) builds the site and renders the documentation PDF, which it uploads as a workflow artifact; it runs only when dispatched by hand, not on pushes.

### Publishing a revision

A revision of the UTN is published as two artifacts that sit side by side on the Unicode server, under `https://www.unicode.org/notes/tn57/`:

- `tn57-<n>.html`, the front page, kept in [`utn/`](utn/): the metadata, the summary, the status, the Contents link, and a summary of the revision’s modifications;
- `utn57-mong-<n>/`, the documentation site, built with `UTN_REVISION=<n>` and placed under that folder name; the front page’s Contents links to it, and its Modifications chapter lists the changes in detail.

Build the site for the revision, then copy the contents of `dist/` to the folder:

```sh
UTN_REVISION=5 npm run build
```

The front page is edited by hand: copy the file of the previous revision, update its version, date, and Contents link, and add the summary of the new revision to its Modifications section. The detailed list of the changes goes in [`docs/modifications.mdx`](docs/modifications.mdx).

## Future work

Four pieces of the chapters on shaping are planned and not written yet:

- **The Todo long vowel sign** (`lvs`): a closer treatment of the sign, which behaves as a base character in some contexts and as part of a ligature in others.
- **Ligatures**: a table of the required and optional ligatures of each writing system, giving the written units that compose each one and the position it is written at. The data is already in [`data/ligatures.ts`](data/ligatures.ts) — 220 required and 16 optional entries — and the library composes the substitutions from it in phase IIb, but no page renders it.
- **The twelve headings** (十二字头): the traditional classification of the letters, mapped onto the written units of each writing system.
- **The national standards**: a comparison of the successive editions of the Chinese national standards for the script, in the manner of the work comparisons in [`docs/comparison.mdx`](docs/comparison.mdx).

Two things are deliberately left out. Shaping examples are not planned as a chapter of their own: the [Toolchain](https://mongolian.kushim.workers.dev/#toolchain) section already introduces the pipeline that produces them. OpenType lookup tables are not planned either: a lookup table belongs to a particular font, not to the model this document specifies.

## Contributing

[`CONTRIBUTING.md`](CONTRIBUTING.md) covers the development environment of each part of the repository.
