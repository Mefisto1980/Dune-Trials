# Dune 2d20 System - Moduł Rozszerzeń

## Funkcjonalności

Ten moduł dodaje trzy główne funkcjonalności do systemu Dune 2d20 w Foundry VTT:

### 1. 🎲 System Sukcesów w Rzutach

Nowa funkcjonalność pozwala na:
- Określenie wymaganych sukcesów przed rzutem
- Automatyczne obliczanie wyniku
- Wyświetlenie wyniku na czacie z informacją powodzenie/porażka
- Obsługę komplikacji w rzucie

**Dostęp**: Panel kontrolny sceny → Przycisk ⭐ SuccessRoller

### 2. 🔥 System Komplikacji

Nowy typ przedmiotu pozwalający na:
- Tworzenie kart komplikacji z opisem
- Przypisywanie komplikacji do NPC
- Przeciąganie komplikacji z kompendium
- Zarządzanie wagą komplikacji (Drobna/Średnia/Poważna)
- Dodawanie wyzwalaczy i sposobów rozwiązania

**Dostęp**: Karty NPC → Sekcja Items → Nowy Item typu "Complication"

### 3. 👤 Karty NPC z Komplikacjami

Rozszerzone karty NPC z:
- Obsługą komplikacji jako Items
- Możliwością dodawania nowych komplikacji
- Wyświetlaniem list komplikacji
- Wysyłaniem komplikacji na chat

**Dostęp**: Create Actor → Non-Player Character → Przycisk "+ Dodaj Komplikację"

---

## Instalacja

### Wymagania
- Foundry VTT 13+
- System Dune: Adventures in the Imperium v14.0+

### Kroki instalacji

1. **Skopiuj zawartość folderu** `foundryvtt-dune-system` do:
   ```
   Data/systems/dune/
   ```

2. **Zaktualizuj wszystkie pliki:**
   - Wszystkie pliki zostały zmienione, zastąp całą zawartość folderu

3. **Przeładuj grę** (F5 lub pełny restart)

4. **Aktywuj moduł** (jeśli jest wymagany) w ustawieniach kampanii

---

## Pliki Modułu

```
modules/
├── dice/
│   ├── roll.js (oryginalny)
│   └── success-roll.js ⭐ NOWY
├── item/
│   ├── complication.js ⭐ NOWY
│   └── sheets/
│       └── complication.js ⭐ NOWY
├── actor/
│   ├── npc.js ⭐ NOWY
│   └── [inne pliki]
└── dune.mjs (ZAKTUALIZOWANY)

templates/
├── items/
│   └── complication.hbs ⭐ NOWY

lang/
├── pl.json (ZAKTUALIZOWANY)
└── en.json (ZAKTUALIZOWANY)

template.json (ZAKTUALIZOWANY)
```

---

## Instrukcje Użytkowania

### Success Roller (Rzuty z Sukcesami)

```
1. Otwórz panel kontrolny sceny (dolny lewy róg)
2. Kliknij ikonę ⭐ SuccessRoller
3. Wypełnij parametry:
   - Pula Kości: liczba d20
   - Próg Sukcesu: liczba wymagana do 1 sukcesu
   - Próg Biegłości: liczba wymagana do 2 sukcesów
   - Wymagane Sukcesy: próg zaliczenia testu
   - Komplikacje z: próg pojawienia się komplikacji
4. Kliknij Roll
5. Wynik pojawi się na czacie
```

### Komplikacje

Aktywny moduł udostępnia typ przedmiotu `dune-trials.complication`.
Można go utworzyć przyciskiem „Dodaj Komplikację” w zakładce Przedmioty
i zapisać w odblokowanym kompendium przedmiotów. Po wyłączeniu modułu
przedmioty tego typu nie będą dostępne do czasu jego ponownego włączenia.

Na karcie postaci sekcja „Komplikacje” pozwala utworzyć wpis przyciskiem „+”
albo przeciągnąć istniejącą kartę z przedmiotów lub kompendium. Kliknięcie
nazwy otwiera kartę, a ikona kosza usuwa ją z postaci po potwierdzeniu.

