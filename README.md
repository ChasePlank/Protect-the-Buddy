# Protect the Buddy

A browser game that flips the ragdoll-smashing genre around: instead of hurting the doll, you keep him alive.

Buddy is a patchwork ragdoll who runs around in a panic while tomatoes, anvils, rockets, pianos and bosses come at him.

## Play it

Open `index.html` in a browser. There is nothing to install or build.

## How it works

- **Drag** anywhere to move your tool around Buddy. Swing fast for a "Smack!" and extra coins.
- **Grab** Buddy to pull him out of the way. Your tool stays where you left it and keeps blocking. On a touch screen, a second finger can move it at the same time.
- **Magnets** drag your tool out of place, metal ones most. Pull against them, or swap to something that isn't metal.
- **Tools break.** Each block costs durability, and heavier attacks cost more. When a tool breaks, equip a spare or something else.
- **Health carries over** between waves. Soup and first aid heal him. If he's flattened, he goes back to the health he had when the wave started.
- **Every fifth wave is a boss.** Only the glowing attacks it sent can hurt it, and they fly the way your tool faces, so aim. Attacks from the sides can't hurt it. Tools do no damage themselves. Bosses drop gems for the best tools, armor and cosmetics.

There are 20 tools, 5 armors, 4 helpers, 5 gadgets, 83 cosmetics, 13 attacks and 4 bosses.

## Files

| File | What's in it |
|---|---|
| `js/data.js` | Prices, strength, durability, attacks, bosses, cosmetics, voice lines |
| `js/art.js` | Every drawing (all art is code, no image files) |
| `js/game.js` | Rules, ragdoll physics, shop, saving |
| `style.css` | Menus and buttons |
| `voice/` | Where voice files go |

Progress is saved in the browser you play in.

The character, art and sounds are original. This project is not affiliated with Kick the Buddy.
