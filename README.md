# Dieta

Kalkulator należności za podróż służbową. Liczy dietę krajową i zagraniczną, ryczałt albo rachunek za nocleg, komunikację miejscową oraz kilometrówkę.

## Jak działa

1. Wybierz podróż krajową albo państwo docelowe.
2. Podaj godzinę wyjazdu i powrotu. Za granicą czas licz od przekroczenia granicy albo od startu samolotu z ostatniego lotniska w Polsce.
3. Zaznacz bezpłatne posiłki przy poszczególnych dobach.
4. Przy noclegu zostaw ryczałt albo wpisz kwotę z rachunku.
5. Suma jest od razu. Przy diecie zagranicznej przeliczenie na złote bierze kurs EBC.

Formularz i zapisane rozliczenia zostają w tej przeglądarce (`localStorage`). Nic nie jest wysyłane poza zapytaniem o kurs.

## Stawki użyte w obliczeniu

| Należność | Stawka |
| --- | --- |
| Dieta krajowa | 45 zł za dobę |
| Ryczałt za nocleg w kraju | 67,50 zł, jeśli odpoczynek trwał co najmniej 6 h między 21:00 a 7:00 |
| Limit rachunku za nocleg w kraju | 900 zł za dobę hotelową |
| Komunikacja miejscowa w kraju | 9 zł za każdą rozpoczętą dobę |
| Dieta zagraniczna | załącznik do rozporządzenia, stawki od 29 listopada 2022 r. |
| Ryczałt za nocleg za granicą | 25% limitu dla państwa |
| Komunikacja miejscowa za granicą | 10% diety za rozpoczętą dobę |
| Dojazd na dworzec lub lotnisko | 50% albo 100% diety |
| Kilometrówka | do 0,89 zł albo 1,15 zł za km, motocykl 0,69 zł, motorower 0,42 zł |

Dieta krajowa do jednej doby: poniżej 8 h — 0, od 8 do 12 h — połowa, ponad 12 h — całość. Powyżej doby: pełna dieta za każdą dobę, a za niedokończoną dobę połowa do 8 h i całość powyżej 8 h. Potrącenie za posiłek w kraju liczone jest od pełnej stawki 45 zł (śniadanie 25%, obiad 50%, kolacja 25%).

Za granicą niepełna doba: do 8 h — 1/3, ponad 8 do 12 h — połowa, ponad 12 h — całość. Posiłki: śniadanie 15%, obiad 30%, kolacja 30% diety należnej za tę dobę. Przy trzech posiłkach zostaje 25%.

Podstawa: rozporządzenie Ministra Pracy i Polityki Społecznej z dnia 29 stycznia 2013 r. w sprawie należności przysługujących pracownikowi zatrudnionemu w państwowej lub samorządowej jednostce sfery budżetowej z tytułu podróży służbowej (t.j. Dz.U. 2023 poz. 2190). Kilometrówka: rozporządzenie Ministra Infrastruktury z dnia 22 grudnia 2022 r. Stawki sprawdzone na grudzień 2026 — projekt podwyżki z stycznia 2026 nie był ogłoszony w Dzienniku Ustaw.

To pomoc obliczeniowa, nie porada prawna. Pracodawca spoza sfery budżetowej może ustalić inne kwoty. Przy kilometrówce rozporządzenie podaje limit, nie obowiązkową stawkę.

## API

Kurs złotego: [Frankfurter](https://www.frankfurter.app/) — `https://api.frankfurter.dev/v2/rates`, kursy Europejskiego Banku Centralnego, bez klucza i bez rejestracji. Reszta liczy się w przeglądarce. Gdy sieć padnie, zostaje ostatni zapisany kurs.

## Wersja live

https://piolunson.github.io/2026-12-27-dieta/

## Licencja

MIT
