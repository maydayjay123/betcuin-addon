# Betcuin Translator — Chrome Extension

> **piir-tu-piir txt translashun** · Translate de intrinit intu Betcuin

A Chrome extension that translates any webpage (or typed text) between English and Betcuin — the phonetic language of [betcuin.org](https://betcuin.org).

Not on the Chrome Web Store (they charge $5 — nut fur us). Install it in 30 seconds for free using the steps below.

---

## What it does

- **Translate any webpage** — click "Betcuin Page" and the entire page switches to Betcuin. Click again to revert.
- **Translate English → Betcuin** — paste any text and get the Betcuin version instantly.
- **Translate Betcuin → English** — paste Betcuin text and decode it back to English.
- **Right-click any selected text** → "Translate tu Betcuin" to open the popup with it pre-filled.
- **Live price ticker** — shows the current $BETCUIN price pulled from DexScreener.
- **Buy button** — one click to swap SOL → $BETCUIN on Jupiter.
- **Dark mode** — because degens.

---

## Install (Chrome / Brave / Edge)

> No account needed. No Chrome Web Store. Takes about 30 seconds.

### Step 1 — Download the extension

1. Go to the [Releases](../../releases) page of this repo
2. Download the latest **`betcuin-extension.zip`** file
3. Unzip it — you'll get a folder called `dist`

> **Or clone the repo** if you know git:
> ```
> git clone https://github.com/YOUR_USERNAME/betcuin-translator.git
> cd betcuin-translator
> ```
> The `dist` folder is already included and ready to use.

---

### Step 2 — Open Chrome Extensions

Open a new tab and go to:

```
chrome://extensions
```

Or: **Menu (⋮) → Extensions → Manage Extensions**

---

### Step 3 — Enable Developer Mode

In the top-right corner of the Extensions page, toggle **Developer mode** ON.

![Developer mode toggle in top right](https://i.imgur.com/placeholder.png)

---

### Step 4 — Load the extension

1. Click **"Load unpacked"** (appears after enabling Developer mode)
2. Browse to and select the **`dist`** folder you unzipped in Step 1
3. Click **Select Folder**

The Betcuin Translator icon (₿) will appear in your Chrome toolbar.

> If you don't see it, click the puzzle piece 🧩 icon in the toolbar and pin it.

---

### Step 5 — Done

Click the ₿ icon to open the translator. Enjoy.

---

## How to use

### Translate a full webpage

1. Open any webpage
2. Click the ₿ extension icon
3. Click **"Betcuin Page"** — the whole page translates
4. Click **"↩ Revert Page"** to go back to English

For Betcuin → English (decoding a Betcuin page):
- Click **"→ English Page"** instead

---

### Translate typed or pasted text

1. Open the popup
2. Paste or type your text in the left box
3. Translation appears instantly on the right
4. Click **Copy** to copy the result

To flip direction (Betcuin → English):
- Click the **⇄** button between the two boxes

---

### Right-click translation

1. Highlight any text on any webpage
2. Right-click → **"Translate tu Betcuin"**
3. The popup opens with your text already translated

---

### Translation strengths

| Strength | What changes |
|---|---|
| **Soft** | Core function words only (the→de, and→adn, you→u) |
| **Medium** | + vowel patterns, crypto terms, common words |
| **Full Degen** | Everything — all phoneme rules applied, maximum chaos |

### Presets

| Preset | Style |
|---|---|
| **Standard** | Clean Betcuin for everyday use |
| **Whitepaper** | Full strength — for reading the betcuin.org whitepaper |
| **Shitpost** | Internet slang mode (u, r, 2, 4...) |
| **Schizo** | CAPS, conspiracy mode, maximum unhinged |

---

## The Betcuin Alphabet

Betcuin is a phonetic respelling — words are written how they sound in a non-native English accent. Key rules:

| English | Betcuin | Examples |
|---|---|---|
| th | d | the→**de**, this→**dis**, with→**wid** |
| x | ggs | exist→**eggsist**, exchange→**eggschange** |
| oo | uu | choose→**chuuz**, double→**duubl** |
| ou | uu | about→**abuut**, double→**duubl** |
| ow | uw | how→**huw**, show→**shuw** |
| igh | iig | high→**hiig**, right→**riigt** |
| ee / ea | ii | need→**niid**, fee→**fii** |
| ai / ay | ei | chain→**chein**, day→**dei** |
| -ing | -in | mining→**minin**, running→**runnin** |
| -er | -ir | miner→**minir**, user→**usir** |
| -tion | -tiun | transaction→**trenzectiun** |
| -ment | -mint | development→**develupimint** |
| -ity | -iti | community→**cumuniti** |
| -y (end) | -i | privacy→**privuci**, ready→**readi** |
| Final s | z | events→**eventz**, miners→**minirz** |

---

## $BETCUIN token

**CA:** `7pkdB6GHX8yxdxiZFeDiNwRY8aD56eAB11QpRd54PLMT`

- Website: [betcuin.org](https://betcuin.org)
- Buy: [jup.ag](https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=7pkdB6GHX8yxdxiZFeDiNwRY8aD56eAB11QpRd54PLMT)

---

## Updating the extension

When a new version is released:

1. Download the new `betcuin-extension.zip` from [Releases](../../releases)
2. Unzip it, replacing the old `dist` folder
3. Go to `chrome://extensions`
4. Find Betcuin Translator and click the **↻ refresh** icon

---

## FAQ

**Does it work on all websites?**
Yes — it translates all visible text including navigation, buttons, and link text. Some sites that heavily block extensions may not work.

**Will it break the page?**
No. Translation is reversible — click "↩ Revert Page" to restore the original at any time.

**Does it send my text anywhere?**
No. All translation happens locally in your browser. Nothing is sent to any server.

**Chrome says "developer mode extension" — is that safe?**
Yes. This warning appears for any extension installed outside the Chrome Web Store. The code is open source — you can read every line in this repo.

**Works on Brave / Edge?**
Yes. Any Chromium-based browser supports the same "Load unpacked" method.

---

*piir-tu-piir txt translashun · betcuin.org*
