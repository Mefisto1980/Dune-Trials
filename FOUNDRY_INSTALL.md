# 📦 Instalacja Dune Trials do Foundry VTT

## 🚀 Metoda 1: Instalacja przez Manifest URL (NAJŁATWIEJ)

### Instrukcja krok po kroku:

1. **Otwórz Foundry VTT**
   - Zaloguj się jako Administrator/GM
   - Przejdź do ustawień kampanii

2. **Przejdź do zakładki "Add-on Modules"**
   - Kliknij guzik "Install Module"

3. **Wklej URL manifestu:**
   ```
   https://raw.githubusercontent.com/Mefisto1980/Dune-Trials/master/module.json
   ```

4. **Kliknij "Install"**
   - Foundry pobierze i zainstaluje moduł automatycznie

5. **Aktywuj moduł**
   - Przejdź do "Manage Modules"
   - Zaznacz checkbox obok "Dune Trials"
   - Przeładuj grę (F5)

6. **Gotowe!** ✅
   - Powinien pojawić się przycisk ⭐ SuccessRoller na pasku narzędzi

---

## 🔧 Metoda 2: Instalacja Manualna

### Instrukcja:

1. **Pobierz repozytorium**
   ```bash
   git clone https://github.com/Mefisto1980/Dune-Trials.git
   ```

2. **Skopiuj zawartość do folderu systemów Foundry**
   ```
   [FOUNDRY_DATA]/modules/dune-trials/
   ```
   
   Gdzie `[FOUNDRY_DATA]` to:
   - **Windows**: `%APPDATA%/FoundryVTT/`
   - **macOS**: `~/Library/Application Support/FoundryVTT/`
   - **Linux**: `~/.local/share/FoundryVTT/`

3. **Przeładuj Foundry VTT**
   - Naciśnij F5 lub Ctrl+Shift+R

4. **Aktywuj w kampanii**
   - Settings → Manage Modules
   - Zaznacz "Dune Trials"

---

## ✅ Sprawdzenie czy zainstalował się prawidłowo

Po instalacji powinnaś zobaczyć:

✅ **W Scene Controls (lewy górny róg):**
   - Nowy przycisk ⭐ "Success Roller"

✅ **W Actors (stwórz nowy NPC):**
   - Przycisk "+ Dodaj Komplikację"

✅ **W Items:**
   - Nowy typ "Complication"

✅ **W konsoli (F12):**
   - Brak błędów załadowania modułu

---

## 🛠️ Wymagania

- **Foundry VTT**: v13.0 lub nowsza (testowana na v14.1)
- **System Dune**: v14.0.2 lub nowsza
- **Przeglądarka**: Chrome, Firefox, Edge (najnowsza)

---

## 📝 Informacje o module

```json
{
  "name": "Dune Trials",
  "id": "dune-trials",
  "version": "1.0.0",
  "system": "dune",
  "minimumCoreVersion": "13.0"
}
```

---

## 🔗 Linki

- **GitHub Repo**: https://github.com/Mefisto1980/Dune-Trials
- **Manifest URL**: https://raw.githubusercontent.com/Mefisto1980/Dune-Trials/master/module.json
- **Issues**: https://github.com/Mefisto1980/Dune-Trials/issues

---

## ⚠️ Troubleshooting

### Moduł nie pojawia się na liście
- Sprawdź czy System Dune jest zainstalowany
- Sprawdź czy wersja Foundry jest kompatybilna (13.0+)
- Wyczyść cache przeglądarki (Ctrl+Shift+Delete)

### Błędy w konsoli (F12)
- Otwórz konsolę przeglądarki (F12)
- Sprawdź czy są błędy JavaScript
- Przeładuj stronę (F5)

### Przycisk SuccessRoller nie pojawia się
- Upewnij się że moduł jest aktywowany
- Sprawdź czy System Dune jest włączony
- Przeładuj kampanię

---

## 📚 Dokumentacja

- **README.md** - Główny overview
- **PRZEWODNIK.md** - Instrukcje dla graczy
- **README_MODUL.md** - API dla programistów
- **INSTALACJA.md** - Pełny guide instalacji

---

## 🎲 Szybki Start po instalacji

1. Otwórz Scene Control (lewy górny róg)
2. Kliknij ⭐ **Success Roller**
3. Podaj parametry rzutu
4. Kliknij **Roll**
5. Wynik pojawi się na czacie! 🎲

---

**Gotowe!** Niech Spice popłynie! 🌟
