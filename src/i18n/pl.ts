import type { Dict } from "./en";
import { overlay } from "./overlay";

export const pl: Dict = overlay({
  meta: {
    tagline: "Darmowe kalkulatory online: kredyt, leasing, pensja, oszczednosci, BMI, paliwo. Bez rejestracji.",
    homeTitle: "Darmowe kalkulatory online: kredyt, leasing, pensja, oszczednosci, BMI",
    homeDescription:
      "Darmowe kalkulatory: rata kredytu, leasing auta, VAT, pensja netto, koszt pracodawcy, cel oszczednosci, break-even, BMI, paliwo i waluty. Porownaj scenariusze i udostepnij link. Bez konta.",
    keywords:
      "kalkulator kredytu, kalkulator leasingu, rata hipoteczna, kalkulator VAT, kalkulator pensji netto, koszt pracodawcy, cel oszczednosci, break even, kalkulator BMI, koszt paliwa, przewalutowanie",
  },
  nav: {
    builder: "Kalkulatory",
    language: "Jezyk",
    theme: "Przelacz motyw",
    menu: "Menu",
    close: "Zamknij",
    network: "Wiecej aplikacji DevStudioIT",
  },
  home: {
    badge: "20 darmowych kalkulatorow · Porownaj · Udostepnij",
    titleA: "Darmowe kalkulatory.",
    titleB: "Szybko i czytelnie.",
    subtitle: "Kredyt, leasing, pensja, oszczednosci, BMI, paliwo i wiecej. Wynik na zywo, porownanie A/B i link do udostepnienia. Nic nie wysylamy.",
    answer:
      "DevStudioIT Calc to darmowy hub kalkulatorow online: rata kredytu, leasing, VAT, pensja, koszt pracodawcy, cel oszczednosci, break-even, procenty, lokata, ROI, BMI, kalorie, paliwo, wiek, rachunek, jednostki i waluty. Porownaj dwa scenariusze i udostepnij URL z liczbami.",
    catsTitle: "Wybierz kalkulator",
    cats: { money: "Pieniadze", work: "Praca i firma", health: "Zdrowie", everyday: "Na co dzien" },
    whyTitle: "Dlaczego te kalkulatory",
    why: [
      { t: "Pod realne wyszukiwania", d: "Kredyt, leasing, cel oszczednosci, koszt pracodawcy, break-even i BMI w jednym miejscu." },
      { t: "Porownanie scenariuszy", d: "A/B dla kredytu, leasingu, pensji, kosztu pracodawcy i oszczednosci." },
      { t: "Link do udostepnienia", d: "Skopiuj URL z Twoimi danymi, drugi zobaczy ten sam scenariusz." },
      { t: "Prywatnie", d: "Bez konta. Wartosci zostaja w przegladarce." },
    ],
    faqTitle: "Czeste pytania",
    faq: [
      {
        q: "Czy te kalkulatory sa darmowe?",
        a: "Tak. Wszystkie 20 kalkulatorow jest darmowych, bez rejestracji i limitu. Strone utrzymuja reklamy.",
      },
      {
        q: "Czy moge porownac dwa warianty kredytu albo pensji?",
        a: "Tak. Na stronach kredytu, leasingu, pensji, kosztu pracodawcy i oszczednosci wlacz Porownaj, zeby zobaczyc A i B obok siebie.",
      },
      {
        q: "Czy moge udostepnic wyliczenie?",
        a: "Tak. Uzyj Udostepnij link. URL zachowuje Twoje dane.",
      },
      {
        q: "Czy kalkulator pensji albo kosztu pracodawcy jest dokladny dla mojego kraju?",
        a: "Nie. To przejrzyste szacunki z procentow, ktore wpiszesz. Do planowania, nie jako kadry.",
      },
    ],
    ctaTitle: "Potrzebujesz tez faktur albo CV?",
    ctaText: "DevStudioIT ma tez generator dokumentow, kreator CV, testy sprzetu i 85 narzedzi w przegladarce.",
    ctaButton: "Otworz DevStudioIT Tools",
    stepsTitle: "Jak to dziala",
    steps: [
      { t: "Wybierz kalkulator", d: "Kredyt, leasing, pensja, oszczednosci, BMI albo inny." },
      { t: "Wpisz liczby", d: "Wynik od razu. Opcjonalnie porownaj A vs B." },
      { t: "Skopiuj albo udostepnij", d: "Skopiuj wynik albo wyslij link z danymi." },
    ],
  },
  builder: {
    result: "Wynik",
    copy: "Kopiuj",
    copied: "Skopiowano",
    currency: "Waluta",
    estimateNote: "Tylko szacunek. Przepisy podatkowe zaleza od kraju i umowy.",
    open: "Otworz",
    recent: "Ostatnio skopiowane",
    share: "Udostepnij link",
    shared: "Link skopiowany",
    compare: "Porownaj scenariusze",
    scenarioA: "Scenariusz A",
    scenarioB: "Scenariusz B",
    diff: "Roznica",
    bmiCat: { under: "Niedowaga", normal: "Norma", over: "Nadwaga", obese: "Otylosc" },
    calcs: {
      loan: { title: "Kalkulator kredytu / hipoteki", blurb: "Rata, laczny koszt i odsetki z kwoty, oprocentowania i okresu." },
      leasing: { title: "Kalkulator leasingu / raty auta", blurb: "Szacunek raty z ceny, wplaty wlasnej, wykupu, oprocentowania i okresu." },
      vat: { title: "Kalkulator VAT", blurb: "Dodaj albo wyodrebnij VAT. Netto na brutto albo brutto na netto." },
      percent: { title: "Kalkulator procentow", blurb: "Jaki procent stanowi X z Y oraz zmiana procentowa z A na B." },
      compound: { title: "Lokata skladana", blurb: "Wartosc przyszla oszczednosci ze stopa i kapitalizacja." },
      savings: { title: "Cel oszczednosci", blurb: "Ile odkladac miesiecznie, zeby dojsc do celu w zadanym czasie." },
      discount: { title: "Kalkulator rabatu", blurb: "Cena koncowa i kwota oszczednosci z procentu znizki." },
      tip: { title: "Kalkulator napiwku", blurb: "Napiwek i podzial na osoby." },
      salary: { title: "Kalkulator pensji (szacunek)", blurb: "Brutto na netto z % podatku i skladek. To nie kadry." },
      employer: { title: "Koszt pracodawcy", blurb: "Laczny koszt pracownika z brutto i % skladek pracodawcy." },
      hourly: { title: "Stawka godzinowa", blurb: "Przelicz pensje roczna na stawke za godzine." },
      roi: { title: "Kalkulator ROI", blurb: "Zwrot z inwestycji z kosztu i przychodu." },
      breakeven: { title: "Break-even", blurb: "Ile jednostek i przychodu trzeba, zeby pokryc koszty stale." },
      bmi: { title: "Kalkulator BMI", blurb: "Wskaznik masy ciala z wagi i wzrostu." },
      calories: { title: "Kalkulator kalorii", blurb: "BMR i TDEE ze wzoru Mifflin-St Jeor." },
      fuel: { title: "Koszt paliwa", blurb: "Koszt trasy z dystansu, l/100 km i ceny." },
      age: { title: "Kalkulator wieku", blurb: "Dokladny wiek w latach, miesiacach i dniach." },
      split: { title: "Podzial rachunku", blurb: "Podziel rachunek z opcjonalnym napiwkiem." },
      unit: { title: "Przelicznik jednostek", blurb: "Dlugosc, waga i temperatura." },
      currency: { title: "Przelicznik walut", blurb: "Przelicz waluty z kursami na zywo, gdy sa dostepne." },
    },
  },
  ads: { label: "Reklama" },
  network: {
    title: "Wiecej z DevStudioIT",
    subtitle: "Darmowe aplikacje, ktore sie uzupelniaja.",
  },
});
