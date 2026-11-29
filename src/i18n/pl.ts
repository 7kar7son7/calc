import type { Dict } from "./en";
import { overlay } from "./overlay";

export const pl: Dict = overlay({
  meta: {
    tagline: "Darmowe kalkulatory online: kredyt, VAT, pensja, BMI, paliwo, waluty. Bez rejestracji.",
    homeTitle: "Darmowe kalkulatory online: kredyt, VAT, pensja, BMI, paliwo",
    homeDescription:
      "Darmowe kalkulatory online: rata kredytu, VAT, szacunek pensji netto, procenty, lokata, BMI, kalorie, koszt paliwa i waluty. Wynik od razu w przegladarce. Bez konta.",
    keywords:
      "kalkulator kredytu, rata hipoteczna, kalkulator VAT, kalkulator pensji netto, kalkulator procentow, lokata skladana, kalkulator BMI, koszt paliwa, napiwek, przewalutowanie, ROI",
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
    badge: "16 darmowych kalkulatorow · Od razu · Prywatnie",
    titleA: "Darmowe kalkulatory.",
    titleB: "Szybko i czytelnie.",
    subtitle: "Kredyt, VAT, pensja, BMI, paliwo, waluty i wiecej. Wynik zmienia sie w trakcie pisania. Nic nie wysylamy.",
    answer:
      "DevStudioIT Calc to darmowy hub kalkulatorow online: rata kredytu, VAT, szacunek pensji, procenty, lokata, rabaty, napiwek, stawka godzinowa, ROI, BMI, kalorie, koszt paliwa, wiek, podzial rachunku, jednostki i waluty.",
    catsTitle: "Wybierz kalkulator",
    cats: { money: "Pieniadze", work: "Praca i firma", health: "Zdrowie", everyday: "Na co dzien" },
    whyTitle: "Dlaczego te kalkulatory",
    why: [
      { t: "Pod realne wyszukiwania", d: "Rata kredytu, VAT netto/brutto, BMI, koszt przejazdu i inne w jednym miejscu." },
      { t: "Wynik na zywo", d: "Panel wyniku aktualizuje sie podczas wpisywania. Kopiowanie jednym kliknieciem." },
      { t: "Prywatnie", d: "Bez konta. Kwoty kredytu i pensji zostaja w przegladarce." },
      { t: "Przypiety wynik", d: "Na pulpicie karta wyniku zostaje widoczna przy przewijaniu pol." },
    ],
    faqTitle: "Czeste pytania",
    faq: [
      {
        q: "Czy te kalkulatory sa darmowe?",
        a: "Tak. Wszystkie 16 kalkulatorow jest darmowych, bez rejestracji i limitu. Strone utrzymuja reklamy.",
      },
      {
        q: "Czy kalkulator kredytu liczy rate hipoteczna?",
        a: "Tak. Podaj kwote, oprocentowanie roczne i liczbe miesiecy, a dostaniesz rate, laczny koszt odsetek i pierwszy rok harmonogramu.",
      },
      {
        q: "Czy kalkulator pensji jest dokladny dla mojego kraju?",
        a: "Nie. To przejrzysty szacunek z brutto, % podatku i % skladek. Do planowania, nie jako kadry.",
      },
      {
        q: "Czy zapisujecie moje liczby?",
        a: "Nie na serwerze. Wartosci sa na stronie. Waluty moga pobrac publiczne kursy w przegladarce.",
      },
    ],
    ctaTitle: "Potrzebujesz tez faktur albo CV?",
    ctaText: "DevStudioIT ma tez generator dokumentow, kreator CV, testy sprzetu i 85 narzedzi w przegladarce.",
    ctaButton: "Otworz DevStudioIT Tools",
    stepsTitle: "Jak to dziala",
    steps: [
      { t: "Wybierz kalkulator", d: "Kredyt, VAT, pensja, BMI, paliwo albo inny." },
      { t: "Wpisz liczby", d: "Wynik od razu po prawej." },
      { t: "Skopiuj albo porownaj", d: "Skopiuj glowny wynik albo zmien dane i porownaj warianty." },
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
    bmiCat: { under: "Niedowaga", normal: "Norma", over: "Nadwaga", obese: "Otylosc" },
    calcs: {
      loan: { title: "Kalkulator kredytu / hipoteki", blurb: "Rata, laczny koszt i odsetki z kwoty, oprocentowania i okresu." },
      vat: { title: "Kalkulator VAT", blurb: "Dodaj albo wyodrebnij VAT. Netto na brutto albo brutto na netto." },
      percent: { title: "Kalkulator procentow", blurb: "Jaki procent stanowi X z Y oraz zmiana procentowa z A na B." },
      compound: { title: "Lokata skladana", blurb: "Wartosc przyszla oszczednosci ze stopa i kapitalizacja." },
      discount: { title: "Kalkulator rabatu", blurb: "Cena koncowa i kwota oszczednosci z procentu znizki." },
      tip: { title: "Kalkulator napiwku", blurb: "Napiwek i podzial na osoby." },
      salary: { title: "Kalkulator pensji (szacunek)", blurb: "Brutto na netto z % podatku i skladek. To nie kadry." },
      hourly: { title: "Stawka godzinowa", blurb: "Przelicz pensje roczna na stawke za godzine." },
      roi: { title: "Kalkulator ROI", blurb: "Zwrot z inwestycji z kosztu i przychodu." },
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
