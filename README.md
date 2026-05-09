# sphinx_egg_theme

A Blade Runner–flavored Sphinx theme for software docs. Cinematic, but built to read.

Default direction is **Spinner** — phosphor cyan over warm violet in dark, polished concrete + chocolate accents in light. Picks up an industrial LIGO-clean-room vocabulary (blueprint grids, equipment plates, registration marks) without going grim.

Three directions ship with the theme; pick one in `conf.py`:

| key       | aesthetic                                           |
| --------- | --------------------------------------------------- |
| `spinner` | phosphor cyan / warm violet · industrial light mode |
| `tyrell`  | sodium-amber CRT · clean-room beige in light        |
| `offworld`| cool gunmetal · blueprint paper in light            |

## Install

From PyPI (once published):

```bash
pip install sphinx-egg-theme
```

Or from this repo, locally:

```bash
git clone https://github.com/caltech-egg/sphinx_egg_theme
pip install -e ./sphinx_egg_theme
```

## Use it

In your `docs/conf.py`:

```python
html_theme = "egg"

# Defaults baked into this build: spinner / chocolate / Cinzel + Plex.
# Override any of these in your conf.py.
html_theme_options = {
    "direction":     "spinner",     # spinner | tyrell | offworld
    "accent":        "chocolate",   # default | amber | steel | magenta | burple | chocolate
    "density":       "regular",     # compact | regular | comfy
    "glow":          1.0,           # 0.0–2.0
    "default_mode":  "dark",        # dark | light  (top-bar toggle is always rendered)
    "font_pairing":  "cinzel",      # cinzel | cormorant | italiana | dmserif | newsreader
    "show_regmarks": "true",
}

html_title = "egg"
```

Inherits from Sphinx `basic`, so all your existing `autodoc` / `autosummary` / `napoleon` output renders. Restyles signatures, param tables, admonitions, code blocks, sidebar, top bar; adds a dark/light toggle that persists to `localStorage`.

## Publish to PyPI

```bash
cd sphinx_egg_theme
python -m pip install --upgrade build twine
python -m build
twine upload dist/*
```

You'll need a PyPI account and a project name reservation (`sphinx-egg-theme`).

## Push to GitHub

```bash
cd sphinx_egg_theme
git init -b main
git add .
git commit -m "initial commit · sphinx_egg_theme 0.1.0"
gh repo create caltech-egg/sphinx_egg_theme --public --source=. --push
# or, without gh:
#   git remote add origin git@github.com:caltech-egg/sphinx_egg_theme.git
#   git push -u origin main
```

Tag releases for PyPI as you go:

```bash
git tag v0.1.0 && git push --tags
```

## Layout

```
sphinx_egg_theme/
  pyproject.toml
  README.md
  src/egg_theme/
    __init__.py            # registers as html_theme = "egg"
    theme.conf             # default options (spinner / chocolate / cinzel)
    layout.html            # extends sphinx basic/layout.html
    static/
      egg.css              # all visual identity
      egg.js               # dark/light toggle
```

To customise further, drop a file with the same path into your project's `_templates/` directory; Sphinx's template loader picks it up first.

## Why "egg"?

Because the package the theme was written for is `egg-gw` — the software stack of the Experimental Gravity Group at Caltech.

## License

BSD-3-Clause.
