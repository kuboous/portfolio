# Portfolio – Jakub Daněk

Osobní webová prezentace studenta multimédií. Projekt slouží jako interaktivní portfolio pro ukázku prací z oblasti videotvorby, grafiky a webového vývoje.

Web je navržen s důrazem na moderní UX/UI, tmavý režim a pokročilou interaktivitu pomocí čistého JavaScriptu.

## 🚀 Klíčové funkce a efekty
Web využívá řadu dynamických prvků pro zvýšení vizuální atraktivity:

* **Typewriter Effect:** Automatické vypisování a mazání textu v hlavičce ("VIDEOTVORBA", "WEB DESIGN"...), které dynamicky mění zaměření portfolia.
* **Nekonečný Carousel (Slider):**
    * Vlastní implementace slideru s logikou klonování DOM elementů pro plynulé, nekonečné protáčení.
    * **Touch Support:** Plná podpora dotykových gest (swipe) pro mobilní zařízení.
    * Ošetření "jump" efektu při přechodu z klonu na originál.
* **Parallax Grid:** Interaktivní mřížka na pozadí, která reaguje na pohyb kurzoru myši (výpočet souřadnic vůči středu kontejneru).
* **Lightbox Galerie:** Modální okno pro detailní náhledy projektů s využitím delegování událostí (Event Delegation) pro lepší výkon.
* **Page Fade-in:** Plynulý nástup obsahu při načtení stránky.

## 📂 Struktura souborů
Projekt je rozdělen do logických modulů:

### Frontend
* `index.html` – Domovská stránka (Landing page).
* `portfolio.html` – Hlavní galerie projektů.
* `omne.html` – Biografie a kontakty.

### Styly (CSS)
* `style-home.css`, `style-portfolio.css`, `style-omne.css` – Modulární styly pro jednotlivé sekce.

### Logika (JS)
* `script.js` – Hlavní soubor obsahující veškerou logiku (Carousel, Typewriter, Parallax, Modal).

### 🏛 Archivované projekty (Složka `Projekty`)
Součástí repozitáře jsou plně funkční verze starších školních prací:

1.  **Aurum Verde Hotel**
    * *Cesta:* `Projekty/Pololetni_prace_WWW3_Danek/`
2.  **Kavárna Snů**
    * *Cesta:* `Projekty/Programko/`

## 🛠 Použité technologie
Projekt je postaven na **Vanilla Stacku** bez externích frameworků, což zajišťuje maximální rychlost načítání a čistotu kódu.

* **HTML5** (Sémantika, Video tagy)
* **CSS3** (Flexbox, Grid, CSS Transitions, Animace)
* **JavaScript (ES6+)**
    * DOM Manipulation
    * Event Listeners & Delegation
    * Touch Events API
    * Asynchronní funkce (setTimeout)
* **FontAwesome** (Ikony uživatelského rozhraní)

## cd Spuštění
Web je statický. Pro spuštění stačí otevřít soubor `index.html` v prohlížeči.
