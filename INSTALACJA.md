# INSTRUKCJA INSTALACJI MODUŁU DUNE 2d20

## ⚡ SZYBKA INSTALACJA

### Krok 1: Przygotuj plik
```bash
# Wszystkie pliki są już gotowe w folderze:
# D:\OneDrive - MEDICSOFT\Pulpit\Dune_2d20_mod\foundryvtt-dune-system\
```

### Krok 2: Skopiuj do Foundry VTT
```bash
# Ścieżka do Twojej instalacji Foundry VTT:
# C:\Users\[TwojLogin]\AppData\Local\FoundryVTT\Data\systems\dune\

# LUB jeśli masz inną ścieżkę:
# [PATH_DO_FOUNDRY]\Data\systems\dune\
```

### Krok 3: Przeładuj grę
1. Otwórz Foundry VTT
2. Naciśnij F5 lub Ctrl+Shift+R (pełna przeładowanie)
3. Zaloguj się do kampanii

### Krok 4: Sprawdź instalację
1. Otwórz panel kontrolny sceny (dolny lewy róg)
2. Sprawdź czy pojawia się przycisk ⭐ **SuccessRoller**
3. Spróbuj stworzyć nowego NPC i dodać Item typu **"Complication"**

---

## 📁 STRUKTURA PROJEKTU

```
Dune_2d20_mod/
├── foundryvtt-dune-system/        ← CAŁY FOLDER SKOPIOWAĆ DO FOUNDRY
│   ├── modules/
│   │   ├── dice/
│   │   │   └── success-roll.js    ✅ NOWY
│   │   ├── item/
│   │   │   ├── complication.js    ✅ NOWY
│   │   │   └── sheets/
│   │   │       └── complication.js ✅ NOWY
│   │   ├── actor/
│   │   │   └── npc.js             ✅ NOWY
│   │   └── dune.mjs               📝 ZMIENIONY
│   ├── templates/
│   │   └── items/
│   │       └── complication.hbs   ✅ NOWY
│   ├── styles/
│   │   ├── dune.css               ✅ POPRZEDNI
│   │   └── complications.css      ✅ NOWY
│   ├── lang/
│   │   ├── en.json                📝 ZMIENIONY
│   │   └── pl.json                📝 ZMIENIONY
│   ├── template.json              📝 ZMIENIONY
│   ├── system.json                📝 ZMIENIONY
│   └── [pozostałe pliki...]
├── PRZEWODNIK.md                  ← Pełny przewodnik użytkownika
├── README_MODUL.md                ← Dokumentacja techniczna
└── INSTALACJA.md                  ← TEN PLIK
```

---

## 🔧 INSTALACJA RĘCZNA (JEŚLI POTRZEBNE)

Jeśli chcesz dodać tylko niektóre elementy:

### Opcja 1: Dodaj Success Roller do istniejącego systemu
```
1. Skopiuj plik: modules/dice/success-roll.js
2. W modules/dune.mjs dodaj:
   - import { DuneSuccessRoll } from "./dice/success-roll.js"
   - game.dune.DuneSuccessRoll = DuneSuccessRoll;
```

### Opcja 2: Dodaj system Komplikacji
```
1. Skopiuj pliki:
   - modules/item/complication.js
   - modules/item/sheets/complication.js
   - templates/items/complication.hbs
   - styles/complications.css
   
2. Zaktualizuj:
   - template.json (dodaj wpis "complication")
   - dune.mjs (zarejestruj ItemSheetDuneComplication)
   - lang/pl.json i en.json
   - system.json (dodaj CSS)
```

---

## ✅ LISTY KONTROLNE

### Po instalacji sprawdź:

- [ ] Folder `dune` istnieje w `Data/systems/`
- [ ] Plik `dune.mjs` zawiera import `DuneSuccessRoll`
- [ ] Plik `template.json` ma wpis typu `complication`
- [ ] Pliki tłumaczeń (`pl.json`, `en.json`) zawierają nowe kluczy
- [ ] Plik `system.json` zawiera `complications.css` w stylach
- [ ] Załadowały się bez błędów (sprawdź F12 → Console)

### Po zalogowaniu do kampanii:

- [ ] Przycisk ⭐ SuccessRoller pojawia się w pasku narzędzi
- [ ] Mogę kliknąć przycisk i otworzyć dialog
- [ ] Mogę stworzyć nowy NPC
- [ ] Mogę dodać Item typu "Complication" do NPC
- [ ] Mogę edytować komplikację
- [ ] Mogę wysłać komplikację na chat

