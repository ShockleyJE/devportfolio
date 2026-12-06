# Portfolio-2022 : <a target="_blank" href="https://www.shockleyje.com/">Visit Here</a>

<a target="_blank" href="https://www.shockleyje.com/">
<img source="/ShockleyJE/devportfolio/blob/master/images/transparentHeadshot.JPG?raw=true"></img>
<img src="https://github.com/ShockleyJE/devportfolio/blob/master/images/transparentHeadshot.JPG" width="50%" alt="Portfolio"/>
</a>

### Portfolio Site including links to my projects and ways to get in contact with me.

## Tech used: ![HTML5 BADGE](https://img.shields.io/static/v1?label=|&message=HTML5&color=23555f&style=plastic&logo=html5)![CSS BADGE](https://img.shields.io/static/v1?label=|&message=CSS3&color=285f65&style=plastic&logo=css3)![JAVASCRIPT BADGE](https://img.shields.io/static/v1?label=|&message=JAVASCRIPT&color=3c7f5d&style=plastic&logo=javascript)


My learning was focused on making a simple UI and a smooth UX, and have a seasonal animation for dark-mode. 

## Optimizations

When I improve this project, I would start by updating the spring and summer amimation of rain and fireflies. Currrently have fall and winter finished just need to add the other too into the Date checker. Would also like to add some javascript to add gifs to front page.

## The Male Gays pitch deck

`/themalegays/deck` serves the reveal.js deck in `themalegays/deck/`. That directory is
generated, so do not hand-edit it. Export the deck from Obsidian with Advanced Slides, then
regenerate:

```bash
python3 tools/publish-deck.py "../film-projects/export/The Male Gays - Pitch Deck" ../film-projects
```

The export leaves behind every image and the lighting-test video, so copying it alone ships a
deck full of broken media. The script copies the referenced media out of the vault, sets the
page title and share preview, and stops Obsidian's preview bridge from throwing on each slide
change. It exits non-zero if any referenced file is missing.

## Lessons Learned:

Seperation of Concerns. Realized how much easier it is to add css animations than to add custom javascript to change hover interactions
