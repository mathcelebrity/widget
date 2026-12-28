# MathCelebrity widget

Puts the MathCelebrity math solver on your website: a problem box, a scientific keyboard with subject keys, and step-by-step solutions. It is free for up to 1,000 solved problems a month on each website, and needs no account and no key. Above that, visitors get a link to solve the problem on MathCelebrity.

**[Build your widget with a live preview](https://www.mathcelebrity.com/calculator-widget.php)**

## Quick start

Paste this where the solver should appear. The height adjusts by itself.

```html
<script src="https://www.mathcelebrity.com/widget.js" async></script>
```

## Options

| Attribute | Example | What it does |
| --- | --- | --- |
| `data-subject` | `geometry` | Keyboard subject at the start: `basic`, `prealgebra`, `algebra`, `geometry`, `trigonometry`, `precalculus`, `calculus`, `statistics`, `discrete`, `settheory`, `linearalgebra` |
| `data-keyboard` | `open` | Shows the keyboard right away |
| `data-problem` | `3x+7=22` | Problem in the box at the start |
| `data-color` | `0b5ed7` | Button color, six hexadecimal digits |
| `data-target` | `#math-box` | Element that receives the widget. Without it, the widget appears where the script stands |

## Place it from your own script

```html
<div id="math-box"></div>
<script src="https://www.mathcelebrity.com/widget.js" data-manual></script>
<script>
  MCWidget({ containerEl: document.getElementById("math-box"), subject: "geometry", keyboard: "open" });
</script>
```

## If your website allows no scripts

```html
<iframe src="https://www.mathcelebrity.com/solver-widget.php" title="Math solver by MathCelebrity" width="100%" height="640" style="max-width:760px;border:0" loading="lazy"></iframe>
```

If it allows no frames either, link to `https://www.mathcelebrity.com/solver-widget.php`.

## Install on Moodle

The [MathCelebrity Math Assistant block](https://github.com/mathcelebrity/moodle) puts this solver in Moodle courses. [Download the newest release](https://github.com/mathcelebrity/moodle/releases/latest). It works with Moodle 4.5 to 5.3.

## Good to know

- Load `widget.js` from mathcelebrity.com, not from a copy, so that you always have the current version.
- The widget shows no ads and asks learners for no personal information. A problem that is solved is sent to MathCelebrity. See the [privacy policy](https://www.mathcelebrity.com/privacy.php).
- Please keep the "powered by MathCelebrity" line.
- Versions of this widget that used an API key no longer work. Replace them with the code above and remove the key from your page.

For your own app, see the [MathCelebrity API documentation](https://www.mathcelebrity.com/apidocs.php).

## How to cite

Use the details in [CITATION.cff](CITATION.cff), or "Cite this repository" in the About box on GitHub.
