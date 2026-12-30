# safenest-oss.github.io

Source of the SafeNest OSS website: <https://safenest-oss.org>

- `/` English (default), `/pl/` Polish (mirrored paths). `safenest-oss.pl` redirects to `safenest-oss.org/pl/`.
- Plain static HTML, CSS and one small script. No build step, no frameworks, no analytics, no cookies, no third-party requests (Inter is self-hosted, see `assets/fonts/OFL-NOTICE.txt`).
- A strict Content-Security-Policy is set in every page (`<meta http-equiv>`); keep pages free of inline scripts and inline `style=""` attributes.

## Structure

| Path | Content |
| --- | --- |
| `/` | Organization hub (EN) |
| `/no-shorts/` | No Shorts project page (EN) |
| `/guides/youtube-shorts-limit/` | Guide: Shorts limit on phones (EN) |
| `/about/` | About: what, how, who (EN) |
| `/pl/` | Landing page for parents (PL) |
| `/pl/o-nas/` | About (PL) |
| `/pl/poradniki/limit-shorts-na-telefonie/` | Guide (PL) |
| `/games/` | Games hub, Play Nest (EN) |
| `/pl/gry/` | Games hub, Gniazdo zabaw (PL) |
| `/games/nest-guardian/` | Game for children (EN) |
| `/pl/gry/straznik-gniazda/` | Game for children (PL) |
| `/games/feed-the-chick/` | Moving game for children (EN) |
| `/pl/gry/nakarm-piskle/` | Moving game for children (PL) |
| `/games/santas-sack/` | Christmas game: Santa's Sack (EN) |
| `/pl/gry/worek-mikolaja/` | Christmas game: Worek Mikołaja (PL) |
| `/games/check-the-presents/` | Christmas game: Check the Presents, with Santa's voice (EN) |
| `/pl/gry/sprawdz-prezenty/` | Christmas game: Sprawdź prezenty, with Santa's voice (PL) |
| `/games/santas-delivery/` | Christmas game: Santa's Delivery (EN) |
| `/pl/gry/dostawa-mikolaja/` | Christmas game: Dostawa Mikołaja (PL) |
| `/games/call-the-owl/` | Picture game for the youngest (EN) |
| `/pl/gry/zawolaj-sowe/` | Picture game for the youngest (PL) |

## Contributing

Work on a branch, open a pull request to `develop`; `main` is what is published. Commit style: Conventional Commits. Claims about research need a source and a note on what they do not prove. Materials for parents are written in Polish first. See also [safenest-oss/no-shorts](https://github.com/safenest-oss/no-shorts) for the extension.

## License

Code: MIT (see `LICENSE`).
