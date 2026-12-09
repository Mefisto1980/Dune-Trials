# 🌍 Dune 2d20 Mod - System Komplikacji i Sukcesów

> Zaawansowany moduł rozszerzający możliwości systemu Dune: Adventures in the Imperium dla Foundry VTT

## 📋 Spis Treści

- [Funkcjonalności](#funkcjonalności)
- [Szybki Start](#szybki-start)
- [Instalacja](#instalacja)
- [Użytkownik](#dla-graczy)
- [Programista](#dla-programistów)
- [FAQ](#faq)
- [Pomoc](#pomoc)

---

## ✨ Funkcjonalności

### 1. 🎲 **System Sukcesów w Rzutach**

Zaawansowany system rzutów z możliwością:
- ✅ Określania wymaganych sukcesów przed testem
- ✅ Automatycznego obliczania wyniku
- ✅ Wyświetlania wyniku na czacie z informacją o powodzeniu/porażce
- ✅ Obsługi komplikacji w rzucie

**Przykład**: "Potrzebuję 3 sukcesów na 6 kościach d20"

### 2. 🔥 **System Komplikacji**

Nowy typ przedmiotu umożliwiający:
- ✅ Tworzenie kart komplikacji
- ✅ Zarządzanie wagą (Drobna/Średnia/Poważna)
- ✅ Opisywanie wyzwalaczy i sposobów rozwiązania
- ✅ Dodawanie komplikacji do NPC
- ✅ Przeciąganie z kompendium (Drag & Drop)
- ✅ Wyświetlanie na czacie z pięknym formatowaniem

**Przykład**: "Obsesja - Antagonista obsesjonuje się celem"

### 3. 👤 **Karty NPC z Komplikacjami**

Rozszerzone karty NPC z:
- ✅ Obsługą komplikacji jako Items
- ✅ Interfejsem do dodawania nowych komplikacji
- ✅ Wyświetlaniem listy komplikacji
- ✅ Zarządzaniem komplikacjami (edycja, usuwanie)
- ✅ Wysyłaniem komplikacji na chat dla graczy

**Przykład**: NPC o 3 komplikacjach - Lęk, Dług, Zdrada

---

## 🚀 Szybki Start

### Dla graczy:

1. **Otwórz panel kontrolny sceny** (dolny lewy róg)
2. **Kliknij ⭐ SuccessRoller** aby rzucić test z sukcesami
3. **Albo zobacz komplikacje NPC** w sekcji Items

### Dla GM:

1. **Utwórz NPC** (New Actor → Non-Player Character)
2. **Dodaj komplikacje** (Przycisk "+ Dodaj Komplikację")
3. **Wyślij na chat** (Przycisk "Chat" na karcie komplikacji)

---

## 📦 Instalacja

### Wymagania
- Foundry VTT 13.0+
- System Dune: Adventures in the Imperium v14.0+

### Opcja 1: Instalacja całkowita (ZALECANE)

```bash
# 1. Skopiuj cały folder
cp -r foundryvtt-dune-system/* [FOUNDRY_DATA]/systems/dune/

# 2. Przeładuj Foundry VTT (F5)
# 3. Gotowe!
```

### Opcja 2: Aktualizacja istniejącego systemu

```bash
# Skopiuj tylko zmienione pliki:
# - modules/dice/success-roll.js (NOWY)
# - modules/item/complication.js (NOWY)
# - modules/item/sheets/complication.js (NOWY)
# - modules/actor/npc.js (NOWY)
# - modules/dune.mjs (ZMIENIONY)
# - template.json (ZMIENIONY)
# - lang/pl.json (ZMIENIONY)
# - lang/en.json (ZMIENIONY)
# - styles/complications.css (NOWY)
# - system.json (ZMIENIONY)
```

**Pełne instrukcje**: 📖 [INSTALACJA.md](INSTALACJA.md)

---

## 👥 Dla Graczy

### Jak wykonać rzut z sukcesami?

```
1. Otwórz panel kontrolny → ⭐ SuccessRoller
2. Ustaw:
   - Pula Kości: 6
   - Próg Sukcesu: 15
   - Próg Biegłości: 1
   - Wymagane Sukcesy: 3  ← TU JEST MAGIA!
   - Komplikacje od: 20
3. Kliknij Roll
4. Wynik pojawi się na czacie z informacją:
   - ✅ POWODZENIE (jeśli ≥ 3 sukcesy)
   - ❌ PORAŻKA (jeśli < 3 sukcesy)
```

### Jak czytać kartę komplikacji?

```
┌─ ZADRAŻNIENIE ─────────── [ŚREDNIA] ─┐
│                                       │
│ Postać jest zawsze zagniewana o     │
│ swoją przeszłość                    │
│                                       │
│ 🔔 WYZWALACZE:                        │
│   • Wspomnienie dawnych czasów      │
│   • Spotykanie byłych przyjaciół    │
│                                       │
│ ✅ ROZWIĄZANIE:                      │
│   Postać musi pogodzić się ze       │
│   swoją przeszłością                │
└───────────────────────────────────────┘
```

**Pełny przewodnik**: 📖 [PRZEWODNIK.md](PRZEWODNIK.md)

---

## 💻 Dla Programistów

### Architektura

```
Klasy:
├── DuneSuccessRoll
│   ├── ui() - Dialog
│   ├── performSuccessTest() - Logika
│   └── sendToChat() - Wyświetlanie
├── DuneComplication (Item)
│   ├── sendToChat() - Wyświetl na chat
│   └── editComplication() - Edycja
└── DuneNPC (Actor)
    ├── addComplication() - Dodaj nową
    ├── showComplications() - Pokaż listę
    └── migrate() - Migracja danych

Templates:
├── complication.hbs - Sheet edycji

Stylizacja:
└── complications.css - 650 linii CSS
```

### API

```javascript
// Otwórz Success Roller
game.dune.DuneSuccessRoll.ui();

// Wykonaj test programowo
game.dune.DuneSuccessRoll.performSuccessTest(5, 15, 1, 2, 20);

// Zarządzaj komplikacjami NPC
const npc = game.actors.getName("NPC Name");
game.dune.DuneNPC.addComplication(npc);
game.dune.DuneNPC.showComplications(npc);
```

### Struktura Danych

```javascript
// Complication Item
{
  type: "complication",
  name: "Zadrażnienie",
  system: {
    severity: "moderate", // minor | moderate | major
    description: "Postać jest zawsze zagniewana...",
    resolution: "Postać musi pogodzić się...",
    triggers: [
      "Wspomnienie dawnych czasów",
      "Spotykanie byłych przyjaciół"
    ]
  }
}

// NPC z komplikacjami
{
  type: "Non-Player Character",
  items: [
    // Items type "complication"
  ]
}
```

**Dokumentacja techniczna**: 📖 [README_MODUL.md](README_MODUL.md)

---

## 📊 Struktura Plików

```
Dune_2d20_mod/
├── 📁 foundryvtt-dune-system/      (System Foundry)
│   ├── modules/
│   │   ├── dice/success-roll.js    ✨ NOWY
│   │   ├── item/
│   │   │   ├── complication.js     ✨ NOWY
│   │   │   └── sheets/
│   │   │       └── complication.js ✨ NOWY
│   │   ├── actor/npc.js            ✨ NOWY
│   │   └── dune.mjs                📝 ZMIENIONY
│   ├── templates/items/
│   │   └── complication.hbs        ✨ NOWY
│   ├── styles/
│   │   └── complications.css       ✨ NOWY
│   ├── lang/
│   │   ├── pl.json                 📝 ZMIENIONY
│   │   └── en.json                 📝 ZMIENIONY
│   ├── template.json               📝 ZMIENIONY
│   └── system.json                 📝 ZMIENIONY
├── 📄 PRZEWODNIK.md                (Dla Graczy)
├── 📄 README_MODUL.md              (Dla Programistów)
├── 📄 INSTALACJA.md                (Instrukcja Instalacji)
├── 📄 ZMIANY.md                    (Podsumowanie Zmian)
└── 📄 README.md                    (TEN PLIK)
```

---

## ❓ FAQ

### P: Czy jest kompatybilny z wersją X Foundry?
**O**: Testowany na Foundry 14.x. Powinien działać na 13.x i wyższych.

### P: Czy mogę używać tylko Success Roller bez Komplikacji?
**O**: Tak! Każdy moduł działa niezależnie.

### P: Czy mogę dodać własne rodzaje komplikacji?
**O**: Tak! Edytuj `lang/pl.json` i `complication.js`.

### P: Jak mogę ulepszyć stylesheet?
**O**: Edytuj `styles/complications.css`.

### P: Czy jest API do programowego tworzenia komplikacji?
**O**: Tak! Poczytaj [README_MODUL.md](README_MODUL.md).

**Pełne FAQ**: 📖 [PRZEWODNIK.md](PRZEWODNIK.md#faq)

---

## 🐛 Błędy i Wsparcie

### Znane problemy:
- Drag & Drop może nie działać na starszych przeglądarkach
- Socket.io testowany tylko w single-player

### Rozwiązywanie problemów:
1. **Sprawdź konsolę** (F12 → Console)
2. **Przeładuj** (Ctrl+Shift+R)
3. **Wyłącz i włącz moduł**
4. Poczytaj [INSTALACJA.md](INSTALACJA.md#rozwiązywanie-problemów)

### Raporty błędów:
1. Sprawdź konsolę przeglądarki
2. Zbierz komunikaty błędów
3. Sprawdź czy problem istnieje w README

---

## 📈 Historia Zmian

### v1.0.0 (2026-12-09) - Inicjalna Release
- ✅ System Success Roller
- ✅ System Komplikacji
- ✅ Zarządzanie NPC
- ✅ Tłumaczenia (PL, EN)
- ✅ Dokumentacja

**Pełne zmiany**: 📖 [ZMIANY.md](ZMIANY.md)

---

## 🎓 Poradniki

### Poradnik: Rzeczywisty Test
1. Wykonaj rzut 6d20
2. Chcesz 3 sukcesy
3. Ustaw Success Roller
4. Wynik: POWODZENIE/PORAŻKA

### Poradnik: Antagonista z Komplikacjami
1. Utwórz NPC
2. Dodaj 2-3 komplikacje
3. Wyślij na chat gdy się ujawnią
4. Gracze mogą manipulować

### Poradnik: Kompendium Komplikacji
1. Utwórz nowe kompendium
2. Dodaj komplikacje jako Items
3. Przeciągaj do NPC
4. Wszyscy mogą korzystać

**Więcej poradników**: 📖 [PRZEWODNIK.md](PRZEWODNIK.md#poradniki)

---

## 🤝 Współpraca

Zapraszam do:
- Raportowania błędów
- Sugerowania ulepszeń
- Dodawania nowych funkcjonalności
- Tłumaczenia na inne języki

---

## 📜 Licencja

Patrz plik `LICENSE` w głównym folderze systemu Dune.

---

## 🙏 Podziękowania

- **Modiphius Entertainment** - Za system Dune 2d20
- **Foundry VTT Community** - Za wsparcie
- **Użytkownicy** - Za testy i feedback

---

## 📚 Dokumentacja

| Plik | Dla Kogo | Zawartość |
|------|----------|-----------|
| [PRZEWODNIK.md](PRZEWODNIK.md) | Graczy | Użytkownik, poradniki, FAQ |
| [README_MODUL.md](README_MODUL.md) | Programistów | API, struktura, architektura |
| [INSTALACJA.md](INSTALACJA.md) | Administratorów | Setup, troubleshooting |
| [ZMIANY.md](ZMIANY.md) | Wszystkich | Historia zmian, statistyka |

---

## 🎯 Cel Projektu

Celem tego modułu jest:
1. **Uprościć** wykonywanie testów z sukcesami
2. **Wzbogacić** opisy antagonistów komplikacjami
3. **Ułatwić** zarządzanie kampanią GM-owi
4. **Zwiększyć** immersję graczy

---

## 🔗 Linki

- [Foundry VTT](https://foundryvtt.com/)
- [Dune 2d20 Repository](https://gitlab.com/fvtt-modiphius/foundryvtt-dune-system)
- [Modiphius Entertainment](https://www.modiphius.net/)

---

## 📞 Kontakt

**Pytania?** Sprawdź dokumentację:
1. 📖 Odpowiednia sekcja w PRZEWODNIK.md
2. 🔧 Instrukcje w INSTALACJA.md
3. 💻 Kod w README_MODUL.md

---

<div align="center">

**Dune 2d20 Mod v1.0.0**

Stworzone dla Foundry VTT

✨ Niech Spice popłynie! ✨

</div>

---

**Ostatnia aktualizacja**: Grudzień 2026
**Wersja**: 1.0.0
**Status**: ✅ Produkcja
