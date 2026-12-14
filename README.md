# Web programiranje - Projekat 1 (IPI Akademija)

Ovo je moj projekat iz predmeta Web programiranje. U postojeću stranicu IPI Akademije ubacio sam sve vježbe iz Student Fun Zone i napravio novu stranicu Akvarijum. Sve je rađeno u čistom HTML-u, CSS-u i JavaScriptu, bez ikakvih frameworka.

## Šta se nalazi u projektu
- **Glavne stranice** (`index.html`, `popis.html`, `raspored.html`, `kontakt.html`, `StudentFunZone.html`) – promijenio sam dizajn u plavu boju IPI Akademije, sredio raspored i dodao padajući meni na *Student Fun Zone*.
- **Bingo** (`bingo.html`, `bingo.css`) – prebačeno u sajt sa opcijom za preuzimanje kao PDF.
- **Kviz** (`kviz.html`, `kviz.css`) – kviz sa HTML pitanjima i provjerom poena na kraju.
- **Interaktivni Whiteboard** (`whiteboard.html`, `whiteboard.css`, `whiteboard.js`) – ploča za crtanje gdje se mogu mijenjati boja i debljina četke, brisati gumicom, očistiti sve, snimiti kao PNG/PDF i poslati mailom.
- **Vision Board** (`visionboard.html`, `visionboard.css`, `visionboard.js`) – ploča od pluta na koju se dodaju Post-It bilješke, citati i slike, sve se može povlačiti mišem, brisati, sačuvati u `localStorage`, snimiti kao PDF i poslati mailom.
- **Kanban ploča** (`kanban.html`, `kanban.css`, `kanban.js`) – ploča sa 3 kolone (*To Do*, *In Progress*, *Done*), dodavanje novih zadataka preko pop-upa, prebacivanje zadataka između kolona, čuvanje u `localStorage`, snimanje kao PDF i slanje mailom.
- **Akvarijum** (`akvarijum.html`, `akvarijum.css`, `akvarijum.js`) – nova interaktivna stranica sa pijeskom na dnu, 6 vrsta riba i 4 vrste biljaka/dekoracija. Elementi se mogu povlačiti po akvarijumu i brisati na `×`, a može se mijenjati i boja vode. Od dodatnih stvari ubacio sam sortiranje riba po zonama (površina, sredina, dno), animaciju plivanja, mjehuriće, hranjenje riba, čuvanje u `localStorage`, snimanje u PNG/PDF i slanje mailom.

## Setup i kako pokrenuti projekat
1. Skinuti ili klonirati projekat sa GitHuba.
2. Otvoriti folder u VS Code-u.
3. Pokrenuti `index.html` preko **Live Server** ekstenzije (ili ga samo otvoriti dvoklikom u Chrome-u).

## Kako se koristi
- Na vrhu stranice je glavni meni, a kad se pređe mišem preko **Student Fun Zone** otvara se lista sa svih 6 stranica.
- Na stranicama Whiteboard, Vision Board, Kanban i Akvarijum dugme **Snimi kao PDF** skida trenutnu ploču na računar, a **Pošalji mailom** otvara mali prozor gdje se upiše e-mail adresa.
- Dugmad za snimanje na Vision Boardu, Kanbanu i Akvarijumu čuvaju stanje u `localStorage` da ostane i kad se stranica ponovo otvori.

## Izvori
- Biblioteke za PNG i PDF izvoz: `html2canvas` (1.4.1), `jsPDF` (2.5.1) i `html2pdf.js` (0.10.1).
- Slike: materijali sa Moodla (`logo-ipi.png`, `pluto.png`, `slika1.png`–`slika4.png`, `marker.png`) i emoji ikonice za akvarijum.
