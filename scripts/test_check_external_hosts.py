"""Unit tests for scripts/check-external-hosts.py."""
import importlib.util
import pathlib

_SPEC = importlib.util.spec_from_file_location(
    "check_external_hosts",
    pathlib.Path(__file__).resolve().parent / "check-external-hosts.py",
)
guard = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(guard)


def hosts(html):
    return guard.unapproved_hosts(guard.html_urls(html))


def test_clicked_links_and_metadata_are_not_requests():
    assert hosts('<a href="https://example.com/">x</a>'
                 '<link rel="canonical" href="https://example.com/">'
                 '<meta property="og:image" content="https://example.com/a.png">') == []


def test_resource_attributes_are_flagged():
    for html in ('<script src="https://bad.example/a.js"></script>',
                 '<img src="//bad.example/a.png">',
                 '<img srcset="a.png 1x, https://bad.example/b.png 2x">',
                 '<link rel="preload stylesheet" href="https://bad.example/a.css">',
                 '<iframe src="https://bad.example/"></iframe>',
                 '<div style="background:url(https://bad.example/a.png)"></div>',
                 '<style>@import "https://bad.example/a.css";</style>',
                 "<script>var u = 'https://bad.example/a';</script>"):
        assert hosts(html) == ["bad.example"], html


def test_relative_and_own_urls_pass():
    assert hosts('<img src="assets/a.png"><script src="app.js"></script>'
                 '<img src="https://domoticz.github.io/Machinon/a.png">') == []


def test_only_the_exact_tracker_host_is_approved():
    assert hosts("<script>var u = 'https://codstats.nl/a/p.php';</script>") == []
    assert hosts('<script src="https://codstats.nl.bad.example/x"></script>') == [
        "codstats.nl.bad.example"]
    assert hosts('<script src="https://stats.codstats.nl/matomo.js"></script>') == [
        "stats.codstats.nl"]


def test_urls_in_script_comments_are_ignored():
    assert guard.js_urls("// see https://example.com/docs\nvar a = 1;") == []


def test_scan_skips_vendored_scripts_only(tmp_path):
    vendored = tmp_path / "docs" / "assets" / "javascripts"
    vendored.mkdir(parents=True)
    (vendored / "bundle.min.js").write_text('fetch("https://bad.example/")')
    (tmp_path / "app.js").write_text('fetch("https://bad.example/")')
    (tmp_path / "a.css").write_text("a{background:url('https://bad.example/a.png')}")
    assert guard.scan(tmp_path) == [("a.css", "bad.example"), ("app.js", "bad.example")]


def test_dormant_host_is_allowed_only_in_its_own_file(tmp_path):
    scripts = tmp_path / "docs" / "javascripts"
    scripts.mkdir(parents=True)
    for name in ("glightbox.min.js", "other.js"):
        (scripts / name).write_text('load("https://cdn.plyr.io/plyr.js")')
    assert guard.scan(tmp_path) == [("docs/javascripts/other.js", "cdn.plyr.io")]


def test_main_rejects_a_missing_build(tmp_path):
    assert guard.main(["x", str(tmp_path)]) == 2
