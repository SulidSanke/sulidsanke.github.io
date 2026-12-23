# Portfolio MaciejH

Prosta strona statyczna: HTML, CSS i jeden plik z treścią. Da się ją otworzyć lokalnie albo wrzucić na GitHub Pages.

## Podgląd

W folderze `www`:

```bash
python -m http.server 8080
```

Potem wejdź na [http://localhost:8080](http://localhost:8080).

## Co edytować

Wszystkie teksty, linki, zdjęcia i filmy są w [`js/content.js`](js/content.js).

### Film z YouTube

Wklej zwykły adres w polu `youtube`:

```js
youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
```

Działają też `https://youtu.be/...` i `https://www.youtube.com/shorts/...`.

### Zdjęcia

1. Wrzuć plik do `assets/`.
2. Dopisz go w projekcie:

```js
cover: "assets/entropy.jpg",
photos: [
  { src: "assets/entropy-1.jpg", alt: "Panel z przodu" }
]
```

### Nowy projekt

Skopiuj blok `{ ... }` w `software`, `hardware` albo `extras`. Sekcja **Drobne rzeczy** pokazuje się sama, gdy `extras` ma choć jeden wpis.

### Kontakt

Mail kontaktowy jest w `links.email`.
