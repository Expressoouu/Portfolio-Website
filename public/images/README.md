# Site images

Drop photos into the folder for the page they belong on. Files here are served from `/images/...`.

| Folder | Used for |
|---|---|
| `home/` | Home page: hero portrait, about photos |
| `music/` | Music page: hero photo, gig and practice shots |
| `fitness/` | Fitness page: hero photo, training shots |
| `projects/` | Project screenshots (one subfolder per project slug, e.g. `projects/montecarlo-simulation/`) |
| `photos/` | The Photos gallery page |
| `logos/` | Employer and university logos (About Me) |
| `_unused/` | Old files kept for reference, not shown on the site |

Tips: JPG for photos, PNG for logos and screenshots. Aim for about 2000 px on the long side and under 1.5 MB; Next.js resizes them, but huge originals still slow the first load. Use lowercase names with dashes, e.g. `jackson-gig-hamburg.jpg`.

Videos go in `public/videos/<page>/`.