---

## 🐛 ROZWIĄZYWANIE PROBLEMÓW

### Problem: "Module not found" w konsoli

**Przyczyna**: Zły import ścieżki
**Rozwiązanie**:
```
1. Sprawdź konsolę (F12)
2. Poszukaj błędu "Cannot find module..."
3. Upewnij się że ścieżka w imporcie to `./dice/success-roll.js` (wzglądem)
```

### Problem: Przycisk SuccessRoller nie pojawia się

**Przyczyna**: Moduł nie załadował się
**Rozwiązanie**:
```
1. Wyłącz i włącz moduł systemu
2. F5 aby przeładować
3. Sprawdzić czy nie ma błędów w dune.mjs
4. Upewnij się że grasz jako GM
```

### Problem: Nie mogę dodać Complication

**Przyczyna**: template.json nie ma wpisu
**Rozwiązanie**:
```json
// W template.json dodaj:
"complication": {
  "severity": "moderate",
  "description": "",
  "resolution": "",
  "triggers": []
}
```

### Problem: Błąd "Cannot read property 'sendToChat'"

**Przyczyna**: Klasa DuneComplication nie załadowała się
**Rozwiązanie**:
```
1. Sprawdź czy Item jest typu "complication"
2. Upewnij się że complication.js jest zaimportowany
3. Przeładuj (Ctrl+Shift+R)
```

### Problem: Styl się nie ładuje

**Przyczyna**: CSS nie dodany do system.json
**Rozwiązanie**:
```json
// W system.json styles:
"styles": [
  "styles/dune.css",
  "styles/complications.css"
]
```

---

## 📞 DEBUG

### Jeśli nic nie działa:

1. **Otwórz konsolę** (F12)
2. **Wklej kod:**
```javascript
// Sprawdzić czy DuneSuccessRoll załadował się
console.log(game.dune.DuneSuccessRoll);

// Sprawdzić czy masz dostęp do metod
console.log(typeof game.dune.DuneSuccessRoll.ui);

// Sprawdzić czy typ complication istnieje
console.log(game.items.types);
```

3. **Sprawdzić logi przeglądarki:**
   - Zakładka "Console" → Czerwone błędy
   - Zakładka "Network" → Sprawdzić czy pliki się ładują

---

## 🎯 TESTY FUNKCJONALNOŚCI

### Test 1: Success Roller
```
1. Otwórz panel kontrolny
2. Kliknij ⭐ SuccessRoller
3. Powinna otworzyć się forma
4. Wypełnij wartości
5. Kliknij Roll
6. Na czacie powinna pojawić się karta z wynikiem
```

### Test 2: Complication
```
1. Utwórz nowego aktora "Non-Player Character"
2. Otwórz kartę
3. W sekcji Items kliknij "Create Item"
4. Wybierz typ "Complication"
5. Wypełnij dane
6. Kliknij "Send to Chat"
7. Na czacie powinna pojawić się karta komplikacji
```

### Test 3: Drag & Drop Komplikacji
```
1. Otwórz dwa okna: Kompendium i kartę NPC
2. W Kompendium znajdź komplikację
3. Przeciągnij do sekcji Items na karcie NPC
4. Powinna być zaimportowana
```

---

## 📚 DODATKOWE ZASOBY

- **PRZEWODNIK.md** - Pełny przewodnik użytkownika
- **README_MODUL.md** - Dokumentacja techniczna dla programistów
- **Console** (F12) - Debug aplikacji

---

## 🎓 SŁOWNIK TERMINÓW

| Termin | Znaczenie |
|--------|-----------|
| **GM** | Game Master / Mistrz Gry |
| **NPC** | Non-Player Character / Postać niezależna |
| **Item** | Przedmiot w systemie (talent, zasób, komplikacja) |
| **Complication** | Komplikacja - nowy typ Item |
| **Pool** | Pula punktów (kości, impet, zagrożenie) |
| **Roll** | Rzut kostkami |
| **Success** | Sukces w rzucie |
| **Focus** | Biegłość - wynik liczbowy ustawiający próg dla 2 sukcesów |

---

## 📞 KONTAKT

Jeśli masz pytania:
1. Sprawdź PRZEWODNIK.md
2. Sprawdź konsolę przeglądarki (F12)
3. Poszukaj błędu w sekcji "Rozwiązywanie problemów"

---

**Ostatnia aktualizacja**: Grudzień 2026
**Wersja**: 1.0.0
**Status**: ✅ Gotowy do użytku
