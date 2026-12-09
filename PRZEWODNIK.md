# Moduł Rozszerzeń Dune 2d20 - Przewodnik Użytkownika

## 📋 Spis Treści

1. [System Sukcesów w Rzutach](#system-sukcesów-w-rzutach)
2. [System Komplikacji](#system-komplikacji)
3. [Karty NPC](#karty-npc)
4. [Poradniki](#poradniki)

---

## 🎲 System Sukcesów w Rzutach

### Funkcjonalność

Nowy system pozwala na określenie wymaganych sukcesów podczas rzutu. Wynik jest automatycznie obliczany i wyświetlany na czacie z informacją o powodzeniu lub porażce.

### Jak używać?

1. **Otwórz panel kontrolny sceny** w dolnym lewym rogu ekranu (ikona żetonów)
2. **Kliknij przycisk "⭐" (SuccessRoller)** na pasku narzędzi
3. **Uzupełnij formularz:**
   - **Pula Kości**: Liczba kostek d20 do rzutu (domyślnie 5)
   - **Próg Sukcesu**: Liczba wymagana do uzyskania 1 sukcesu (domyślnie 15)
   - **Próg Biegłości**: Liczba wymagana do uzyskania 2 sukcesów (domyślnie 1)
   - **Wymagane Sukcesy**: Ile sukcesów trzeba aby przejść test (domyślnie 2)
   - **Komplikacje z**: Od której liczby wynika komplikacja (domyślnie 20)

4. **Kliknij "Roll"** - wynik zostanie pokazany na czacie

### Wynik

- 🟢 **POWODZENIE**: Liczba sukcesów ≥ wymagane sukcesy
- 🔴 **PORAŻKA**: Liczba sukcesów < wymagane sukcesy
- ⚠️ **KOMPLIKACJE**: Każda kostka wyrzucona ≥ próg komplikacji

---

## 🔥 System Komplikacji

### Co to komplikacja?

Komplikacja to element fabularny dodany do karty NPC. Może to być:
- Fizyczna słabość
- Psychiczny problem
- Konflikt wewnętrzny
- Sekret
- Zagrożenie

### Rodzaje komplikacji

| Powaga | Opis |
|--------|------|
| **Drobna** | Małe utrudnienie, łatwe do przezwyciężenia |
| **Średnia** | Wymaża znaczącego nakładu wysiłku |
| **Poważna** | Może zmienić przebieg kampanii |

### Gdzie znaleźć komplikacje?

1. **W karcie NPC** - przycisk "Komplikacje" w głównym menu
2. **Jako przedmioty** - mogą być dodane do kompendium

### Struktura komplikacji

```
Nazwa: Zadrażnienie
├── Powaga: Średnia
├── Opis: Postać jest zawsze zagniewana o swoje przeszłość
├── Wyzwalacze: 
│   ├── Wspomnienie dawnych czasów
│   └── Spotykanie byłych przyjaciół
└── Rozwiązanie: Postać musi pogodzić się ze swoją przeszłością
```

---

## 👤 Karty NPC

### Tworzenie NPC

1. **Utwórz nowego aktora**: Kliknij "Create Actor" i wybierz "Non-Player Character"
2. **Wypełnij dane podstawowe**: Imię, Ród, Rola, itp.
3. **Ustaw umiejętności**: Battle, Communicate, Discipline, Move, Understand
4. **Dodaj Motywacje**: Duty, Faith, Justice, Power, Truth (lub własne)

### Dodawanie komplikacji do NPC

**Metoda 1: Bezpośrednio w karcie**
1. Otwórz kartę NPC
2. Kliknij przycisk **"+ Dodaj Komplikację"**
3. Wypełnij dane komplikacji
4. Kliknij "Add"

**Metoda 2: Z kompendium**
1. Otwórz panel kompendium
2. Znajdź komplikację w "Complications"
3. Przeciągnij do sekcji "Items" na karcie NPC
4. System automatycznie ją zaimportuje

### Zarządzanie komplikacjami NPC

- **Wyświetl wszystkie**: Przycisk "Pokaż Komplikacje"
- **Edytuj**: Kliknij komplikację, zmień dane
- **Wyślij na chat**: Przycisk "Chat" - wyświetli kartę na czacie
- **Usuń**: Przycisk "Delete" (wymaga potwierdzenia)

---

## 📚 Poradniki

### Poradnik: Rzeczywisty Test z Sukcesami

**Scenariusz**: Postać gracza chce przełamać drzwi. Wymaga 3 sukcesów.

1. Otwórz Success Roller
2. Ustaw:
   - Pula Kości: 6 (Siła 4 + Talent +2)
   - Próg Sukcesu: 14 (10 + Obowiązek 4)
   - Próg Biegłości: 1
   - **Wymagane Sukcesy: 3**
   - Komplikacje od: 20

3. Kliknij Roll
4. Wynik pojawi się na czacie

**Możliwe wyniki:**
- 3+ sukcesu → POWODZENIE - drzwi się łamią
- 1-2 sukcesu → PORAŻKA - postać się martwi
- Komplikacja → Czujna warta słyszy
---

### Poradnik: Tworzenie Kampanii z Komplikacjami

1. **Planujesz antagonistę?**
   - Utwórz kartę NPC
   - Dodaj 2-3 komplikacje (Drobna, Średnia, Poważna)

2. **Chcesz ujawnić komplikację?**
   - Wyślij kartę komplikacji na chat
   - Wszyscy gracze widzą opis

3. **Chcesz pozwolić graczom manipulować komplikacjami?**
   - Dodaj je do kompendium publicznego
   - Gracze mogą czytać i planować działania

---

### Poradnik: System Kompendium

#### Tworzenie kompendium komplikacji

1. **Otwórz "Packs" (Kompendium)**
2. Utwórz nowe kompendium o nazwie "complications"
3. Dodaj komplikacje jako Items
4. Gracze mogą je teraz przeciągać do NPC

#### Szablony komplikacji

**Szablonowe komplikacje do użytku:**

| Nazwa | Powaga | Użycie |
|-------|--------|--------|
| Obsesja | Średnia | Antagonista obsesjonuje się celem |
| Lęk | Drobna | Antagonista boi się czegoś |
| Dług | Poważna | Antagonista coś lub kogoś jest winien |
| Zdrada | Poważna | Antagonista ktogoś zdradził |

---

## ⚙️ Konfiguracja Zaawansowana

### Domyślne wartości dla Success Roller

Aby zmienić domyślne wartości, edytuj plik:
```
modules/dice/success-roll.js
```

W funkcji `ui()` zmień wartości w linii:
```javascript
<input type="number" id="dice-pool" name="dicePool" min="1" value="5" required>
```

Zmień `value="5"` na preferowaną wartość.

### Dodawanie nowych rodzajów komplikacji

1. Edytuj plik `lang/pl.json` (lub `en.json`)
2. Dodaj nowe opcje do sekcji `complication.severity`
3. Edytuj `modules/item/sheets/complication.js` aby zaktualizować select

---

## 🐛 Rozwiązywanie Problemów

### Problem: Przycisk "SuccessRoller" nie pojawia się

**Rozwiązanie:**
1. Wyłącz i włącz moduł
2. Przeładuj grę (F5)
3. Sprawdź czy masz uprawnienia GM

### Problem: Nie mogę dodać komplikacji

**Rozwiązanie:**
1. Upewnij się że pracujesz z "Non-Player Character"
2. Sprawdź czy masz wystarczające uprawnienia
3. Przeładuj arkusz (zamknij i otwórz)

### Problem: Komplikacja nie pokazuje się na czacie

**Rozwiązanie:**
1. Sprawdź czy komplikacja ma nazwę i opis
2. Kliknij "Send to Chat" zamiast drag & drop
3. Sprawdź ustawienia czatu (czy wiadomości są widoczne dla Ciebie)

---

## 📞 Wsparcie

Jeśli napotkasz problemy:
1. Sprawdź konsolę przeglądarki (F12)
2. Poszukaj błędów w logach
3. Skontaktuj się z administratorem kampanii

---

## 📝 Historia zmian

### Wersja 1.0.0
- ✅ Dodano system sukcesów w rzutach
- ✅ Dodano typ przedmiotu "Complication"
- ✅ Dodano kartę NPC z obsługą komplikacji
- ✅ Dodano tłumaczenia PL i EN
- ✅ Dodano system generowania komplikacji

---

**Ostatnia aktualizacja**: Grudzień 2026
**Kompatybilność**: Foundry VTT 14.x, System Dune 2d20 v14.0+
