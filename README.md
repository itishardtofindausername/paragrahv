# Paragrahv

Short daily lessons on Estonian law. Plain HTML and JS, no build step, installable on iPhone as a home-screen app.

## Install

Open the site in Safari, tap Share, then "Add to Home Screen". It opens full screen and works offline.

## Rewards

Badges, hats and streak freezes are worked out from saved progress, so they need no extra data. The lists are `BADGES` and `HATS` in `index.html`.

## Languages

Switch between English and Estonian with **EN | ET** at the top, inside a lesson, or in the **Me** tab. Progress is shared between the two.

## Separate progress

Each phone keeps its own streak, XP, lessons and mistakes. To share one phone, add people in the **Me** tab.
Progress lives in the browser's localStorage. Use **Me > Backup** now and then.

## Files

- `index.html`: the whole app. The lessons are at the top of the last script. Add new questions at the end of a lesson, since saved mistakes use their position. The Estonian text is in `ET`, right below the lessons; change both when a rule changes.
- `sw.js`: offline cache. Bump the version after changing icons or fonts.
- Font: Gabarito, SIL Open Font License, see `FONT-LICENSE.txt`.

The lessons simplify the law and are not legal advice.
