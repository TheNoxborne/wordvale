# getwordvale.com (Codex için)

Bu depo Wordvale uygulamasının canlı sitesidir (GitHub Pages, alan adı Cloudflare'de). Push edilen her değişiklik birkaç dakikada yayına çıkar; bu yüzden sayfa değişikliklerini yayınlamadan önce sahibin (Emre Özbaş) onayını al.

Projenin tam devir teslim raporu uygulama deposunda: `TheNoxborne/wordvale-app` → `AGENTS.md`. Önce onu oku.

Sayfalar:
- `index.html`: tanıtım sayfası.
- `seviye-testi/`: web seviye testi; 5 harfli kod üretir, uygulamada girilince seviye ve plan açılır. Uygulamalar yayına çıkınca içindeki `APPSTORE` ve `PLAY` bağlantıları doldurulacak.
- 30 Aralık 2026: Seviye testi sonuç ekranına yeni abonelere ilk dönem iPhone kampanya kodları ve App Store bağlantısı yerel taslak olarak eklendi. Siteye push edilmedi. Android teklifleri taslak ve Android kampanya akışı henüz gerçek cihazda doğrulanmadı; hazır olmadan Android için indirim sözü verme. Siteyi yayınlamadan önce sahibin onayını al; iOS kod girişi mevcut canlı sürümde yok, 1.0.2'nin yayın durumunu doğrula.
- `gizlilik.html`: KVKK aydınlatma metni. Uygulama yeni veri toplarsa bu sayfayı, Play veri güvenliğini ve App Store gizlilik etiketini birlikte güncelle.
- `kullanim-kosullari.html`: satıcı bilgisi (`#satici`), fiyatlar, otomatik yenileme, cayma (`#cayma`), iade ve şikâyet.
- 30 Aralık 2026: Sahip Google Play'deki yasal adresin kullanımını ve adresle cayma metnindeki güncellemenin yayına alınmasını onayladı. Cayma ve ön bilgilendirme metninin hukuki yeterliliği ayrıca kontrol edilmeli.
- `hesap-silme.html`: Play'in istediği hesap silme sayfası.
- `destek.html`, `404.html`, `app-ads.txt` (AdMob), `CNAME`, `robots.txt`, `sitemap.xml`.
- `play/`: mağaza görselleri. `ios-6.9-*.png` ve `ios-6.3-*.png` App Store yüklemesi için geçici kondu; kaldırılabilir.

Uygulama deposundaki `site/` klasörü eski bir kopyadır; değişiklikleri burada yap.
