import { encode, decode } from "./script.js";
/*
Étape 5 — Interface graphique
Deux champs <input> (un pour le texte, un pour le morse) + des boutons pour déclencher encode() et decode(), et afficher le résultat. */

/**
 * Convertir texte vers code (Encode)
 */
document.addEventListener("DOMContentLoaded", () => {
    const toMorse = document.getElementById("toMorse");
    const texteInput = toMorse.querySelector(".texteInput");

    const btnEncode = document.createElement("button");
    btnEncode.textContent = "Convertir";
    toMorse.appendChild(btnEncode);

    const resultatMorse = document.createElement("p");
    toMorse.appendChild(resultatMorse);

    btnEncode.addEventListener("click", () => {
        const texte = texteInput.value;
        const codeMorse = encode(texte);
        resultatMorse.textContent = `Résultat : ${codeMorse}`;
    });

    /**
     * Convertir code vers texte (Decode)
     */
    const toTexte = document.getElementById("toTexte");
    const morseInput = toTexte.querySelector(".morseInput");

    const btnDecode = document.createElement("button");
    btnDecode.textContent = "Convertir";
    toTexte.appendChild(btnDecode);

    const resultatTexte = document.createElement("p");
    toTexte.appendChild(resultatTexte);

    btnDecode.addEventListener("click", () => {
        const morse = morseInput.value
        try {
            const traduction = decode(morse);
            resultatTexte.textContent = `Résultat : ${traduction}`;
        } catch (error) {
            resultatTexte.textContent = `Erreur : ${error.message}`;
        }
    });
});
