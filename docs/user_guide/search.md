# 🔍 Search

Breeze supports three search providers. The search button in the header (`search-button.html`) and the {kbd}`Ctrl+K` / {kbd}`Cmd+K` shortcut always open whichever one is active, so you don't need to change any templates.

| Provider | Where it runs | Setup | Best for |
|----------|---------------|-------|----------|
| [Sphinx built-in](#sphinx-built-in-search) | In the browser, using a generated index | None (default) | Any project, works offline and on any host |
| [Read the Docs](#read-the-docs-search) | Read the Docs servers | Host on Read the Docs with Addons | Projects already on Read the Docs |
| [Algolia DocSearch](#algolia-docsearch) | Algolia servers | `sphinx-docsearch` extension and an Algolia index | Large docs that need instant, typo-tolerant search |

## Sphinx built-in search

This is the default. Sphinx builds a `searchindex.js` file and a `search.html` page, and the search runs entirely in the reader's browser.

The search button links to `search.html` and focuses the search field. Breeze styles the search page and results to match the rest of the theme.

No configuration is needed. To turn search off completely, set:

```python
html_search = False
```

## Read the Docs search

When your documentation is hosted on [Read the Docs](https://about.readthedocs.com/) with [Addons](https://docs.readthedocs.io/en/stable/addons.html) enabled, Breeze detects the Read the Docs search addon. The search button and {kbd}`Ctrl+K` then open the Read the Docs search modal instead of `search.html`.

Read the Docs search runs on the server. It searches across all versions of a project and supports advanced queries. The built-in `search.html` page is still generated, so search keeps working when the addon isn't loaded (for example in local builds).

No theme configuration is needed. Enable or configure the search addon from your project's settings on Read the Docs.

## Algolia DocSearch

[Algolia DocSearch](https://docsearch.algolia.com/) gives you a hosted, instant search experience. Use it with the [sphinx-docsearch](https://sphinx-docsearch.readthedocs.io/) extension:

```bash
pip install sphinx-docsearch
```

```python
extensions = [
    # ...
    "sphinx_docsearch",
]

docsearch_app_id = "YOUR_APP_ID"
docsearch_api_key = "YOUR_SEARCH_API_KEY"
docsearch_index_name = "YOUR_INDEX_NAME"
```

The Breeze search button already uses the `#docsearch` container that the extension expects by default, so DocSearch replaces it automatically. DocSearch handles {kbd}`Ctrl+K` itself.

```{note}
`sphinx-docsearch` disables Sphinx's built-in search, so no `search.html` page is generated. In that case Breeze renders the search button as a button instead of a link, so it never points to a missing page.
```

If you remove `search-button.html` from the header, point DocSearch at another element with `docsearch_container`.

```{tip}
This documentation uses Algolia DocSearch. Press {kbd}`Ctrl+K` or use the search button in the header to try it.
```
