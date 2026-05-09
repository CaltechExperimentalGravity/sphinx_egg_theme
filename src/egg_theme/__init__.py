"""egg-sphinx-theme — a Blade Runner-flavored Sphinx theme.

Registers itself as the ``egg`` theme via the ``sphinx.html_themes`` entry
point. The theme inherits from Sphinx's built-in ``basic`` theme; all of the
visual identity lives in ``static/egg.css`` and the ``layout.html`` override.
"""

from __future__ import annotations

from pathlib import Path

__version__ = "0.1.0"

_HERE = Path(__file__).parent.resolve()


def get_html_theme_path() -> str:
    """Return the path Sphinx should add to its theme search path."""
    return str(_HERE.parent)


def setup(app):
    """Sphinx entry point — registers the theme directory."""
    app.add_html_theme("egg", str(_HERE))
    return {
        "version": __version__,
        "parallel_read_safe": True,
        "parallel_write_safe": True,
    }
