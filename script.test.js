import { describe, it, expect } from "vitest"
import { getLatinCharacterList, translateLatinCharacter, encode, getMorseCharacterList, translateMorseCharacter, decode} from "./script.js"

describe("getLatinCharacterList", () => {
    it("chaine texte", () => {
        expect(getLatinCharacterList("Hello, world")).toEqual(["H","e","l","l","o",",", " ","w","o","r","l","d"])
    })
})


describe("translateLatinCharacter", () => {
 it("conversion caractere", () => {
    expect(translateLatinCharacter("A")).toBe(".-")
 })
})

describe("encodage", () => {
    it("convertit texte en morse", () => {
        expect(encodage("Hello, world")).toBe(".... . .-.. .-.. --- ? / .-- --- .-. .-.. -..")
    })
})

describe("getMorseCharacterList", () => {
    it("decoupe une chaine de morse ", () => {
        expect(getMorseCharacterList(".... . .-.. .-.. --- ?")).toEqual(["....", ".", ".-..", ".-..", "---", "?"])
    })
})

describe("translateMorseCharacter", () => {
    it("decode un caractère morse vers latin", () => {
        expect(translateMorseCharacter("....")).toBe("h");
        expect(translateMorseCharacter(".")).toBe("e");
        expect(translateMorseCharacter(".-..")).toBe("l");
        expect(translateMorseCharacter("---")).toBe("o");
        expect(translateMorseCharacter("?")).toBe(",");
    })
})

describe("decode", () => {
    it("decode une chaîne morse complète en texte", () => {
        expect(decode(".... . .-.. .-.. --- ? / .-- --- .-. .-.. -..")).toBe("Hello, world");
    })
})