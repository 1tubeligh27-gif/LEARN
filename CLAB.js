document.getElementById("go-encrypt").onclick = function (){
    document.getElementById("first-page").classList.add("hidden");
    document.getElementById("encryption-page").classList.remove("hidden");
};
document.getElementById("go-decrypt").onclick = function (){
    document.getElementById("first-page").classList.add("hidden");
    document.getElementById("decryption-page").classList.remove("hidden");
};
document.getElementById("enc-back").onclick = function (){
    document.getElementById("encryption-page").classList.add("hidden");
    document.getElementById("first-page").classList.remove("hidden");
};
document.getElementById("dec-back").onclick = function (){
    document.getElementById("decryption-page").classList.add("hidden");
    document.getElementById("first-page").classList.remove("hidden");
};
document.getElementById("enc-b64-btn").onclick = function () {
    let text = document.getElementById("enc-b64-input").value;
    document.getElementById("enc-b64-output").textContent = btoa(text);
};

document.getElementById("dec-b64-btn").onclick = function () {
    let text = document.getElementById("dec-b64-input").value;
    let output = document.getElementById("dec-b64-output");
    try {
        output.textContent = atob(text);
    } catch (error) {
        output.textContent = "Could not decrypt. Is this valid Base64?";
    }
};document.getElementById("enc-url-btn").onclick = function () {
    let text = document.getElementById("enc-url-input").value;
    document.getElementById("enc-url-output").textContent = encodeURIComponent(text);
};

document.getElementById("dec-url-btn").onclick = function () {
    let text = document.getElementById("dec-url-input").value;
    let output = document.getElementById("dec-url-output");
    try {
        output.textContent = decodeURIComponent(text);
    } catch (error) {
        output.textContent = "Could not decrypt. Is this valid URL encoding?";
    }
};
function rot13(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);
        if (code >= 65 && code <= 90) {
            // capital letters A to Z
            code = ((code - 65 + 13) % 26) + 65;
        } else if (code >= 97 && code <= 122) {
            // small letters a to z
            code = ((code - 97 + 13) % 26) + 97;
        }
        result += String.fromCharCode(code);
    }
    return result;
}
function toHex(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let hex = text.charCodeAt(i).toString(16);
        if (hex.length === 1) {
            hex = "0" + hex;
        }
        result += hex;
    }
    return result;
}function fromHex(hex) {
    let result = "";
    for (let i = 0; i < hex.length; i += 2) {
        let pair = hex.substring(i, i + 2);
        result += String.fromCharCode(parseInt(pair, 16));
    }
    return result;
}
document.getElementById("enc-codec-btn").onclick = function () {
    let text = document.getElementById("enc-codec-input").value;
    let type = document.getElementById("enc-codec-type").value;
    let output = document.getElementById("enc-codec-output");

    if (type === "rot13") {
        output.textContent = rot13(text);
    } else {
        output.textContent = toHex(text);
    }
};

document.getElementById("dec-codec-btn").onclick = function () {
    let text = document.getElementById("dec-codec-input").value;
    let type = document.getElementById("dec-codec-type").value;
    let output = document.getElementById("dec-codec-output");

    if (type === "rot13") {
        output.textContent = rot13(text);
    } else {
        output.textContent = fromHex(text.replace(/ /g, ""));
    }
};



document.getElementById("enc-zlib-btn").onclick = async function () {
    let text = document.getElementById("enc-zlib-input").value;

    
    let bytes = new TextEncoder().encode(text);
    let stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"));
    let compressed = new Uint8Array(await new Response(stream).arrayBuffer());

    
    let binary = "";
    for (let i = 0; i < compressed.length; i++) {
        binary += String.fromCharCode(compressed[i]);
    }
    document.getElementById("enc-zlib-output").textContent = btoa(binary);
};

document.getElementById("dec-zlib-btn").onclick = async function () {
    let text = document.getElementById("dec-zlib-input").value;
    let output = document.getElementById("dec-zlib-output");

    try {
        // Base64 text -> bytes
        let binary = atob(text.trim());
        let bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }

        let stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
        output.textContent = await new Response(stream).text();
    } catch (error) {
        output.textContent = "Could not decrypt. Was this made with Zlib?";
    }
};
