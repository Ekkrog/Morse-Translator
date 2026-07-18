/* Étape 1 — Découper le texte
Fonction getLatinCharacterList(texte) : transforme une chaîne en tableau de caractères.
→ "Hello, world" devient ["H","e","l","l","o",",", " ","w","o","r","l","d"] */

export const getLatinCharacterList = (texte) => {
    return texte.split("");
};

/* Étape 2 — Traduire un caractère
Utiliser le dictionnaire latinToMorse (annexe 1, lettres majuscules uniquement).
Fonction translateLatinCharacter(caractère) : renvoie le code morse correspondant.
→ "A" devient ".-"

Annexe 1 */
export const translateLatinCharacter = (caractere) => {
    if (caractere === " ") {
        return "/";
    }

    const latinToMorse = {
        A: ".-",
        B: "-...",
        C: "-.-.",
        D: "-..",
        E: ".",
        F: "..-.",
        G: "--.",
        H: "....",
        I: "..",
        J: ".---",
        K: "-.-",
        L: ".-..",
        M: "--",
        N: "-.",
        O: "---",
        P: ".--.",
        Q: "--.-",
        R: ".-.",
        S: "...",
        T: "-",
        U: "..-",
        V: "...-",
        W: ".--",
        X: "-..-",
        Y: "-.--",
        Z: "--..",
    };

    const morse = latinToMorse[caractere.toUpperCase()];

    if (morse === undefined) {
        return "?";
    }

    return morse;
};

/* Étape 3 — Encoder un texte complet
Fonction encode(texte) : combine les étapes 1 et 2 pour convertir tout un texte en morse.
⚠️ Il faut penser à mettre les caractères en majuscules avant de les chercher dans le dictionnaire (puisque le dictionnaire n'a que des majuscules). */

export const encode = (texte) => {
    const caracteres = getLatinCharacterList(texte);

    const code = caracteres.map((caractere) =>
        translateLatinCharacter(caractere.toUpperCase()),
    );

    return code.join(" ");
};

/*
Étape 4 — Décoder du morse vers du texte
Utiliser le dictionnaire inversé morseToLatin (annexe 2).
Convention : les lettres sont séparées par un espace, les mots par un /.

getMorseCharacterList(morse) : découpe une chaîne morse en tableau de symboles morse (en tenant compte des espaces et des /)
translateMorseCharacter(code) : traduit un code morse en lettre latine
decode(morse) : combine les deux pour reconvertir tout le morse en texte*/

export const getMorseCharacterList = (morse) => {
    return morse.split(" ");
}

export const translateMorseCharacter = (code) => {

    if (code === "?") {
        return ","
    }

    if (code === "/") {
        return " "
    }

    const morseToLatin = {
        "-": "T",
        "--": "M",
        "---": "O",
        "--.": "G",
        "--.-": "Q",
        "--..": "Z",
        "-.": "N",
        "-.-": "K",
        "-.--": "Y",
        "-.-.": "C",
        "-..": "D",
        "-..-": "X",
        "-...": "B",
        ".": "E",
        ".-": "A",
        ".--": "W",
        ".---": "J",
        ".--.": "P",
        ".-.": "R",
        ".-..": "L",
        "..": "I",
        "..-": "U",
        "..-.": "F",
        "...": "S",
        "...-": "V",
        "....": "H",
    };
    const latin = morseToLatin[code]
    
    if (latin === undefined) {
        throw new Error(`"${code}" non reconnu`)
    }

    return latin.toLowerCase()
};

export const decode = (morse) => {
    const converti = getMorseCharacterList(morse)
    .map(translateMorseCharacter)
    .join("")

    return converti.charAt(0).toUpperCase() + converti.slice(1)
}

