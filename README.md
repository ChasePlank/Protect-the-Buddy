# Protect the Buddy

A browser game that flips the ragdoll-smashing genre around: instead of hurting the doll, you keep him alive.

Buddy is a patchwork ragdoll who runs around in a panic while tomatoes, anvils, rockets, pianos and bosses come at him.

## Play it

- **Android:** get `protect-the-buddy.apk` from the [latest release](https://github.com/ChasePlank/protect-the-buddy/releases/latest) and open it. Android asks you to allow installs from your browser the first time.
- **Computer:** get `protect-the-buddy.zip` from the same page, unzip it and open `index.html`. It plays offline.

### Updates

The game checks GitHub once a day. The first time you open it, it asks whether to download updates by itself:

- **Yes:** new versions download quietly and start the next time you open the game.
- **Ask me each time:** the **Menu** button in the shop turns into **Update** when there is one.

You can change this in the Menu. After an update, a popup shows what's new, once. Progress is kept, and if an update won't start, the game goes back to the version that came with the app.

### Releasing an update

1. Change the game and list what's new in `whatsnew.txt`, one line each.
2. Push to `main`. The "Publish update" action raises the version number, and installed copies offer the update a few minutes later.

The app itself only needs rebuilding if something in `android/` changes. Unless you add the secrets `KEYSTORE_BASE64` and `KEYSTORE_PASS` (a keystore with the alias `buddy`), each build is signed with a new key, and Android won't install it over an older one. Copy your save code first, then uninstall and reinstall.

## How it works

- **Drag** anywhere to move your tool around Buddy. Swing fast for a "Smack!" and extra coins.
- **Grab** Buddy to pull him out of the way. Your tool stays where you left it and keeps blocking. On a touch screen, a second finger can move it at the same time.
- **Magnets** drag your tool out of place, metal ones most. Pull against them, or swap to something that isn't metal.
- **Tools break.** Each block costs durability, and heavier attacks cost more. Repair them in the shop, or mid-wave with duct tape. A broken coin tool is gone, but gem tools wait to be repaired. Attacks your tool can't stop glow red: dodge those.
- **Health carries over** between waves. Soup and first aid heal him. If he's flattened, he goes back to the health he had when the wave started.
- **Replay** any wave you have reached to earn coins.
- **Endless mode** has no waves or bosses. It gets harder the longer you last and pays more each minute, with gems every 5 minutes. Each run starts at full health, and afterwards Buddy goes back to the health he had before it.
- **Every fifth wave is a boss.** Only the glowing attacks it sent can hurt it, and they fly the way your tool faces, so aim. Attacks from the sides can't hurt it. Tools do no damage themselves. Bosses drop gems for the best tools, armor and cosmetics.

There are 20 tools, 5 armors, 4 helpers, 11 gadgets, 187 cosmetics, 13 attacks and 4 bosses.

## Files

| File | What's in it |
|---|---|
| `js/data.js` | Prices, strength, durability, attacks, bosses, cosmetics, voice lines |
| `js/art.js`, `js/wardrobe.js` | Every drawing (all art is code, no image files) |
| `js/game.js` | Rules, ragdoll physics, shop, saving |
| `style.css` | Menus and buttons |
| `js/boot.js`, `js/update.js` | Starting the newest version, updates, save codes |
| `voice/` | Where voice files go |
| `android/` | The Android app around the game |
| `whatsnew.txt` | Update notes shown in the game |

Progress is saved on the device you play on. The Menu has a save code to move it to another one.

The character, art and sounds are original. This project is not affiliated with Kick the Buddy.
