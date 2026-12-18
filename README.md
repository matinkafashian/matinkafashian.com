# Matin Kaffashianbilandi · AI Engineering Portfolio

[Resume](https://github.com/matinkafashian/applied-ai-portfolio/blob/main/Matin_Kafashian_Resume.pdf) | [Live portfolio](https://matinkafashian.com/) · [Project index](engineering/projects.json) · [Contact](https://matinkafashian.com/contact)

Nine projects across three areas of applied AI. Each case study links implementation choices to what a reviewer can run, inspect or measure. The [evaluation notes](engineering/evidence.json) distinguish measured results from proposed checks.

| Explore | Selected work | What to look for |
| --- | --- | --- |
| [Applied AI, Agents & RAG](https://matinkafashian.com/applied-ai) | Agentic Content Platform | Human approval and escalation when retrieval confidence is low |
| [Computer Vision](https://matinkafashian.com/computer-vision) | Vehicle Tracking & Counting with YOLO | The difference between detecting an object and counting it across frames |
| [Machine Learning & Deep Learning](https://matinkafashian.com/machine-learning) | Flood Hazard Mapping | How model predictions become a spatial risk map |

## Engineering decisions

- **Navigation** — [Gallery events](engineering/gallery.js) synchronize project anchors with browser history so readers can open a case study and return with Back.
- **Rendering** — The [Spline loader](engineering/robot.js) starts before the news section enters view and respects reduced motion. Project pages include an HTML fallback for readers without JavaScript.
- **Contact** — The [form handler](engineering/form.js) validates input, supports copying the draft and opens WhatsApp for review. The visitor sends the message.
- **News** — [Feed selection](engineering/news.js) checks publication dates, ranks Hacker News submissions by points and filters publishers before updating the three headlines.

## How I worked with Codex

I used OpenAI Codex to trace navigation bugs, compare mobile layouts, automate browser checks with Playwright and verify releases on Cloudflare Pages. I set the acceptance criteria and checked the live experience on my phone. For example, I reported a flash of unstyled project text during navigation. We traced it to the HTML fallback, prioritized the gallery bundle and tested both JavaScript-enabled and disabled browsers.

## Run locally

From the repository root with Python 3.10 or later:

```sh
python tests/check_release.py
python tests/check_release.py --serve
```

Open [localhost:8000](http://localhost:8000/). The server maps extensionless routes to HTML files. Spline and live news require internet access. Cloudflare response headers and redirects apply only on the hosted site.

## Repository guide

- [site/](site/) contains the production snapshot, including the compiled Framer modules, media, styles, sitemap and hosting headers. It runs without a Node build.
- [engineering/](engineering/) contains readable source excerpts and project data for review. The excerpts depend on their enclosing components. Editing them alone does not rebuild the compiled snapshot.
- [tests/](tests/) contains a dependency-free check for routes, metadata, project coverage and evaluation notes.

The site uses Framer, Spline and gallery components adapted from [Phantom by HTML5 UP](https://html5up.net/phantom) and [particles.js](https://github.com/VincentGarreau/particles.js). See [third-party notices](licenses/). Original portraits, project artwork and personal branding remain reserved. Third-party assets retain their respective terms.
