# B. WONDER: Digital Dream Experience (visual direction)

An unlisted page showing the six foundational screens of the B. WONDER Digital
Dream Experience, built from the design canvas "B. WONDER Digital Dream
Experience: visual direction".

| | |
| --- | --- |
| Live URL | `https://believestudio.co/b-wonder/` |
| File | `public/b-wonder/index.html` (one self-contained file: markup, styles, script) |
| Local preview | `npm run dev`, then open `http://localhost:5173/b-wonder/` |
| Open a screen directly | `#welcome`, `#one-leaf`, `#tree`, `#botanical`, `#journal`, `#seven-days` |

It follows the same pattern as `public/welcome-home/` and `public/discovery/`:
a static page outside the React app, marked `noindex`, using the House's
self-hosted fonts (`public/fonts/`). Nothing in the main site changed.

## The screens

1. **Welcome** (`#welcome`): "Leave room for wonder." On wide screens (960px and up) it
   becomes the desktop layout: navigation, the tagline beside Begin, "NEW YEAR. NEW LEAF.",
   and the photograph on the right.
2. **One Leaf at a Time** (`#one-leaf`): the deep green introduction.
3. **My Dream Tree** (`#tree`): the tree. On wide screens it becomes three columns,
   with "A leaf, opened" on the right.
4. **The Botanical Collection** (`#botanical`): choose a shape and a color. This works.
5. **My Journal** (`#journal`): today's page. Text is kept in this browser only
   (`localStorage`), never sent anywhere.
6. **Seven Days of Possibility** (`#seven-days`): Day One.

Without JavaScript the six screens read as one page, top to bottom.

## Still temporary

- The tree, leaves, blossoms and the Wonder Leaf are stand-in drawings, not the approved illustrations.
- The **B monogram** and the **sunlight photograph** are empty slots (dashed boxes). Replace each
  `<div class="slot">` with an `<img>` once the approved files are in `public/photos/`.
- Accent colors and typefaces are provisional. They are the `--` variables at the top of the `<style>` block.
- Day One's theme and invitation are `[bracketed]` placeholders, and the tree and "A leaf, opened" panel show sample data.
- "Our story" has no screen of its own yet; it opens One Leaf at a Time.
