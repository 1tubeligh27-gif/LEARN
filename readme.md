Encryption and Decryption Tool

A simple web page that encodes and decodes text. It is built with plain HTML, CSS and JavaScript, with no libraries.

Features
Encrypt and decrypt text from a simple start page
Four methods:
Base64
Codecs (ROT13 and Hex)
Zlib
URL encoding
Friendly error message when text can't be decoded
Files
File	Purpose
CLAB.html	Page structure
CLAB.css	Styling
CLAB.js	Page switching and the encoding logic
Note

These methods are encodings, not secure encryption. Anyone can reverse them without a key, so don't use them to protect passwords or private data.