```
1. Otwórz kartę NPC
2. Sekcja "Items" → "Create Item"
3. Wybierz typ: "Complication"
4. Wypełnij:
   - Nazwa komplikacji
   - Powaga: Drobna/Średnia/Poważna
   - Opis: co to za komplikacja
   - Wyzwalacze: warunki, kiedy się pojawia
   - Rozwiązanie: jak się tego pozbyć
5. Wyślij na chat przyciskiem "Send to Chat"
```

---

## Opcje Zaawansowane

### Edycja Domyślnych Wartości

Plik: `modules/dice/success-roll.js`

Linia z `value=` w funkcji `ui()`:
```javascript
// Zmień tutaj domyślne wartości
<input type="number" value="5" required> <!-- Domyślnie 5 kości -->
<input type="number" value="15" required> <!-- Domyślnie próg 15 -->
```

### Dodawanie Nowych Opcji Komplikacji

Plik: `lang/pl.json` lub `en.json`

```json
"complication": {
  "severity": {
    "minor": "Drobna",
    "moderate": "Średnia",
    "major": "Poważna",
    "critical": "Krytyczna" // NOWA
  }
}
```

---

## Troubleshooting

### Problem: "Module not found"
**Rozwiązanie**: Upewnij się że ścieżka jest `/systems/dune/`

### Problem: Kompilacja JavaScript
**Rozwiązanie**: 
1. Sprawdź konsolę przeglądarki (F12)
2. Poszukaj błędów w zakładce "Console"
3. Przeładuj (Ctrl+Shift+R)

### Problem: Komplikacje nie pojawiają się
**Rozwiązanie**:
1. Sprawdź czy `template.json` ma wpis `"complication"`
2. Upewnij się że module są poprawnie zaimportowane w `dune.mjs`
3. Sprawdź konsolę przeglądarki na błędy

---

## Struktury Danych

### Success Roll (DuneSuccessRoll)

```javascript
class DuneSuccessRoll {
  static performSuccessTest(
    dicePool: number,      // Liczba kości d20
    targetNumber: number,  // Próg sukcesu
    focusValue: number,    // Próg biegłości
    requiredSuccesses: number, // Wymagane sukcesy
    complicationRange: number  // Próg komplikacji
  )
}
```

### Complication (DuneComplication)

```javascript
{
  type: "complication",
  name: string,
  system: {
    severity: "minor" | "moderate" | "major",
    description: string,
    resolution: string,
    triggers: string[]
  }
}
```

### NPC (DuneNPC)

```javascript
{
  type: "Non-Player Character",
  items: [
    // Może zawierać Item type "complication"
  ]
}
```

---

## API

### Wywoływanie Success Roller z kodu

```javascript
// Z konsoli przeglądarki
game.dune.DuneSuccessRoll.ui();

// Lub bezpośrednio test
game.dune.DuneSuccessRoll.performSuccessTest(5, 15, 1, 2, 20);
```

### Zarządzanie Komplikacjami NPC

```javascript
const npc = game.actors.getName("NPC Name");

// Dodaj komplikację
game.dune.DuneNPC.addComplication(npc);

// Pokaż wszystkie
game.dune.DuneNPC.showComplications(npc);

// Migruj stare komplikacje
game.dune.DuneNPC.migrate(npc);
```

---

## Kompatybilność

- **Foundry VTT**: 13.0 - 14.x
- **System Dune**: 14.0.2+
- **Przeglądarki**: Chrome, Firefox, Edge (najnowsze wersje)

---

## Licencja

Ten moduł jest rozszerzeniem systemu Dune 2d20 dla Foundry VTT.
Plik LICENSE znajduje się w głównym folderze systemu.

---

## Changelog

### v1.0.0 (2026-12-09)
- ✅ Inicjalna wersja
- ✅ System sukcesów w rzutach
- ✅ System komplikacji
- ✅ Karty NPC
- ✅ Tłumaczenia PL/EN

---

## Pytania i Wsparcie

Dokumentacja: Patrz plik `PRZEWODNIK.md`
Problemy: Sprawdź konsolę przeglądarki (F12)

---

**Ostatnia aktualizacja**: Grudzień 2026
**Wersja**: 1.0.0
