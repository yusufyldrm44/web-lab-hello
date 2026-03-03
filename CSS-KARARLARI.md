# CSS Kararları

## 1. Breakpoint Seçimi
1. 640px ve 1024px breakpoint'lerini seçtim çünkü bu değerler mobil, tablet ve masaüstü cihazların genel ekran genişliklerine karşılık geliyor. Tailwind CSS gibi popüler framework'lerin de benzer noktaları kullandığını gördüm ve mantıklı buldum.
2. 640px altında içerik tek sütuna düşüp navigasyon dikeye dönüyor, 640px üstünde hakkımda bölümü yan yana geçiyor, 1024px üstünde ise içerik 1200px ile sınırlanıp proje kartları 3 sütuna yayılıyor.

## 2. Layout Tercihleri
1. Header için Flexbox seçtim çünkü logo ve navigasyonu yan yana hizalamak, aralarında boşluk bırakmak gibi tek boyutlu işler Flexbox ile çok daha kolay yapılıyor.
2. Proje kartları için Grid seçtim çünkü kartları hem yatay hem dikey eksende düzenli bir ızgara içinde göstermek istiyordum. Grid'in iki boyutlu yapısı bu işe çok uygun.
3. auto-fit kullandım çünkü kartların mevcut alana göre otomatik sıralanmasını ve boşluk kaldığında genişlemesini istiyordum. auto-fill boş sütunlar bırakabiliyordu, auto-fit ise kartları alana yayıyor.

## 3. Design Tokens
1. Renk paletinde ana renk olarak koyu mavi (#1E3A8A) seçtim çünkü profesyonel ve güven veren bir his uyandırıyor. İkincil renk olarak daha açık mavi (#2563EB) hover efektleri için kullandım, böylece kontrast kaybolmuyor.
2. Spacing skalasını 4px'in katları şeklinde belirledim (4, 8, 16, 24, 32, 48, 64). Bu şekilde tasarımda tutarlı boşluklar oluyor ve her yerde aynı oranları kullanabiliyorum.
3. Fluid typography için clamp() fonksiyonunu kullandım. Minimum değeri mobilde okunabilir bir boyut, maksimum değeri masaüstünde rahat bir boyut olarak ayarladım. Ortadaki vw değeriyle yazı boyutu ekran genişliğine göre akıcı şekilde değişiyor, böylece media query yazmama gerek kalmıyor.

## 4. Responsive Stratejiler
1. Mobile-first yaklaşımını uyguladım yani önce mobil için temel stilleri yazdım, sonra min-width media query'leriyle büyük ekranlar için eklemeler yaptım. Bu şekilde mobil kullanıcılar gereksiz CSS yüklemek zorunda kalmıyor.
2. Breakpoint'lerde header dikeye/yataya dönüşüyor, about-content bölümü tek sütundan yan yana geçişe alıyor, section padding'leri büyüyor ve proje kartları 1 sütundan 3 sütuna çıkıyor.
3. Görselleri max-width: 100% ve height: auto ile responsive yaptım. Proje kartlarındaki görseller için object-fit: cover kullanarak farklı boyutlardaki resimlerin kartı bozmadan düzgün görünmesini sağladım.
