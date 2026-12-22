# SpaceTrack

Next.js App Router, TypeScript, Tailwind CSS və React Icons ilə hazırlanmış tələbə layihəsi. Məlumatlar simulyasiyadır. Şəkillər təqdim olunan dizaynlardan götürülüb.

## Quraşdırma

Layihə Node.js 24 ilə yoxlanılıb. Layihənin kök qovluğunda aşağıdakı əmrləri icra edin.

```bash
npm ci --legacy-peer-deps
npm run dev
```

[SpaceTrack](http://localhost:3000) səhifəsini açın. Production yoxlamasından əvvəl dev serverini dayandırın.

```bash
npm run lint
npm run build
npm run start
```

## Qısa demo

1. Ana səhifəni yeniləyin. Başlıq dərhal görünür. Missiyalar 2, astronavtlar 3, peyklər 4, telemetriya 6 saniyə sonra gəlir. Hər komponent öz sorğusunu başladır. Readings komponenti Promise nəticəsini React use() ilə oxuyur.
2. /missions səhifəsində Mars axtarın. Filtri və tarix sıralamasını dəyişin. View Details ilə missiyanı açın. Ekipaj, yeniliklər və əlaqəli missiyalar ayrıca yüklənir. /missions/999 ünvanında xəta səhifəsini yoxlayın.
3. /dashboard səhifəsində Telemetry keçidinə basın. Next.js aktiv missions və crew slotlarını saxlayır. Səhifəni yenilədikdə əvvəlki vəziyyət olmadığı üçün uyğun alt marşrutu olmayan slotlar default.tsx göstərir.
4. Overview ilə geri qayıdın. Simulate crew error düyməsini basın. Digər iki panel işləməyə davam edir. Try again ilə ekipajı bərpa edin.
5. Refresh mission cache düyməsi Server Action vasitəsilə updateTag("missions") çağırır. Lokal məlumat sabit olduğundan rəqəmlər eyni qalır. lib/space.ts daxilində kataloq saatlarla, astronavtlar günlərlə keşlənir. Telemetriya hər yeni sorğuda yenidən hesablanır.
