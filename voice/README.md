# Voice lines

1. Drop your sound files in this folder (`.mp3` or `.wav`), for example `ow-1.mp3`.
2. Open `js/data.js`, find `VOICE`, and list each file under the event that should play it:

```js
const VOICE = {hurt:['voice/ow-1.mp3','voice/ow-2.mp3'], panic:['voice/aaah.mp3'], cheer:[], buy:[], heal:[], broke:[], ko:[], poke:[]};
```

One file is picked at random each time.

| Event | When it plays |
|---|---|
| `hurt` | Something hits him |
| `panic` | He is running from an attack |
| `cheer` | Every 10 blocks in a row, or a beaten boss |
| `buy` | You buy something |
| `heal` | Soup or first aid |
| `broke` | Your tool breaks |
| `ko` | He gets flattened |
| `poke` | You tap him in the shop |

The speech bubble text for each event is in `LINES`, just below `VOICE`.
