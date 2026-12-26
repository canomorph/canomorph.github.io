"""
Kaynak içerik (content/source.json, Türkçe) -> tüm diller için otomatik çeviri.

- Model: facebook/m2m100_418M (MIT lisanslı, açık kaynak, 100 dili destekler).
- Yalnızca henüz çevrilmemiş veya kaynakta değişmiş metinler çevrilir.
- Sonuç: content/i18n/<dil>.json  ->  { "Türkçe metin": "çeviri" }
"""
import json, re, pathlib, sys
from transformers import M2M100ForConditionalGeneration, M2M100Tokenizer

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
MODEL = "facebook/m2m100_418M"

# Çevrilmemesi gereken marka, sürüm ve kısaltmalar
PROTECTED = ["CanoMind", "CanoLang", "CanoAudio", "Otoparcam", "Canomorph", "GitHub",
             "GreasyFork", "YÖKDİL", "YDS", "YDT", "Tauri", "TypeScript", "macOS", "Windows",
             "Linux", "KVKK", "MIT", "Canomorph Creative", "userscript", "Userscript"]


def collect_strings(src):
    """Çevrilecek tüm metinleri topla."""
    out = set()
    for v in src["ui"].values():
        out.add(v)
    for p in src["products"]:
        out.update([p["name"], p["tag"], p["desc"]])
    for n in src["news"]:
        out.update([n["title"], n["text"]])
    for a in src.get("testApps", []):
        out.update([a["description"]])
        out.update(a["steps"])
        out.update(a.get("features", []))
    return sorted(s for s in out if s and s.strip())


def protect(text):
    """Korunan terimleri yer tutucuya çevir."""
    terms = []
    for i, term in enumerate(PROTECTED):
        pattern = re.compile(re.escape(term))
        if pattern.search(text):
            text = pattern.sub(f"[[{i}]]", text)
            terms.append(term)
    return text, terms


def restore(text, terms_all):
    def repl(m):
        idx = int(m.group(1))
        return PROTECTED[idx] if idx < len(PROTECTED) else m.group(0)
    return re.sub(r"\[\[\s*(\d+)\s*\]\]", repl, text)


def main():
    src = json.loads((CONTENT / "source.json").read_text(encoding="utf-8"))
    langs = [l["code"] for l in json.loads((CONTENT / "languages.json").read_text(encoding="utf-8"))]
    source_lang = src["source_lang"]
    strings = collect_strings(src)

    targets = []
    for code in langs:
        if code == source_lang:
            continue
        path = CONTENT / "i18n" / f"{code}.json"
        existing = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
        missing = [s for s in strings if s not in existing]
        # Artık kaynakta olmayan eski metinleri temizle
        pruned = {k: v for k, v in existing.items() if k in strings}
        targets.append((code, path, pruned, missing))

    todo = sum(len(t[3]) for t in targets)
    print(f"Çevrilecek metin: {todo}")
    if todo == 0:
        for code, path, pruned, _ in targets:
            path.write_text(json.dumps(pruned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return

    tok = M2M100Tokenizer.from_pretrained(MODEL)
    model = M2M100ForConditionalGeneration.from_pretrained(MODEL)
    model.eval()
    tok.src_lang = source_lang

    for code, path, pruned, missing in targets:
        if not missing:
            path.write_text(json.dumps(pruned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            continue
        print(f"-> {code}: {len(missing)} metin")
        for i in range(0, len(missing), 8):
            batch = missing[i:i + 8]
            prot = [protect(s)[0] for s in batch]
            enc = tok(prot, return_tensors="pt", padding=True)
            out = model.generate(**enc, forced_bos_token_id=tok.get_lang_id(code),
                                 num_beams=4, max_new_tokens=256)
            for original, translated in zip(batch, tok.batch_decode(out, skip_special_tokens=True)):
                pruned[original] = restore(translated, PROTECTED)
        path.write_text(json.dumps(pruned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Tamamlandı.")


if __name__ == "__main__":
    sys.exit(main())
