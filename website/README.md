# Site of Explana

Made with [Zensical](https://zensical.org/). To see it on your computer, in this folder:

```
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\zensical serve
```

`zensical build --clean` writes the site in `site`, which is not kept in git. The first lines of `zensical.toml` hold the addresses and
the switch `released`: while it is false, the buttons say "Coming soon".
