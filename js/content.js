/* ============================================================
   Treść portfolio. Edytuj tylko ten plik, potem odśwież stronę.

   YouTube: wklej zwykły link (watch, youtu.be albo shorts).
   Zdjęcia: wrzuć pliki do folderu assets/ i podaj ścieżkę.
   Nowy projekt: skopiuj cały blok { ... } i zmień pola.
   ============================================================ */

window.PORTFOLIO = {
  name: "MaciejH",
  handle: "SulidSanke",
  status: "Szukam pracy",
  tagline: "Narzędzia, łatki i sprzęt muzyczny.",
  about: [
    "Robię małe, konkretne rzeczy: aplikacje, poprawki do starego softu i instrumenty, które da się wziąć do ręki.",
    "Na itch.io jest GB Label Maker, na GitHubie PlayLink Patcher. Tutaj dokładam też prezentacje sprzętu i drobniejsze projekty."
  ],
  links: {
    itch: "https://sulidsanke.itch.io/",
    github: "https://github.com/SulidSanke",
    email: "maciejhopek91@gmail.com"
  },

  software: [
    {
      title: "GB Label Maker",
      kind: "Narzędzie · Windows i macOS",
      year: "2026",
      summary: "Darmowa aplikacja do projektowania etykiet na kartridże Game Boy. Wrzucasz grafikę, ustawiasz preset US / EU-PAL / Custom i eksportujesz PNG albo arkusz PDF do druku.",
      details: [
        "Szablon w prawdziwym rozmiarze etykiety GB, podgląd na żywo, warstwy tekstu i PNG.",
        "Pieczęcie, tekst na grzbiecie, zaokrąglone rogi i zapis projektu .gblabel.",
        "Arkusze PDF 300 DPI — kilka etykiet na jednej stronie A4."
      ],
      cover: "assets/gb-label-maker.png",
      photos: [
        { src: "assets/gb-label-shot-1.png", alt: "GB Label Maker — podgląd etykiety" },
        { src: "assets/gb-label-shot-2.png", alt: "GB Label Maker — grafika, tekst i pieczęć" },
        { src: "assets/gb-label-shot-3.png", alt: "GB Label Maker — arkusze PDF" }
      ],
      youtube: "",
      links: [
        { label: "itch.io", href: "https://sulidsanke.itch.io/gb-label-maker" }
      ]
    },
    {
      title: "PlayLink Patcher",
      kind: "Open source · Android",
      year: "2026",
      summary: "Skrypt, który łata oryginalne aplikacje PlayLink, żeby znowu działały na aktualnym Androidzie. Telefon wraca do roli pada przy grach imprezowych na konsoli.",
      details: [
        "Działa na Twoich własnych APK — repozytorium nie rozprowadza plików Sony.",
        "Obsługuje m.in. That’s You!, Knowledge is Power, Hidden Agenda, Chimparty, Frantics i SingStar Mic.",
        "Windows i Linux. Na PS5 połączenie idzie po ręcznie wpisanym IP, w tej samej sieci Wi‑Fi."
      ],
      cover: "assets/playlink.svg",
      photos: [],
      youtube: "",
      links: [
        { label: "GitHub", href: "https://github.com/SulidSanke/PlayLink_Patch" }
      ]
    }
  ],

  hardware: [
    {
      title: "Entropy",
      kind: "Instrument · prototyp",
      year: "2026",
      summary: "De-syntezator: zamiast pilnować czystości dźwięku, ustawiasz jak szybko ma się rozpaść. Cztery enkodery RGB, suwak i ekran Nextion 7\".",
      details: [
        "Suwak THERMAL prowadzi sygnał od kryształu do pyłu.",
        "Enkodery: SPARK, CORRODE, DISSIPATE, SPACE.",
        "Teensy 4.1 + Audio Shield, enkodery z podświetleniem, zmotoryzowany suwak."
      ],
      cover: "",
      photos: [
        // { src: "assets/entropy-1.jpg", alt: "Panel Entropy" }
      ],
      youtube: "",
      links: []
    }
    // Kolejny sprzęt:
    // {
    //   title: "Nazwa urządzenia",
    //   kind: "Instrument",
    //   year: "2026",
    //   summary: "Krótki opis.",
    //   details: ["Co robi.", "Z czego jest zbudowane."],
    //   cover: "assets/urzadzenie.jpg",
    //   photos: [{ src: "assets/urzadzenie-1.jpg", alt: "Widok z przodu" }],
    //   youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    //   links: []
    // }
  ],

  extras: [
    // {
    //   title: "Drobny projekt",
    //   kind: "Inne",
    //   year: "2026",
    //   summary: "Jedno–dwa zdania.",
    //   details: [],
    //   cover: "assets/drobiazg.png",
    //   photos: [],
    //   youtube: "",
    //   links: [{ label: "Link", href: "https://" }]
    // }
  ]
};
