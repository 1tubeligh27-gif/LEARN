# Encryption and Decryption Tool

A small browser tool for encoding and decoding text. It's built with plain HTML, CSS, and vanilla JavaScript, so there's nothing to install and no server to run.

## What it does

- **Encode or decode:** flip between the two modes depending on what you need.
- **Several formats:** Base64, ROT13, Hex, Zlib, and URL encoding.
- **Helpful errors:** if you try to decode something that isn't valid for the chosen format, you'll get an alert instead of silent garbage.

## What's inside

| File | What it does |
|------|--------------|
| `index.html` | The page layout and interface |
| `style.css` | Styling |
| `script.js` | The app logic and the encoding/decoding functions |

## Getting started

Clone the repo and open the folder:

```bash
git clone https://github.com/1tubeligh27-gif/LEARN.git
cd LEARN
```

Then just open `index.html` in your browser. That's it.

## A quick heads-up

Despite the name, this isn't real encryption. Everything here is an *encoding*, which means anyone can reverse it without a key. Don't use it to protect passwords, private messages, or anything sensitive. It's great for learning and for quick conversions, but not for security.
