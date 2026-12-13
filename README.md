# Tatlı Lezzetler

Evde kolayca hazırlanabilecek tatlı tariflerini bir araya getiren, kullanıcıların kendi tariflerini de ekleyebileceği bir web sitesi. BLM2537 Ağ Tabanlı Programlamaya Giriş dersi dönem projesidir.

## Özellikler

**Şu an çalışanlar**
- Ana sayfada günün tatlısı ve tarifi
- Tarifleri görsel, malzemeler, yapılış, zorluk ve süre ile gösteren tablo
- Malzeme ölçü karşılıkları tablosu
- Tarif ekleme formu
- Tüm sayfalarda ortak menü

**Planlananlar**
- JavaScript ile form doğrulama
- Tariflerin tarayıcıda (localStorage) saklanması, listelenmesi, güncellenmesi ve silinmesi
- Tarifleri zorluğa göre filtreleme veya isme göre arama
- Mobil cihazlarda düzgün görünüm

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Tanıtım ve günün tatlısı |
| Tarif Listesi | `tarifler.html` | Görselli tarif tablosu |
| Tarif Ekle | `tarif-ekle.html` | Tarif ekleme formu |
| Ölçü Karşılıkları | `olculer.html` | Ölçü tablosu |
| Hakkımda | `hakkimda.html` | Sitenin amacı ve hazırlayan |

## Kullanılan teknolojiler
- HTML5
- CSS3
- JavaScript (planlanan)
- localStorage (planlanan)

## Nasıl çalıştırılır
1. Depoyu indirin (**Code > Download ZIP**) ya da `git clone` ile klonlayın.
2. Proje klasörünü VS Code ile açın.
3. VS Code'a **Live Server** eklentisini kurun.
4. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçeneğini seçin.

## Proje yapısı
```
├── index.html
├── tarifler.html
├── tarif-ekle.html
├── olculer.html
├── hakkimda.html
├── css/
│   └── stil.css
└── img/
```

## Haftalık ilerleme

| Hafta | Yapılanlar |
|---|---|
| 1 | HTML iskeleti, ortak menü, ana sayfa içeriği |
| 2 | 5 sayfa, site adı, tarif ve ölçü tabloları, tarif ekleme formu, CSS stilleri |
| 3 | Flexbox ile header ve menü, hover efekti, Hakkımda sayfası, ana sayfa düzeni, yeni tarifler |
| 4 | Medya sorgusu, tablo kapsayıcı, form stilleri, JavaScript giriş (form değerlerini okuma, mesaj gösterme) |
| 5 | JavaScript ile DOM: karanlık mod düğmesi (tüm sayfalarda), beğen düğmesi (ana sayfa), form gönderme olayı ve başarı mesajı, düğme stilleri |
| 6 | JavaScript ile form doğrulama (`novalidate`, boş alan, süre aralığı ve metin uzunluğu kontrolü), dinamik hata/başarı uyarı kutuları, geçerli tarif verisini nesne olarak `localStorage`'a kaydetme, form kartı düzeni ve tabloya yeni tarif ekleme |
| 7 | localStorage'daki tarifleri JavaScript ile Tarif Listesi tablosuna yazma, başlangıç için örnek tarifler, forma görsel adresi alanı |

## Haftalık videolar
[Google Drive klasörü](https://drive.google.com/drive/folders/1tbDeBUlAgZ8JO7g2k2HkX7BDX10PWXes?usp=sharing)

## Hazırlayan
Emine Karataş
