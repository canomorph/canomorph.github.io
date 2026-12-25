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

## Test başvuru formu kurulumu (Web3Forms)

Başvuru formu gönderileri ücretsiz olarak `canomorph@outlook.com` adresine iletilir.

1. https://web3forms.com adresine gidin ve **canomorph@outlook.com** adresiyle ücretsiz kaydolun.
2. Size e-postayla bir **Access Key** gelecek (veya panelde görünecek).
3. Anahtarı `content/source.json` dosyasında `forms.access_key` alanına yazın, kaydedip yükleyin.

Notlar:
- Access Key herkese açık olabilir; gizli bir şifre değildir. Yalnızca bu forma gönderim için kullanılır.
- Formda gizli alan (honeypot) ile basit bot koruması ve KVKK onay kutusu bulunur.
- Ücretsiz planın aylık gönderim limiti vardır, güncel koşulları web3forms.com üzerinden kontrol edin.
- Anahtar boş bırakılırsa form, ziyaretçinin e-posta uygulamasında hazır bir taslak açar.
