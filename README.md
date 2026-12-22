# Canomorph web sitesi

## İçerik nasıl değiştirilir?

Tüm içerik tek dosyada: `content/source.json` (Türkçe kaynak).

- **Duyuru ekleme:** `news` listesine yeni bir `{ "date", "title", "text" }` kaydı ekleyin.
- **Ürün ekleme:** `products` listesine kayıt ekleyin. `icon` için görsel yolu veya `emoji` kullanın.
- **Bağış linki:** `donation.url` alanına adresi yazın. Bağış bölümü otomatik görünür.

Dosyayı kaydedip GitHub'a yüklediğinizde "Otomatik çeviri" iş akışı yeni metinleri tüm dillere çevirir
ve `content/i18n/` klasörünü günceller. Kodlara dokunmanız gerekmez.

Çeviri, açık kaynaklı `facebook/m2m100_418M` modeliyle yapılır (MIT lisanslı). Markalar
(CanoMind, Otoparcam vb.) çevrilmez.

## Yerelde çeviri (isteğe bağlı)

    pip install -r scripts/requirements.txt
    python scripts/translate.py
