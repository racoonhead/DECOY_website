/* =========================================================
   DECØY DEVICES — sdílená data webu (index.html + product.html)
   ---------------------------------------------------------
   Zdroje parametrů (sloupec "s" ve specifikacích):
     "doc" = převzato z dokumentace projektu (README / schéma)
     "ds"  = typická hodnota z datasheetu použitého obvodu
     "tbd" = zatím neměřeno — doplnit po měření prototypu
   ========================================================= */

const TS = "TEATRO\\\\\\SVJÖTLO";
const TS_SHORT = "T" + "\\".repeat(3) + "S";

const I18N = {
  cs: {
    div_sound: "ZVUK",
    div_light: "SVĚTLO",
    div_video: "VIDEO",
    enter_section: "VSTOUPIT >>>",
    sec_desktop: "DESKTOP",
    sec_pedals: "PEDÁLY",
    sec_blog: "BLOK",
    sec_merch: "TRIČKA & MERCH",
    new_post_btn: "+ NAPSAT PŘÍSPĚVEK",
    save_post_btn: "ULOŽIT PŘÍSPĚVEK",
    cancel_btn: "ZRUŠIT",
    post_title_ph: "Nadpis příspěvku...",
    post_body_ph: "Sem piš text, poznámky z vývoje nebo report ze zkoušky...",
    specs_btn: "PARAMETRY",
    detail_btn: "DETAIL →",
    soon_badge: "PROTOTYP / PŘIPRAVUJEME",
    key_specs: "KLÍČOVÉ PARAMETRY",
    all_specs: "VŠECHNY PARAMETRY",
    param: "PARAMETR",
    value: "HODNOTA",
    source: "ZDROJ",
    src_doc: "NÁVRH",
    src_ds: "DATASHEET",
    src_tbd: "MĚŘÍ SE",
    back_to: "ZPĚT NA",
    about: "O MODULU",
    use_cases: "K ČEMU HO POUŽÍT",
    gallery: "GALERIE",
    controls: "OVLÁDÁNÍ & KONEKTORY",
    works_with: "FUNGUJE S",
    status: "STAV",
    people: "LIDÉ",
    not_found: "Produkt nenalezen.",
    prev_prod: "PŘEDCHOZÍ",
    next_prod: "DALŠÍ",
    browse_section: "LISTOVAT V SEKCI",
    legend:
      "NÁVRH = hodnota z dokumentace návrhu · DATASHEET = typická hodnota použitého obvodu · MĚŘÍ SE = doplníme po měření prototypu",
    page_title_home: "DECØY DEVICES — Světlo · Zvuk · Video",
    sec_num_modular: "01 // MODULÁR",
    sec_num_desktop: "02 // DESKTOP",
    sec_num_pedals: "03 // PEDÁLY",
    sec_num_blog: "04 // POZNÁMKY & DENÍK",
    sec_num_merch: "06 // OBLEČENÍ & OBJEKTY",
    sec_num_crew: "// TÝM",
    app_num_use: "01 // POUŽITÍ",
    app_num_io: "02 // PANEL & KONEKTORY",
    app_num_elec: "03 // ELEKTRICKÉ & VÝKONNOSTNÍ PARAMETRY",
    app_num_eco: "04 // EKOSYSTÉM",
    prev_img: "Předchozí obrázek",
    next_img: "Další obrázek",
    diff_num: "// REVIZE vs. PŮVODNÍ VERZE",
    diff_heading: "ROZDÍLY OPROTI PŮVODNÍ VERZI",
    diff_feature: "OBLAST / PARAMETR",
    diff_orig: "PŮVODNÍ ELEMENTS (v0.3)",
    diff_v04: "DECØY ELEMENTS v0.4",
    diff_impact: "PŘÍNOS",
    ts_tab_rental: "RENTÁL",
    ts_tab_custom: "ZAKÁZKOVÁ VÝROBA",
    ts_tab_events: "AKCE & TÝM",
    search_ph: "Hledat produkty, kódy, specifikace...",
    cart_title: "NÁKUPNÍ SEZNAM & POPTÁVKA",
    cart_empty: "Zatím nemáte vybrané žádné produkty.",
    cart_notice: "E-shopový backend se připravuje — seznam slouží jako rozhraní pro budoucí objednávku nebo export poptávky.",
    cart_add: "DO KOŠÍKU / POPTÁVKY",
    cart_added: "V SEZNAMU",
    cart_clear: "VYČISTIT SEZNAM",
    cart_copy: "ZKOPÍROVAT POPTÁVKU",
    cart_copied: "ZKOPÍROVÁNO",
    cart_submit: "ODESLAT POPTÁVKU",
    cart_contact_ph: "E-mail nebo kontakt (volitelné)...",
    cart_sent: "ODESLÁNO DO ADMINU",
    cart_total_known: "Součet položek s uvedenou cenou",
    cart_tbd_note: "+ položky s cenou na dotaz",
    price_tbd: "Cena na dotaz / Připravujeme",
    avail_label: "DOSTUPNOST",
    avail_in_stock: "Skladem",
    avail_on_order: "Na objednávku",
    avail_prototype: "Prototyp / Ve vývoji",
    avail_in_development: "Rozpracováno",
    avail_concept: "Koncept / Připravujeme",
    avail_tbd: "Bude upřesněno",
    brand_label: "VÝROBCE",
    original_badge: "DECØY ORIGINAL",
    partner_badge: "ZASTOUPENÁ ZNAČKA",
    all_categories: "VŠECHNY KATEGORIE",
    all_subcategories: "VŠECHNY PODKATEGORIE",
    all_avail: "JAKÁKOLIV DOSTUPNOST",
    reset_filters: "RESET FILTRŮ",
    sort_featured: "Doporučené",
    sort_name: "Název A–Z",
    sort_price_asc: "Cena nejnižší",
    sort_newest: "Nejnovější revize",
    no_results: "Žádné položky neodpovídají zvolenému filtru.",
    empty_category_msg: "Pro tuto kategorii zatím nejsou zařazeny položky. Datová struktura katalogu je připravena pro doplnění.",
    docs_heading: "DOKUMENTACE & MANUÁLY",
    docs_num: "05 // DOKUMENTACE & SCHÉMATA",
    docs_empty: "Uživatelský manuál a PDF dokumentace jsou v přípravě.",
    warranty_heading: "ZÁRUKA & TECHNICKÁ PODPORA",
    warranty_num: "06 // ZÁRUKA & SERVIS",
    warranty_empty: "Záruční a servisní podmínky budou upřesněny při spuštění prodeje. Technická podpora, kalibrace a servis probíhá přímo přes DECØY DEVICES.",
    service_inquiry_btn: "POPTAT SLUŽBU / AKCI",
    home_cta_products: "PROHLÉDNOUT PRODUKTY",
    sec_diy: "ELEKTRONIKA / DIY",
    sec_num_diy: "04 // ELEKTRONIKA & DIY",
    sec_catalog: "KATALOG & ZNAČKY",
    sec_num_catalog: "05 // KOMPLETNÍ KATALOG & ZNAČKY",
    sec_software: "SOFTWARE",
    software_item_status: "STAV",
    software_empty: "V této oblasti zatím nejsou zveřejněny žádné položky.",
    software_intro_decoy: "DECØY SOFTWARE — samostatná sekce značky DECØY. Datová struktura je připravena pro firmware, editory, pluginy a podpůrné nástroje.",
    software_intro_teatro: `${TS} SOFTWARE — samostatná sekce značky TEATRO. Datová struktura je připravena pro software, nástroje a technická řešení pro režii a produkci.`,
    software_open: "OTEVŘÍT ↗",
    brand_switch_to_decoy: "DECØY DEVICES ↗",
    brand_switch_to_teatro: `${TS} ↗`,
    list_btn: "SEZNAM",
    add_list_btn: "+ SEZNAM",
    ts_tab_hardware: "HARDWARE",
    ts_built_hardware: "REALIZOVANÝ HARDWARE",
    ts_built_hardware_num: "// HARDWARE Z DÍLNY TEATRO",
    teatro_badge: "T\\\\\\S",
    teatro_inquire_cta: "POPTAT VÝROBU / AKCI →",
    teatro_inquire_note: "Zakázkový hardware vyvíjený a nasazovaný přímo divizí TEATRO\\\\\\SVJÖTLO.",
    readme_num: "04B // KOMPLETNÍ README.MD",
    readme_heading: "KOMPLETNÍ DOKUMENTACE (README)",
    readme_copy: "ZKOPÍROVAT README.MD",
    readme_copied: "ZKOPÍROVÁNO",
  },
  en: {
    div_sound: "SOUND",
    div_light: "LIGHT",
    div_video: "VIDEO",
    enter_section: "ENTER >>>",
    sec_desktop: "DESKTOP",
    sec_pedals: "PEDALS",
    sec_blog: "JOURNAL",
    sec_merch: "TEES & MERCH",
    new_post_btn: "+ NEW ENTRY",
    save_post_btn: "SAVE ENTRY",
    cancel_btn: "CANCEL",
    post_title_ph: "Entry title...",
    post_body_ph: "Write notes, devlog thoughts, or rehearsal reports here...",
    specs_btn: "SPECS",
    detail_btn: "DETAIL →",
    soon_badge: "PROTOTYPE / UPCOMING",
    key_specs: "KEY SPECIFICATIONS",
    all_specs: "FULL SPECIFICATIONS",
    param: "PARAMETER",
    value: "VALUE",
    source: "SOURCE",
    src_doc: "DESIGN",
    src_ds: "DATASHEET",
    src_tbd: "TBD",
    back_to: "BACK TO",
    about: "ABOUT",
    use_cases: "WHAT IT'S FOR",
    gallery: "GALLERY",
    controls: "CONTROLS & CONNECTORS",
    works_with: "WORKS WITH",
    status: "STATUS",
    people: "PEOPLE",
    not_found: "Product not found.",
    prev_prod: "PREVIOUS",
    next_prod: "NEXT",
    browse_section: "BROWSE SECTION",
    legend:
      "DESIGN = value from design documentation · DATASHEET = typical value of the IC used · TBD = to be filled in after prototype measurement",
    page_title_home: "DECØY DEVICES — Light · Sound · Video",
    sec_num_modular: "01 // MODULAR",
    sec_num_desktop: "02 // DESKTOP",
    sec_num_pedals: "03 // STOMPBOXES",
    sec_num_blog: "04 // NOTES & JOURNAL",
    sec_num_merch: "06 // APPAREL & OBJECTS",
    sec_num_crew: "// CREW",
    app_num_use: "01 // APPLICATIONS",
    app_num_io: "02 // FRONT PANEL I/O",
    app_num_elec: "03 // ELECTRICAL & PERFORMANCE",
    app_num_eco: "04 // ECOSYSTEM",
    prev_img: "Previous image",
    next_img: "Next image",
    diff_num: "// REVISION vs. ORIGINAL",
    diff_heading: "DIFFERENCES VS. ORIGINAL",
    diff_feature: "FEATURE / PARAMETER",
    diff_orig: "ORIGINAL ELEMENTS (v0.3)",
    diff_v04: "DECØY ELEMENTS v0.4",
    diff_impact: "IMPACT",
    ts_tab_rental: "RENTAL",
    ts_tab_custom: "CUSTOM FABRICATION",
    ts_tab_events: "EVENTS & CREW",
    search_ph: "Search products, serials, specs...",
    cart_title: "SHOPPING LIST & INQUIRY",
    cart_empty: "No products selected yet.",
    cart_notice: "E-commerce checkout backend is not connected yet — this list serves as a structured storefront interface for future orders or inquiry export.",
    cart_add: "ADD TO LIST / CART",
    cart_added: "IN LIST",
    cart_clear: "CLEAR LIST",
    cart_copy: "COPY INQUIRY",
    cart_copied: "COPIED",
    cart_submit: "SEND INQUIRY",
    cart_contact_ph: "Email or contact (optional)...",
    cart_sent: "SENT TO ADMIN",
    cart_total_known: "Subtotal of priced items",
    cart_tbd_note: "+ items priced on request",
    price_tbd: "Price on request / Coming soon",
    avail_label: "AVAILABILITY",
    avail_in_stock: "In stock",
    avail_on_order: "Made to order",
    avail_prototype: "Prototype / In R&D",
    avail_in_development: "Work in progress",
    avail_concept: "Concept / Upcoming",
    avail_tbd: "To be confirmed",
    brand_label: "MANUFACTURER",
    original_badge: "DECØY ORIGINAL",
    partner_badge: "PARTNER BRAND",
    all_categories: "ALL CATEGORIES",
    all_subcategories: "ALL SUBCATEGORIES",
    all_avail: "ANY AVAILABILITY",
    reset_filters: "RESET FILTERS",
    sort_featured: "Featured",
    sort_name: "Name A–Z",
    sort_price_asc: "Lowest price",
    sort_newest: "Latest revisions",
    no_results: "No items match the current filters.",
    empty_category_msg: "No items are listed in this category yet. The catalog schema is ready for upcoming entries.",
    docs_heading: "DOCUMENTATION & MANUALS",
    docs_num: "05 // DOCUMENTATION & SCHEMATICS",
    docs_empty: "User manual and PDF documentation are in preparation.",
    warranty_heading: "WARRANTY & SUPPORT",
    warranty_num: "06 // WARRANTY & SERVICE",
    warranty_empty: "Warranty and service terms will be finalized upon commercial release. Technical support and calibration are handled directly by DECØY DEVICES.",
    service_inquiry_btn: "INQUIRE SERVICE / EVENT",
    home_cta_products: "BROWSE PRODUCTS",
    sec_diy: "ELECTRONICS / DIY",
    sec_num_diy: "04 // ELECTRONICS & DIY",
    sec_catalog: "CATALOG & BRANDS",
    sec_num_catalog: "05 // FULL CATALOG & BRANDS",
    sec_software: "SOFTWARE",
    software_item_status: "STATUS",
    software_empty: "No items have been published in this area yet.",
    software_intro_decoy: "DECØY SOFTWARE — a standalone section of the DECØY brand. The data structure is ready for firmware, editors, plugins and supporting tools.",
    software_intro_teatro: `${TS} SOFTWARE — a standalone section of the TEATRO brand. The data structure is ready for software, tools and technical solutions for stage direction and production.`,
    software_open: "OPEN ↗",
    brand_switch_to_decoy: "DECØY DEVICES ↗",
    brand_switch_to_teatro: `${TS} ↗`,
    list_btn: "LIST",
    add_list_btn: "+ LIST",
    ts_tab_hardware: "HARDWARE",
    ts_built_hardware: "BUILT HARDWARE",
    ts_built_hardware_num: "// TEATRO IN-HOUSE HARDWARE",
    teatro_badge: "T\\\\\\S",
    teatro_inquire_cta: "INQUIRE BUILD / EVENT →",
    teatro_inquire_note: "Custom hardware engineered and deployed directly by TEATRO\\\\\\SVJÖTLO.",
    readme_num: "04B // COMPLETE README.MD",
    readme_heading: "COMPLETE DOCUMENTATION (README)",
    readme_copy: "COPY README.MD",
    readme_copied: "COPIED",
  },
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  const s = String(url ?? "").trim();
  if (!s) return "#";
  if (/^(https?:|mailto:|\/|#|\.\.?\/)/i.test(s)) return s;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) return s;
  return "#";
}

function textVal(val, lang = getLang()) {
  if (!val) return "";
  return typeof val === "string" ? val : val[lang] || val.cs || "";
}

/* Pomocník pro dvojjazyčný řádek specifikace */
const S = (cs, en, v, s = "doc", key = false) => ({ p: { cs, en }, v, s, key });

function specVal(v, lang) {
  return typeof v === "string" ? v : v[lang] || v.cs;
}

const PRODUCTS = {
  /* ------------------------------------------------------- ZVUK */
  "the-in": {
    division: "AUD",
    name: "THE IN",
    hp: "16 HP",
    serial: "DD-AU01 // AUD.IN.01",
    status: { cs: "Schéma + panel + firmware", en: "Schematic + panel + firmware" },
    image: "assets/products/the-in/preview.png?v=20261130r21",
    tagline: {
      cs: "Jediný vstup, co kdy budeš potřebovat.",
      en: "The only input you'll ever need.",
    },
    short: {
      cs: "Mikrofon, nástroj, linka, CV, Gate, MIDI, USB i záznam na microSD v jednom 16 HP panelu.",
      en: "Mic, instrument, line, CV, Gate, MIDI, USB and microSD recording in a single 16 HP panel.",
    },
    long: {
      cs: [
        "THE IN je vstupní brána do moduláru. Místo několika samostatných modulů — mikrofonního předzesilovače, nástrojového bufferu, převodníku MIDI na CV a zvukové karty — máš všechno v jednom panelu se společným displejem a ovládáním.",
        "Kanál 1 přijme dynamický i kondenzátorový mikrofon (phantom +48 V, PAD −20 dB, HPF), kanál 2 kytaru nebo baskytaru přímo bez DI boxu, kanály 3 a 4 linkový stereo signál. Spodní část panelu tvoří DC-vázané CV vstupy a Gate/Clock/Reset, takže do racku dostaneš i řídicí signály z jiných zařízení.",
        "Celý vstupní signál můžeš rovnou nahrávat na microSD kartu jako WAV, posílat přes USB-C do počítače, nebo naopak přehrávat podklady a MIDI soubory zpátky do racku.",
      ],
      en: [
        "THE IN is the front door to your modular. Instead of separate modules — mic preamp, instrument buffer, MIDI-to-CV converter and audio interface — everything lives in one panel with a shared display and controls.",
        "Channel 1 takes dynamic and condenser mics (+48 V phantom, −20 dB PAD, HPF), channel 2 takes guitar or bass directly without a DI box, channels 3 and 4 take stereo line level. The bottom of the panel hosts DC-coupled CV inputs and Gate/Clock/Reset, so control signals from other gear get into the rack too.",
        "Everything can be recorded straight to microSD as WAV, streamed to a computer over USB-C, or you can play backing tracks and MIDI files back into the rack.",
      ],
    },
    useCases: [
      {
        t: { cs: "Zpěv do moduláru", en: "Vocals into the modular" },
        d: {
          cs: "Mikrofon přímo do racku bez externího pultu — hlas zpracuješ filtry, delayi a granulárními moduly.",
          en: "Mic straight into the rack without an external desk — process your voice with filters, delays and granular modules.",
        },
      },
      {
        t: { cs: "Kytara jako zdroj", en: "Guitar as a source" },
        d: {
          cs: "Hi-Z vstup pro kytaru nebo baskytaru; obálku a výšku tónu pak můžeš použít k modulaci syntezátoru.",
          en: "Hi-Z input for guitar or bass; use its envelope and pitch to modulate your synth voices.",
        },
      },
      {
        t: { cs: "Synchronizace s DAW", en: "Sync with a DAW" },
        d: {
          cs: "USB-C audio a MIDI v jednom kabelu: tempo, noty i zvuk z počítače rovnou do racku.",
          en: "USB-C audio and MIDI over one cable: tempo, notes and sound from the computer straight into the rack.",
        },
      },
      {
        t: { cs: "Záznam zkoušky", en: "Rehearsal recording" },
        d: {
          cs: "Nahrávání vstupů na microSD bez počítače — ideální pro zkoušky a divadelní provoz.",
          en: "Record inputs to microSD without a computer — ideal for rehearsals and theatre shows.",
        },
      },
    ],
    controls: {
      cs: [
        "CH1 MIC/LINE — combo XLR/TRS, GAIN, +48 V, PAD, CLIP LED",
        "CH2 INST/LINE — 6,35 mm TS, GAIN, přepínač HI-Z / LINE",
        "CH3 / CH4 LINE L/R — 3,5 mm, ATTEN",
        "4× CV IN, 4× GATE, CLK IN, RST IN",
        "MIDI IN — 3,5 mm TRS + posuvný přepínač Type A / B",
        "USB-C, slot microSD, OLED, enkodér SELECT, tlačítka MENU a CAL",
      ],
      en: [
        "CH1 MIC/LINE — combo XLR/TRS, GAIN, +48 V, PAD, CLIP LED",
        "CH2 INST/LINE — 6.35 mm TS, GAIN, HI-Z / LINE switch",
        "CH3 / CH4 LINE L/R — 3.5 mm, ATTEN",
        "4× CV IN, 4× GATE, CLK IN, RST IN",
        "MIDI IN — 3.5 mm TRS + Type A / B slide switch",
        "USB-C, microSD slot, OLED, SELECT encoder, MENU and CAL buttons",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "16 HP (81,08 mm) / 3U"),
      S("Audio vstupy", "Audio inputs", { cs: "4 kanály (MIC, INST, LINE L/R)", en: "4 channels (MIC, INST, LINE L/R)" }, "doc", true),
      S("Rozlišení audio převodníku", "Audio converter resolution", "24 bit", "doc", true),
      S("Vzorkovací frekvence", "Sample rate", "48 kHz", "doc", true),
      S("Dynamický rozsah A/D", "A/D dynamic range", "≈ 110 dB (typ.)", "ds", true),
      S("Phantomové napájení", "Phantom power", { cs: "+48 V, přepínatelné", en: "+48 V, switchable" }),
      S("PAD / HPF", "PAD / HPF", { cs: "−20 dB / ano", en: "−20 dB / yes" }),
      S("Zisk mikrofonního předzesilovače", "Mic preamp gain", "—", "tbd"),
      S("Vstupní impedance MIC", "MIC input impedance", "—", "tbd"),
      S("Vstupní impedance INST (Hi-Z)", "INST input impedance (Hi-Z)", "—", "tbd", true),
      S("Vstupní impedance LINE", "LINE input impedance", "—", "tbd"),
      S("CV vstupy — rozsah", "CV inputs — range", { cs: "±10,24 V, DC-vázané", en: "±10.24 V, DC-coupled" }, "doc", true),
      S("CV vstupy — rozlišení", "CV inputs — resolution", "16 bit", "doc", true),
      S("CV vstupy — vstupní impedance", "CV inputs — input impedance", "1 MΩ", "ds"),
      S("CV vstupy — vzorkování", "CV inputs — sampling", { cs: "až 500 kS/s (celkem)", en: "up to 500 kS/s (total)" }, "ds"),
      S("Gate / Clock / Reset", "Gate / Clock / Reset", { cs: "ochrana proti záp. napětí a přepětí", en: "reverse-voltage and overvoltage protection" }),
      S("MIDI", "MIDI", { cs: "IN — 3,5 mm TRS (přepínač Type A / B), optoizolované", en: "IN — 3.5 mm TRS (Type A / B slide switch), opto-isolated" }),
      S("USB", "USB", "USB-C, USB 2.0 FS — Audio Class + MIDI"),
      S("Záznam / přehrávání", "Record / playback", "microSD: WAV 24 bit / 48 kHz, .mid, .clk"),
      S("Displej", "Display", "OLED 1,54″, 128 × 64"),
      S("Aktualizace firmwaru", "Firmware update", { cs: "z microSD karty, bez programátoru", en: "via microSD card, no programmer needed" }),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "—", "tbd", true),
    ],
    gallery: [
      { src: "assets/products/the-in/preview.png?v=20261130r21", cap: { cs: "Čelní panel — náhled", en: "Front panel — preview" } },
    ],
    related: ["the-out", "dmx-out"],
  },

  "the-out": {
    division: "AUD",
    name: "THE OUT",
    hp: "20 HP",
    serial: "DD-AU02 // REV 2.0",
    status: { cs: "Schéma + panel + firmware", en: "Schematic + panel + firmware" },
    image: "assets/products/the-out/preview.png?v=20261130r21",
    tagline: {
      cs: "Jediný výstup, co kdy budeš potřebovat.",
      en: "The only output you'll ever need.",
    },
    short: {
      cs: "4kanálový mix, symetrické XLR do PA, dvoje sluchátka, interní klik a USB zvukovka.",
      en: "4-channel mixer, balanced XLR to PA, dual headphones, internal click and USB audio interface.",
    },
    long: {
      cs: [
        "THE OUT je poslední modul v řetězci — tam, kde zvuk opouští rack. Levá polovina panelu je mixážní: dva stereo páry s hlasitostí a přepínačem MONO / ST. Pravá polovina obsluhuje displej, sluchátka a hlavní výstupy.",
        "Hlavní výstupy jsou symetrické na kombinovaných konektorech XLR / 6,35 mm, takže modul připojíš přímo do PA nebo zvukové karty bez dalších převodníků. Sluchátka mají vlastní hlasitost a dva konektory současně — pro tebe i pro spoluhráče.",
        "Zabudovaný klik (metronom) se synchronizuje z CLICK IN nebo z USB a můžeš ho poslat jen do sluchátek, do hlavního výstupu, do USB, nebo všude. Publikum tak klik neslyší, zatímco kapela ano.",
      ],
      en: [
        "THE OUT is the last module in the chain — where sound leaves the rack. The left half of the panel is a mixer: two stereo pairs with level and a MONO / ST switch. The right half handles the display, headphones and main outputs.",
        "Main outputs are balanced on combo XLR / 6.35 mm connectors, so it plugs straight into a PA or audio interface without extra converters. Headphones have their own level and two jacks at once — for you and a bandmate.",
        "The built-in click (metronome) syncs to CLICK IN or USB and can be routed to headphones only, main out, USB, or everywhere. The audience doesn't hear it, the band does.",
      ],
    },
    useCases: [
      {
        t: { cs: "Živé hraní bez pultu", en: "Live without a desk" },
        d: {
          cs: "Symetrický výstup rovnou do PA — modulár se chová jako hotový nástroj s line výstupem.",
          en: "Balanced output straight to the PA — the modular behaves like a finished instrument with line out.",
        },
      },
      {
        t: { cs: "Klik jen pro kapelu", en: "Click for the band only" },
        d: {
          cs: "Metronom do sluchátek, ale ne do sálu. Pět zvuků kliku a nastavitelný routing.",
          en: "Metronome in the headphones, not in the hall. Five click sounds and flexible routing.",
        },
      },
      {
        t: { cs: "Nahrávání do počítače", en: "Recording to a computer" },
        d: {
          cs: "USB-C zvuková karta: mix z racku jde přímo do DAW, zpět přichází podklady.",
          en: "USB-C audio interface: the rack mix goes straight to the DAW, backing tracks come back.",
        },
      },
      {
        t: { cs: "Divadelní provoz", en: "Theatre playback" },
        d: {
          cs: "Přehrávání nahrávek z microSD a odposlech pro dva lidi najednou.",
          en: "Playback from microSD and monitoring for two people at once.",
        },
      },
    ],
    controls: {
      cs: [
        "MIX 1-2 a MIX 3-4 — vstupy IN 1R/2L a IN 3R/4L, hlasitost CH 1–4, přepínač MONO / ST",
        "4× CV IN, 2× GATE IN, CLICK IN",
        "USB LVL, tlačítka MUTE a LOCK",
        "OLED, slot microSD, enkodér ROUTE / CLK",
        "HP VOL + sluchátka 3,5 mm a 6,3 mm",
        "MAIN LVL, CLIP LED, OUT L / OUT R — XLR / TS combo",
        "USB-C, MIDI OUT (TRS)",
      ],
      en: [
        "MIX 1-2 and MIX 3-4 — IN 1R/2L and IN 3R/4L, CH 1–4 level, MONO / ST switch",
        "4× CV IN, 2× GATE IN, CLICK IN",
        "USB LVL, MUTE and LOCK buttons",
        "OLED, microSD slot, ROUTE / CLK encoder",
        "HP VOL + 3.5 mm and 6.3 mm headphones",
        "MAIN LVL, CLIP LED, OUT L / OUT R — XLR / TS combo",
        "USB-C, MIDI OUT (TRS)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "20 HP (101,30 mm) / 3U"),
      S("Mix", "Mixer", { cs: "4 kanály (2 stereo páry), MONO / ST", en: "4 channels (2 stereo pairs), MONO / ST" }, "doc", true),
      S("Rozlišení D/A převodníku", "D/A converter resolution", "24 bit", "doc", true),
      S("Vzorkovací frekvence", "Sample rate", "48 kHz", "doc", true),
      S("Dynamický rozsah D/A", "D/A dynamic range", "≈ 113 dB (typ.)", "ds", true),
      S("Hlavní výstup", "Main output", { cs: "symetrický, XLR / 6,35 mm TS combo", en: "balanced, XLR / 6.35 mm TS combo" }, "doc", true),
      S("Nominální výstupní úroveň", "Nominal output level", "+4 dBu", "doc", true),
      S("Maximální výstupní úroveň", "Maximum output level", "—", "tbd"),
      S("Výstupní impedance", "Output impedance", "—", "tbd"),
      S("Sluchátkový výstup", "Headphone output", { cs: "3,5 mm + 6,3 mm současně", en: "3.5 mm + 6.3 mm simultaneous" }),
      S("Dynamický rozsah sluch. zesilovače", "Headphone amp dynamic range", "≈ 120 dB (typ.)", "ds"),
      S("Doporučená impedance sluchátek", "Recommended headphone impedance", "—", "tbd"),
      S("Vstupní impedance audio vstupů", "Audio input impedance", "—", "tbd"),
      S("CV vstupy", "CV inputs", "4× ±10,24 V, 16 bit, 1 MΩ", "ds"),
      S("Klik", "Click", { cs: "5 zvuků; routing PHONES / MAIN / USB / ALL", en: "5 sounds; routing PHONES / MAIN / USB / ALL" }),
      S("USB", "USB", "USB-C — Audio Class + MIDI"),
      S("MIDI", "MIDI", "OUT — 3,5 mm TRS"),
      S("Záznam / přehrávání", "Record / playback", "microSD: WAV, MIDI, .clk"),
      S("Displej", "Display", "OLED 1,54″, 128 × 64"),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "—", "tbd", true),
    ],
    gallery: [
      { src: "assets/products/the-out/preview.png?v=20261130r21", cap: { cs: "Čelní panel — náhled", en: "Front panel — preview" } },
    ],
    related: ["the-in", "elements-v04"],
  },

  "elements-v04": {
    division: "AUD",
    name: "ELEMENTS v0.4",
    hp: "34 HP",
    serial: "DD-EL04 // REV 0.4",
    status: { cs: "Panel v0.4 + firmware", en: "Panel v0.4 + firmware" },
    image: "assets/products/elements-v04/split_panels_preview.png?v=20261130r21",
    tagline: {
      cs: "Modální syntezátor s fyzikálním modelováním — 2× Exciter, 8× Resonator, 480 MHz DSP.",
      en: "Modal physical modeling synthesizer — 2× Exciter, 8× Resonator, 480 MHz DSP.",
    },
    short: {
      cs: "Kompletní 34 HP hlas fyzikálního modelování: Classic & Industrial Exciter, 8 rezonátorů (Modal, String, Sympatické akordy, 2-Op FM, String Synth, Spektrální granulátor), 16bit CV a 24bit/48 kHz audio.",
      en: "Complete 34 HP physical modeling voice: Classic & Industrial Exciters, 8 resonators (Modal, String, Sympathetic Chords, 2-Op FM, String Synth, Spectral Granulator), 16-bit CV, and 24-bit/48 kHz audio.",
    },
    long: {
      cs: [
        "ELEMENTS v0.4 je kompletní 34 HP fyzikálně-modelovací syntezátor na jedné společné desce s dvoubarevným čelním panelem (20 HP černá část Exciter a 14 HP bílá část Resonator). Na rozdíl od subtraktivních syntezátorů nevytváří zvuk klasickými oscilátory, ale fyzikální interakcí zdroje energie (Exciter) a rezonančního tělesa (Resonator). Každý parametr má vlastní CV vstup s atenuvertorem (±8 V) a 16bitovým snímáním bez kvantizačních schodů.",
        "EXCITER 1 — CLASSIC (tlačítko Exciter Model): nabízí trojici průběžných i perkusivních generátorů buzení. BOW generuje třecí stick-slip vlnu přes dvoupólový LP filtr (Bow Level, Timbre od temné po agresivní smyčcovou ostrost). BLOW modeluje turbulentní proudění vzduchu skenující dechová spektra od flétny po píšťalu (Blow Level, Flow, Timbre). STRIKE nabízí perkusivní úder přecházející přes paličky (Soft Felt, Hard Rubber, Wood Stick, Hammer, Brush), trsátka (Plectrum / Pluck) až po odrazové částice (Bouncy Particles) s vlastním Timbre LP filtrem. Společný CONTOUR volí mezi jednorázovou AD obálkou (< 12:00) a drženým smyčcem ASR (> 12:00), spolu se Strength CV a tlačítkem Play.",
        "EXCITER 2 — INDUSTRIAL: přepíná všech 8 potenciometrů levé sekce na syrové průmyslové buzení bez použití jakýchkoli samplů (čisté DSP). FRICTION vytváří kovové tření a drnčení hřebenového filtru (Level, Tone), BURST generuje digitální granulární a bit-crushed šumové shluky s nastavitelnou hustotou a filtrem (Level, Density, Filter) a STRIKE nabízí 10 čistě syntetizovaných industriálních bicích a šumových enginů (HARDKICK, RUMBLE, ANVIL, CRUSHSNR, SHREDCLP, RAZORHAT, FMHAMMER, SUBZAP, GLITCH a INDNOISE s řízením Level, Model, Decay a Drive).",
        "RESONATOR 0–2 (tlačítko Resonator Model s LED indikací a pamětí): 0. Modal kombinuje 64 paralelních zero-delay feedback SVF filtrů (plynulý morf mezi strunou, trubicí, deskou, membránou a zvonem) spolu s 8 smyčcovými vlnovody a nelineární tabulkou BowTable. 1. String je 2048vzorkový disperzní vlnovod s 2-tap FIR DampingFilter a all-pass filtrem tuhosti StiffnessDelayLine. 2. Strings spojuje 5 paralelních sympatických vlnovodů s plynulým rozkladem intervalů přes knob Geometry (Unison → Oktávy → Kvinty → Trojzvuky).",
        "RESONATOR 3–4 (Sympatické akordy & Reverb struna): 3. Quantized Sympathetic Chords zamyká všech 5 sympatických strun přes parametr Geometry do 8 přesných půltónových akordových tabulek: Octave, Fifth, Sus4, Minor, Min7, Maj7, Maj9 a Fourths. 4. Dispersive String & Reverb posílá neharmonickou tuhou strunu přímo do vestavěného 4-tap all-pass algoritmického reverbu s nastavitelnou šířkou stereo dozvuku L/R.",
        "RESONATOR 5–7 & Easter Egg: 5. 2-Op FM Voice je dvouoperátorový sinusový FM hlas se zpětnou vazbou (−100 % až +100 %) a dvojitou obálkou doznění (Geometry = FM poměr, Brightness = modulační index). 6. Polyphonic String Synth vytváří 12hlasý ansámbl přes 3pásmový formantový filtr, stereo ensemble chorus a reverb. 7. Spectral Granulator je vícepásmová banka náhodně modulovaných rezonančních filtrů s fázově rozostřeným modálním reverbem. Skrytý Easter Egg Ominous Voice přidává duální 2op FM syntézu s 8× převzorkováním, FIR downsamplerem a Spatializerem.",
        "Audio vstupy & výstupní sekce Space: dva nezávislé 10 Vpp vstupy umožňují prohnat externí signál z racku nebo THE IN buď přes obálku a difuzér exciteru (Exciter IN), nebo přímo do tělesa rezonátoru (Resonator IN). Pět makro parametrů (Geometry, Brightness, Damping, Position pro potlačení harmonických uzlů, Space) řídí charakter tělesa a stereo výstup L/R (24 bit / 48 kHz) nabízí buď duální snímání se Space reverbem, nebo rozdělení na čistý Exciter (L) a Resonator (R).",
      ],
      en: [
        "ELEMENTS v0.4 is a complete 34 HP physical-modeling synthesizer on a single motherboard with a two-tone front panel (20 HP black Exciter side and 14 HP white Resonator side). Rather than subtractive oscillators and filters, it models sound as a physical interaction between an energy source (Exciter) and a resonant body (Resonator). Every parameter features a dedicated CV input with attenuverter (±8 V) sampled by 16-bit SAR ADCs with zero stepping.",
        "EXCITER 1 — CLASSIC (Exciter Model button): provides three continuous and percussive excitation engines. BOW produces stick-slip friction routed through a 2-pole LP filter (Bow Level, Timbre from dark rosin to scratchy bow). BLOW scans turbulent airflow spectra from flute to whistle (Blow Level, Flow, Timbre). STRIKE morphs across soft felt mallets, rubber beaters, wooden sticks, hammers, brushes, plectrum plucks, and bouncy particles with a 2-pole LP filter. CONTOUR sweeps from one-shot AD pluck (< 12:00) to sustained ASR bow (> 12:00) alongside Strength CV and Play.",
        "EXCITER 2 — INDUSTRIAL: remaps all 8 left-hand pots to raw pure-DSP industrial excitation with zero samples. FRICTION generates metal-on-metal scrape and comb feedback (Level, Tone), BURST fires digital granular and bit-crushed noise clusters (Level, Density, Filter), and STRIKE delivers 10 pure-DSP aggressive drum and noise engines (HARDKICK, RUMBLE, ANVIL, CRUSHSNR, SHREDCLP, RAZORHAT, FMHAMMER, SUBZAP, GLITCH, and INDNOISE).",
        "RESONATOR 0–2 (Resonator Model button with LED feedback & persistent memory): 0. Modal combines 64 parallel zero-delay feedback SVF band-pass filters (morphing seamlessly across string, tube, plate, membrane, and bell geometries) plus 8 bowed waveguides with nonlinear BowTable. 1. String implements a 2048-sample dispersive waveguide with 2-tap FIR DampingFilter and all-pass StiffnessDelayLine. 2. Strings stacks 5 parallel sympathetic waveguides with continuous Geometry chord spread.",
        "RESONATOR 3–4 (Quantized Chords & Reverb String): 3. Quantized Sympathetic Chords locks all 5 waveguide strings via Geometry across 8 semitone chord tables: Octave, Fifth, Sus4, Minor, Min7, Maj7, Maj9, and Fourths. 4. Dispersive String & Reverb feeds a stiff inharmonic waveguide straight into a 4-tap all-pass algorithmic stereo reverb with adjustable L/R width.",
        "RESONATOR 5–7 & Easter Egg: 5. 2-Op FM Voice builds a 2-operator sine FM carrier/modulator with −100% to +100% feedback and dual decay envelopes (Geometry = FM ratio, Brightness = mod index). 6. Polyphonic String Synth delivers a 12-voice ensemble through a 3-band formant filter, stereo chorus, and reverb. 7. Spectral Granulator runs a multiband randomly modulated resonant filter bank into a phase-smeared modal reverb. Hidden Easter Egg Ominous Voice adds a dual 2-op FM synth with 8× oversampling, FIR downsampler & Spatializer.",
        "External Audio & Space Output: two 10 Vpp audio inputs route external rack signals or THE IN either through the exciter envelope and diffuser (Exciter IN) or straight into the resonator body (Resonator IN). Five macro parameters (Geometry, Brightness, Damping, Position harmonic node sweep, and Space) shape the body, while the 24-bit/48 kHz L/R output provides dual-pickup stereo reverb or raw Exciter (L) / Resonator (R) split.",
      ],
    },
    useCases: [
      {
        t: { cs: "Akustické & organické nástroje", en: "Acoustic & organic instruments" },
        d: {
          cs: "Smyčce, dechy, drnkací struny i hybridní nástroje reagující na dynamiku (Strength) a 1 V/Oct stejně živě jako akustický nástroj.",
          en: "Bowed strings, winds, plucked bodies, and hybrid instruments responding dynamically to Strength and 1 V/Oct.",
        },
      },
      {
        t: { cs: "Industriální kov & perkuse", en: "Industrial metal & percussion" },
        d: {
          cs: "Přepni Exciter na Industrial (Friction / Burst / 10× pure-DSP bicí) a rezonátor na Modal nebo FM Voice pro agresivní kopáky, kovové údery a surový hluk.",
          en: "Switch Exciter to Industrial (Friction / Burst / 10× pure-DSP drum engines) with Modal or FM Voice for hard kicks, metallic hits, and raw noise.",
        },
      },
      {
        t: { cs: "Rings & Spectral Clouds v jednom", en: "Rings & Spectral Clouds in one" },
        d: {
          cs: "Přímý výběr ze 4 portovaných algoritmů Rings (Sympathetic, String+Reverb, FM, String Synth) i spektrálního granulátoru Kammerl Spectral Clouds.",
          en: "Direct access to 4 ported Rings engines (Sympathetic, String+Reverb, FM, String Synth) plus Kammerl Spectral Clouds.",
        },
      },
      {
        t: { cs: "Externí audio přes rezonátor", en: "External audio through resonator" },
        d: {
          cs: "Zapoj bicí automat, kytaru nebo hlas z THE IN do vstupu Resonator IN a nech je rozezvučet 64pásmovou kovovou nebo skleněnou deskou.",
          en: "Patch a drum machine, guitar, or vocals from THE IN into Resonator IN to excite a 64-mode plate, string, or glass body.",
        },
      },
    ],
    controls: {
      cs: [
        "EXCITER — Bow (Level, Timbre), Blow (Level, Flow, Timbre), Strike (Level, Mallet, Timbre) + Contour",
        "RESONATOR — Coarse, Fine, FM, Geometry, Brightness, Damping, Position, Space",
        "3 tlačítka — Play (manuální Gate/ladění), Exciter Model (Classic / Industrial), Resonator Model (8 algoritmů)",
        "CV vstupy s atenuvertory pro všechny parametry Exciteru i Resonatoru (16bit snímání)",
        "1 V/Oct, Gate, Strength, FM IN",
        "Audio vstupy: Exciter IN (přes obálku/difuzér) a Resonator IN (přímo do rezonátoru)",
        "Výstupy: Stereo Audio Out L / R (24bit / 48 kHz přes TI PCM3060 + OPA1664D)",
      ],
      en: [
        "EXCITER — Bow (Level, Timbre), Blow (Level, Flow, Timbre), Strike (Level, Mallet, Timbre) + Contour",
        "RESONATOR — Coarse, Fine, FM, Geometry, Brightness, Damping, Position, Space",
        "3 buttons — Play (manual Gate/tune), Exciter Model (Classic / Industrial), Resonator Model (8 algorithms)",
        "Dedicated CV inputs with attenuverters for all Exciter & Resonator parameters (16-bit sampling)",
        "1 V/Oct, Gate, Strength, FM IN",
        "Audio inputs: Exciter IN (via envelope/diffuser) and Resonator IN (direct into resonator)",
        "Outputs: Stereo Audio Out L / R (24-bit / 48 kHz via TI PCM3060 + OPA1664D)",
      ],
    },
    comparison: [
      {
        f: { cs: "Čelní panel", en: "Front panel" },
        orig: { cs: "Jednobarevný hliníkový panel 34 HP", en: "Single-color 34 HP aluminum panel" },
        v04: { cs: "Dvoubarevný PCB panel: černý Exciter + bílý Resonator (34 HP)", en: "Two-tone PCB panel: black Exciter + white Resonator (34 HP)" },
        imp: { cs: "Optické oddělení budiče a rezonátoru v estetice DECØY DEVICES", en: "Visual separation of exciter and resonator in DECØY DEVICES aesthetic" },
      },
      {
        f: { cs: "Výběr modelů (tlačítka)", en: "Model selection (buttons)" },
        orig: { cs: "1 tlačítko (Play); skryté přepínání kombinací", en: "1 button (Play); hidden combo switching" },
        v04: { cs: "3 tlačítka: Play + dedikovaný Exciter Model + Resonator Model s LED indikací", en: "3 buttons: Play + dedicated Exciter Model + Resonator Model with LED feedback" },
        imp: { cs: "Okamžité přepínání enginů na pódiu i automatické uložení do paměti", en: "Instant live model switching with automatic non-volatile memory save" },
      },
      {
        f: { cs: "Exciter modely", en: "Exciter engines" },
        orig: { cs: "1 sada (Classic Bow / Blow / Strike)", en: "1 engine (Classic Bow / Blow / Strike)" },
        v04: { cs: "2 sady: Classic + Industrial (Friction / Burst / 10× Pure-DSP Drum)", en: "2 engines: Classic + Industrial (Friction / Burst / 10× Pure-DSP Drum)" },
        imp: { cs: "Od akustických smyčců až po 9 industriálních bicích enginů a noise bez samplů", en: "From acoustic strings to 9 sample-free industrial drum engines & noise" },
      },
      {
        f: { cs: "Resonator algoritmy", en: "Resonator algorithms" },
        orig: { cs: "3 modely (Modal, String, Strings)", en: "3 models (Modal, String, Strings)" },
        v04: { cs: "8 modelů: Modal, String, Strings, Sympatické akordy, String+Rev, 2-Op FM, String Synth, Spektrální granulátor", en: "8 models: Modal, String, Strings, Quantized Chords, String+Rev, 2-Op FM, String Synth, Spectral Granulator" },
        imp: { cs: "Kvantizované akordy, FM hlas, string synth i spektrální granulace v jednom modulu", en: "Quantized chords, FM voice, string synth, and spectral granulation in one module" },
      },
      {
        f: { cs: "Výpočetní jádro (MCU)", en: "Processing core (MCU)" },
        orig: { cs: "STM32F405 @ 168 MHz (192 kB RAM, 1 MB Flash)", en: "STM32F405 @ 168 MHz (192 kB RAM, 1 MB Flash)" },
        v04: { cs: "STM32H743 @ 480 MHz (1 MB RAM, 2 MB Flash, L1 cache, 64bit FPU)", en: "STM32H743 @ 480 MHz (1 MB RAM, 2 MB Flash, L1 cache, double-precision FPU)" },
        imp: { cs: "2,85× vyšší takt, 5,3× více RAM pro delší buffery a náročné DSP algoritmy", en: "2.85× higher clock, 5.3× more RAM for larger delay/reverb buffers & complex DSP" },
      },
      {
        f: { cs: "Audio kodek & výstupní op-amp", en: "Audio codec & output stage" },
        orig: { cs: "Wolfson WM8731 (I2C) + LME49720", en: "Wolfson WM8731 (I2C) + LME49720" },
        v04: { cs: "TI PCM3060 (24bit, hardwarový režim) + TI OPA1664D (THD+N 0,00006 %)", en: "TI PCM3060 (24-bit, hardware mode) + TI OPA1664D (THD+N 0.00006%)" },
        imp: { cs: "Imunní vůči zásekům I2C sběrnice, nižší šumové dno a latence ~0,33 ms", en: "Immune to I2C bus hangs, lower noise floor, and ~0.33 ms audio latency" },
      },
      {
        f: { cs: "Rozlišení CV & potenciometrů", en: "CV & pot ADC resolution" },
        orig: { cs: "12 bit (4 096 kroků)", en: "12-bit (4,096 steps)" },
        v04: { cs: "16 bit SAR ADC (65 536 kroků) pro CV i všech 32 kanálů potenciometrů", en: "16-bit SAR ADC (65,536 steps) for CV inputs and all 32 pot channels" },
        imp: { cs: "16× jemnější snímání 1 V/Oct a naprosto plynulé otáčení knobů bez schodů", en: "16× finer 1 V/Oct tracking and completely smooth parameter sweeps" },
      },
      {
        f: { cs: "LED modulace (kamera/pódium)", en: "LED PWM (camera/stage)" },
        orig: { cs: "Nízkofrekvenční timer PWM", en: "Low-frequency timer PWM" },
        v04: { cs: "Vysokofrekvenční TIM1 PWM ≈ 133 kHz", en: "High-frequency TIM1 PWM ≈ 133 kHz" },
        imp: { cs: "Nulové blikání a pruhy na kameře při živém natáčení a projekcích", en: "Zero flicker or rolling shutter banding in video captures and stage rigs" },
      },
    ],
    specs: [
      S("Šířka / výška", "Width / height", "34 HP (172,5 mm × 128,5 mm) / 3U"),
      S("Hloubka modulu", "Module depth", "25 mm", "doc"),
      S("Architektura rezonátoru", "Resonator architecture", { cs: "8 algoritmů vč. 64 ZDF SVF filtrů, sympatických akordů, 2-Op FM, string synthu a spektrální granulace", en: "8 algorithms incl. 64 ZDF SVF modes, quantized chords, 2-Op FM, string synth & spectral granulator" }, "doc", true),
      S("Generátory exciteru", "Exciter generators", { cs: "2 enginy: Classic (Bow/Blow/Strike) & Industrial (Friction/Burst/Samples)", en: "2 engines: Classic (Bow/Blow/Strike) & Industrial (Friction/Burst/Samples)" }, "doc", true),
      S("Audio převodník & vzorkování", "Audio codec & sample rate", { cs: "24 bit / 48 kHz (TI PCM3060, latence ~0,33 ms)", en: "24-bit / 48 kHz (TI PCM3060, ~0.33 ms latency)" }, "doc", true),
      S("Výstupní zesilovač", "Output op-amp", "TI OPA1664D (THD+N 0,00006 %)", "ds"),
      S("Rozlišení CV & knobů", "CV & pot ADC resolution", { cs: "16 bit SAR ADC (65 536 kroků)", en: "16-bit SAR ADC (65,536 steps)" }, "doc", true),
      S("Pitch tracking", "Pitch tracking", { cs: "1 V/Oct + FM vstup s atenuvertorem", en: "1 V/Oct + FM input with attenuverter" }, "doc", true),
      S("CV vstupy — rozsah", "CV inputs — range", { cs: "±8 V (s atenuvertorem na každém vstupu)", en: "±8 V (attenuverter on every input)" }, "doc", true),
      S("Vstupní impedance", "Input impedance", "100 kΩ", "doc", true),
      S("Úroveň audio vstupů", "Audio input level", "10 Vpp (Exciter IN & Resonator IN)", "doc"),
      S("LED PWM frekvence", "LED PWM frequency", "≈ 133 kHz (flicker-free)", "doc"),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "130 mA / 10 mA", "doc", true),
    ],
    credit: {
      cs: "Vychází z Mutable Instruments Elements (Émilie Gillet, CC-BY-SA 3.0) — DECØY DEVICES v0.4.",
      en: "Based on Mutable Instruments Elements (Émilie Gillet, CC-BY-SA 3.0) — DECØY DEVICES v0.4.",
    },
    gallery: [
      { src: "assets/products/elements-v04/split_panels_preview.png?v=20261130r21", cap: { cs: "Čelní panel v0.4 (černý Exciter + bílý Resonator)", en: "Front panel v0.4 (black Exciter + white Resonator)" } },
      { src: "assets/products/elements-v04/Exciter_preview.png?v=20261130r21", cap: { cs: "Exciter panel (20 HP, černá)", en: "Exciter panel (20 HP, black)" } },
      { src: "assets/products/elements-v04/Resonator_preview.png?v=20261130r21", cap: { cs: "Resonator panel (14 HP, bílá)", en: "Resonator panel (14 HP, white)" } },
    ],
    related: ["the-in", "the-out", "cue-frames"],
  },

  /* ------------------------------------------------------- SVĚTLO */
  "dmx-out": {
    division: "LUX",
    name: "DMX_OUT",
    hp: "12 HP",
    serial: "DD-LX04 // LUX.4CH.DMX512",
    status: { cs: "Schéma + PCB + panel", en: "Schematic + PCB + panel" },
    image: "assets/products/dmx-out/preview.png?v=20261130r21",
    tagline: {
      cs: "Z napětí světlo. 512 kanálů jedním XLR.",
      en: "Voltage into light. 512 channels over one XLR.",
    },
    short: {
      cs: "Srdce světelného racku — převádí CV z patchbayů po síťových kabelech na DMX512.",
      en: "Heart of the lighting rack — turns CV from patchbays over network cables into DMX512.",
    },
    long: {
      cs: [
        "DMX_OUT propojuje modulární syntezátor se scénickým osvětlením. Cokoli, co v racku vytváří napětí — LFO, obálky, sekvencery, náhodné generátory — může přímo řídit stmívače, barvy a pohyb hlav.",
        "Aby rack nezarostl desítkami kabelů, CV se nesbírá jacky na tomto modulu, ale v samostatných Patchbay modulech (8 až 128 kanálů). Ty se k DMX_OUT připojují obyčejným stíněným síťovým kabelem. Čtyři porty znamenají až celé DMX univerzum — 512 kanálů.",
        "Každý port má vlastní DIP přepínač s počáteční DMX adresou, takže adresování zvládneš bez počítače i přímo na place. Poslední páčka zapíná testovací obrazec pro rychlou kontrolu světel. LED indikaci lze ztlumit pro tmavé jeviště.",
      ],
      en: [
        "DMX_OUT connects a modular synthesizer to stage lighting. Anything that produces voltage in the rack — LFOs, envelopes, sequencers, random generators — can directly drive dimmers, colours and moving heads.",
        "To keep the rack free of dozens of cables, CV isn't collected on this module but in separate Patchbay modules (8 to 128 channels), which connect to DMX_OUT with an ordinary shielded network cable. Four ports mean up to a full DMX universe — 512 channels.",
        "Each port has its own DIP switch for the DMX start address, so patching works without a computer, right on site. The last switch enables a test pattern for a quick fixture check. LED indicators can be dimmed for a dark stage.",
      ],
    },
    longMedia: {
      1: {
        src: "assets/diagrams/dmx-out-inline-patching.svg?v=20261117g",
        cap: {
          cs: "4× RJ45 link porty (až 512 kanálů), 4× 9bit DIP adresování + TEST a přepínač jasu FULL / DIM",
          en: "4× RJ45 link ports (up to 512 ch), 4× 9-bit DIP addressing + TEST, and FULL / DIM LED toggle",
        },
      },
    },
    useCases: [
      {
        t: { cs: "Světlo hraje s hudbou", en: "Light plays with the music" },
        d: {
          cs: "Stejná obálka, která otevírá filtr, rozsvítí reflektor — světlo a zvuk z jednoho zdroje.",
          en: "The same envelope that opens a filter fires a spotlight — light and sound from one source.",
        },
      },
      {
        t: { cs: "Divadelní inscenace", en: "Theatre productions" },
        d: {
          cs: "Pomalé přechody, dýchající světlo a náhodné změny řízené analogově místo cue listu.",
          en: "Slow fades, breathing light and random changes driven by voltage instead of a cue list.",
        },
      },
      {
        t: { cs: "Klub a festival", en: "Club and festival" },
        d: {
          cs: "Modulár jako světelný pult pro VJ/LJ — LFO synchronizované s tempem řídí celé rampy.",
          en: "The modular as a lighting desk for VJ/LJ — tempo-synced LFOs drive entire trusses.",
        },
      },
      {
        t: { cs: "Instalace", en: "Installations" },
        d: {
          cs: "Dlouhodobé site-specific instalace, kde se světlo řídí senzory převedenými na CV.",
          en: "Long-running site-specific installations where light follows sensors converted to CV.",
        },
      },
    ],
    controls: {
      cs: [
        "XLR-3 — DMX512 výstup + stavová LED",
        "4× LINK PORT (RJ45) s LED aktivity",
        "4× DIP přepínač 9 bitů — 8 bitů adresa, 9. bit TEST",
        "Přepínač jasu LED (plný / tlumený)",
      ],
      en: [
        "XLR-3 — DMX512 output + status LED",
        "4× LINK PORT (RJ45) with activity LEDs",
        "4× 9-bit DIP switch — 8 bits address, 9th bit TEST",
        "LED brightness switch (full / dimmed)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "12 HP / 3U"),
      S("Výstup", "Output", { cs: "DMX512-A (RS-485), XLR-3", en: "DMX512-A (RS-485), XLR-3" }, "doc", true),
      S("Přenosová rychlost", "Data rate", "250 kbit/s", "doc"),
      S("Počet kanálů", "Channel count", { cs: "až 512 (1 univerzum)", en: "up to 512 (1 universe)" }, "doc", true),
      S("Obnovovací frekvence", "Refresh rate", { cs: "≈ 44 Hz při 512 kanálech", en: "≈ 44 Hz at 512 channels" }, "doc"),
      S("Vstupy", "Inputs", { cs: "4× RJ45 link port (Patchbay 8–128 ch)", en: "4× RJ45 link port (Patchbay 8–128 ch)" }, "doc", true),
      S("Rozlišení snímání CV", "CV sampling resolution", { cs: "12 bit, s oversamplingem až 16 bit", en: "12 bit, up to 16 bit with oversampling" }, "doc", true),
      S("Vstupní impedance CV (Patchbay)", "CV input impedance (Patchbay)", "100 kΩ", "doc"),
      S("Šířka pásma CV (Patchbay)", "CV bandwidth (Patchbay)", "≈ 1,46 kHz (−3 dB)", "doc"),
      S("Adresování", "Addressing", { cs: "4× 9bit DIP — start. adresa na port + TEST", en: "4× 9-bit DIP — start address per port + TEST" }),
      S("Kabeláž", "Cabling", { cs: "stíněný Cat5e / Cat6", en: "shielded Cat5e / Cat6" }),
      S("Napájení", "Power", { cs: "pouze +12 V (−12 V nevyužito)", en: "+12 V only (−12 V unused)" }, "doc", true),
      S("Odběr +12 V", "Current draw +12 V", "—", "tbd", true),
    ],
    gallery: [
      { src: "assets/products/dmx-out/preview.png?v=20261130r21", cap: { cs: "Čelní panel — náhled", en: "Front panel — preview" } },
      { src: "assets/diagrams/dmx-out-pipeline.svg?v=20261117g", cap: { cs: "Převod CV na DMX512-A", en: "CV-to-DMX512-A pipeline" } },
    ],
    related: ["patchbay-8ch", "cue-frames", "lux-core"],
  },

  "patchbay-8ch": {
    division: "LUX",
    name: "PATCHBAY_8CH",
    hp: "8 HP",
    serial: "DD-LX05 // LUX.8CH.CV",
    status: { cs: "Schéma + PCB + 8 HP panel", en: "Schematic + PCB + 8 HP panel" },
    image: "assets/products/patchbay-8ch/preview.png?v=20261130r21",
    tagline: {
      cs: "Osm CV kanálů a jeden master fader do jednoho síťového kabelu.",
      en: "Eight CV channels and one master fader into a single network cable.",
    },
    short: {
      cs: "Kompaktní 8 HP vstupní expander pro DMX_OUT a LUX_CORE — převádí bipolární Eurorack napětí ±10 V na unipolární link 0–3,3 V přes RJ45 s dvoub. LED indikací a 45mm master faderem.",
      en: "Compact 8 HP input expander for DMX_OUT and LUX_CORE — scales bipolar ±10 V Eurorack CV down to a 0–3.3 V RJ45 link with bipolar LED metering and a 45 mm master fader.",
    },
    long: {
      cs: [
        "PATCHBAY_8CH slouží jako vstupní rozhraní světelné divize LUX. Místo tahání svazků patch kabelů přes celý rack zapojíte osm zdrojů CV (LFO, obálky, sekvencery) do 8 HP modulu a jedním stíněným Cat5e/Cat6 kabelem přes konektor RJ45 je pošlete přímo do DMX_OUT nebo LUX_CORE.",
        "Každý ze 8 vstupních kanálů má vstupní impedanci 100 kΩ a precizní rezistorovou váhovou síť (200 kΩ proti referenci −10 V z obvodu LM4040B10), která lineárně transformuje bipolární rozsah ±10 V na unipolární 0 až +3,3 V. Aktivní RC filtr (33 kΩ || 3,3 nF, f_c ≈ 1,46 kHz) na operačním zesilovači MCP6002 tlumí šum, zatímco klampovací diody BAT54S chrání analogové multiplexery.",
        "Každý kanál disponuje dvoustavovou bipolární LED indikací (červená / zelená podle polarity CV), zatímco integrovaný 45mm podsvícený fader Bourns PTL45 řídí společné celkové ztlumení (Master Dimmer) multiplexovaného signálu z obvodu MAX14662 (I²C adresa 0x4C) dříve, než odejde přes link port.",
      ],
      en: [
        "PATCHBAY_8CH is the front-end CV expander for the LUX lighting division. Instead of routing bundles of patch cables across your rack, plug eight CV sources (LFOs, envelopes, sequencers) into the 8 HP panel and send them over a single shielded Cat5e/Cat6 RJ45 cable directly into DMX_OUT or LUX_CORE.",
        "Each of the eight channels presents a 100 kΩ input impedance into a precision summing network referenced to −10 V (LM4040B10), linearly scaling bipolar ±10 V Eurorack signals into a unipolar 0–3.3 V ADC range. An active MCP6002 low-pass stage (33 kΩ || 3.3 nF, f_c ≈ 1.46 kHz) smooths noise, while BAT54S clamping diodes safeguard the multiplexer inputs.",
        "Every channel includes a bicolor polarity LED, and an illuminated 45 mm Bourns PTL45 fader acts as a global master dimmer across the multiplexed MAX14662 (I²C 0x4C) bus before the signal leaves through the RJ45 link port.",
      ],
    },
    useCases: [
      {
        t: { cs: "Rozšíření racku na jevišti", en: "Stage rack expansion" },
        d: {
          cs: "Umístěte Patchbay vedle modulátorů v libovolné řadě case a k DMX_OUT natáhněte jediný stíněný RJ45 kabel.",
          en: "Place the Patchbay right next to your modulation sources and run a single shielded RJ45 cable to DMX_OUT.",
        },
      },
      {
        t: { cs: "Okamžitý Master Blackout", en: "Instant Master Blackout" },
        d: {
          cs: "45mm fader plynule stáhne všech osm kanálů naráz — od jemných stmívání scény po rychlý výstřih tmy.",
          en: "The 45 mm fader smoothly scales all eight channels simultaneously from subtle dim fades to instant blackout.",
        },
      },
      {
        t: { cs: "Vizuální kontrola polarity", en: "Visual polarity check" },
        d: {
          cs: "Bipolární LED u každého jacku okamžitě ukáže kladnou i zápornou fázi LFO či obálek přímo na panelu.",
          en: "Per-channel bicolor LEDs instantly show both positive and negative LFO or envelope phases right on the panel.",
        },
      },
      {
        t: { cs: "Škálování až do univerza", en: "Scaling up to a full universe" },
        d: {
          cs: "Jeden ze čtyř modulů v rodině Patchbay (8 / 16 / 32 / 128 ch) — ideální pro kompaktní skiff sestavy.",
          en: "Smallest member of the Patchbay family (8 / 16 / 32 / 128 ch) — sized for compact performance skiffs.",
        },
      },
    ],
    controls: {
      cs: [
        "J1–J8 — 8× CV vstup (±10 V max, 3,5 mm TS jack)",
        "LED1–LED8 — 8× bipolární stavová LED (+ / − napětí)",
        "MASTER — 45 mm podsvícený tahový potenciometr (0–100 %)",
        "J9 — LUX RJ45 LINK PORT (stíněný 8P8C → DMX_OUT / LUX_CORE)",
      ],
      en: [
        "J1–J8 — 8× CV inputs (±10 V max, 3.5 mm TS jacks)",
        "LED1–LED8 — 8× bicolor polarity indicator LEDs (+ / − CV)",
        "MASTER — 45 mm illuminated slide fader (0–100% attenuation)",
        "J9 — LUX RJ45 LINK PORT (shielded 8P8C → DMX_OUT / LUX_CORE)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "8 HP / 3U (40,44 × 128,5 mm)"),
      S("Počet kanálů", "Channel count", { cs: "8 analogových CV vstupů", en: "8 analog CV inputs" }, "doc", true),
      S("Rozsah vstupu CV", "CV input range", "±10 V (škálování na 0–3,3 V)", "doc", true),
      S("Vstupní impedance", "Input impedance", "100 kΩ", "doc", true),
      S("Šířka pásma (−3 dB)", "Bandwidth (−3 dB)", "≈ 1,46 kHz (33 kΩ || 3,3 nF, MCP6002)", "doc", true),
      S("Master fader", "Master fader", "Bourns PTL45-10R0 (45 mm, lineární 10 kΩ)", "doc", true),
      S("Multiplexer / sběrnice", "Multiplexer / bus", "MAX14662 (8:1 SPST, I²C adresa 0x4C)", "doc"),
      S("Reference & LDO", "Reference & LDO", "LM4040B10 (−10 V) + LM1117-3.3 (+3,3 V)", "doc"),
      S("Výstupní port", "Link port", { cs: "1× stíněný RJ45 (Cat5e/Cat6)", en: "1× shielded RJ45 (Cat5e/Cat6)" }, "doc", true),
      S("Napájení", "Power supply", { cs: "Eurorack +12 V / −12 V (ochrana 1N5819WS)", en: "Eurorack +12 V / −12 V (1N5819WS reverse-protected)" }, "doc", true),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "—", "tbd", true),
    ],
    gallery: [
      { src: "assets/products/patchbay-8ch/preview.png?v=20261130r21", cap: { cs: "Čelní panel 8 HP — náhled", en: "8 HP front panel — preview" } },
    ],
    related: ["dmx-out", "patchbay-16ch", "lux-core", "cue-frames"],
  },

  "patchbay-16ch": {
    division: "LUX",
    name: "PATCHBAY_16CH",
    hp: "12 HP",
    serial: "DD-LX06 // LUX.16CH.CV",
    status: { cs: "Rozpracováno (8+8 ch + 12 HP panel)", en: "Work in progress (16 ch + 12 HP panel)" },
    image: "assets/products/patchbay-16ch/preview.png?v=20261130r21",
    tagline: {
      cs: "Šestnáct CV kanálů a master fader po jediném Cat5/Cat6 kabelu.",
      en: "Sixteen CV channels and a master fader down a single Cat5/Cat6 cable.",
    },
    short: {
      cs: "12 HP šestnáctikanálový vstupní CV expandér pro DMX_OUT a LUX_CORE se dvěma sloupci bipolárních LED, dvěma multiplexery MAX14662 a 45mm master faderem.",
      en: "12 HP 16-channel CV input expander for DMX_OUT and LUX_CORE with dual 8-channel LED columns, twin MAX14662 multiplexers, and a 45 mm master fader.",
    },
    long: {
      cs: [
        "PATCHBAY_16CH zdvojnásobuje kapacitu kompaktního 8kanálového modulu v šířce pouhých 12 HP. Do jednoho stíněného RJ45 linku k modulům DMX_OUT nebo LUX_CORE soustředí rovnou šestnáct bipolárních Eurorack vstupů (±10 V) rozdělených do dvou přehledných bank po osmi kanálech (CH 01–08 a CH 09–16).",
        "Oba analogové bloky sdílejí napájecí větev (±12 V s Schottky ochranou 1N5819WS, LDO regulátorem LM1117LD-3.3 a −10 V referencí LM4040B10), přičemž každý kanál má vlastní váhovou síť 100 kΩ / 200 kΩ / 33 kΩ na CMOS zesilovačích MCP6002 (dolní propust 3,3 nF) a dvoustavovou LED indikaci polarity buzenou obvody LM358AS.",
        "Přepínání šestnácti kanálů zajišťuje dvojice osmikanálových I²C multiplexerů MAX14662 připojených ke společné analogové sběrnici přes 45mm podsvícený Master fader Bourns PTL45-10R0. Modul je momentálně ve fázi rozpracovaného návrhu desky (Rev 0.1).",
      ],
      en: [
        "PATCHBAY_16CH doubles the channel density of the 8 HP expander into a single 12 HP panel. It consolidates sixteen bipolar Eurorack CV inputs (±10 V) arranged in two 8-channel columns (CH 01–08 and CH 09–16) onto a single shielded RJ45 cable connected to DMX_OUT or LUX_CORE.",
        "Both 8-channel banks share a protected ±12 V supply (1N5819WS Schottky diodes, LM1117LD-3.3 regulator, and LM4040B10 −10 V reference), with per-channel 100 kΩ / 200 kΩ / 33 kΩ scaling stages on MCP6002 op-amps (3.3 nF low-pass filter) and LM358AS-driven bicolor polarity LEDs.",
        "Channel scanning is handled by twin MAX14662 I²C 8:1 analog switches feeding a shared illuminated 45 mm Bourns PTL45-10R0 Master Dimmer fader before the RJ45 link port. The module is currently an active hardware prototype (Rev 0.1).",
      ],
    },
    useCases: [
      {
        t: { cs: "Kompletní světelná banka v 12 HP", en: "Full lighting bank in 12 HP" },
        d: {
          cs: "Šestnáct nezávislých DMX parametrů (barvy RGBW, dimmery, goba, Pan/Tilt) obsloužíte jedním kompaktním modulem.",
          en: "Drive sixteen independent DMX parameters (RGBW washes, dimmers, gobos, Pan/Tilt) from one 12 HP module.",
        },
      },
      {
        t: { cs: "Společné stažení celé skupiny", en: "Master group fade" },
        d: {
          cs: "Jediným 45mm táhlem plynule ztlumíte všech 16 vstupních kanálů současně přímo před vstupem do ADC.",
          en: "Fade all 16 channels smoothly from a single 45 mm slider ahead of the link ADC.",
        },
      },
      {
        t: { cs: "Dvě oddělené banky 1–8 / 9–16", en: "Split 1–8 / 9–16 banks" },
        d: {
          cs: "Vertikální sloupcové uspořádání se stavovými LED usnadňuje rychlé přepojování v temném racku.",
          en: "Two vertical columns with paired LEDs make patching fast and legible on dark stages.",
        },
      },
      {
        t: { cs: "Škálování až do 512 kanálů", en: "Scaling up to 512 channels" },
        d: {
          cs: "Čtyři porty na DMX_OUT zvládnou více Patchbay modulů paralelně po běžných ethernetových kabelech.",
          en: "Combine multiple Patchbay units across DMX_OUT's four ports using ordinary Cat5e/Cat6 cables.",
        },
      },
    ],
    controls: {
      cs: [
        "J1–J8 (2× banka) — 16× CV vstup (±10 V, 3,5 mm TS jack)",
        "LED1–LED8 (2× sloupec) — 16× bipolární stavová LED (+ / − napětí)",
        "MASTER — 45 mm podsvícený tahový potenciometr (Bourns PTL45-10R0)",
        "J9 — LUX RJ45 LINK PORT (stíněný 8P8C → DMX_OUT / LUX_CORE)",
      ],
      en: [
        "J1–J8 (2× banks) — 16× CV inputs (±10 V, 3.5 mm TS jacks)",
        "LED1–LED8 (2× columns) — 16× bicolor polarity LEDs (+ / − CV)",
        "MASTER — 45 mm illuminated slide fader (Bourns PTL45-10R0)",
        "J9 — LUX RJ45 LINK PORT (shielded 8P8C → DMX_OUT / LUX_CORE)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "12 HP / 3U (60,76 × 128,5 mm)"),
      S("Počet kanálů", "Channel count", { cs: "16 analogových CV vstupů (2× banka 8 ch)", en: "16 analog CV inputs (2× 8-ch banks)" }, "doc", true),
      S("Rozsah vstupu CV", "CV input range", "±10 V (škálování na 0–3,3 V)", "doc", true),
      S("Vstupní impedance", "Input impedance", "100 kΩ", "doc"),
      S("Šířka pásma (−3 dB)", "Bandwidth (−3 dB)", "≈ 1,46 kHz (33 kΩ || 3,3 nF, MCP6002)", "doc"),
      S("Master fader", "Master fader", "Bourns PTL45-10R0 (45 mm, 10 kΩ lin.)", "doc", true),
      S("Multiplexery", "Multiplexers", "2× MAX14662 (I²C 8:1 analogový spínač)", "doc"),
      S("Reference & LDO", "Reference & LDO", "LM4040B10 (−10 V) + LM1117LD-3.3 (+3,3 V)", "doc"),
      S("Výstupní port", "Link port", { cs: "1× stíněný RJ45 (Cat5e/Cat6)", en: "1× shielded RJ45 (Cat5e/Cat6)" }, "doc", true),
      S("Napájení", "Power supply", { cs: "Eurorack ±12 V (Schottky 1N5819WS)", en: "Eurorack ±12 V (1N5819WS Schottky)" }, "doc"),
      S("Stav návrhu", "Design status", { cs: "Rozpracováno — návrh PCB před finální revizí", en: "Work in progress — PCB prior to final audit" }, "tbd", true),
    ],
    gallery: [
      { src: "assets/products/patchbay-16ch/preview.png?v=20261130r21", cap: { cs: "Čelní panel 12 HP — náhled", en: "12 HP front panel — preview" } },
    ],
    related: ["patchbay-8ch", "dmx-out", "lux-core"],
  },

  "lux-core": {
    division: "LUX",
    name: "LUX_CORE",
    hp: "14 HP",
    serial: "DD-LC01 // LUX-CORE-H7",
    status: { cs: "Koncept + panel", en: "Concept + panel" },
    image: "assets/products/lux-core/preview.png?v=20261130r21",
    tagline: {
      cs: "Looper pro světlo. Nahraj, zpomal, otoč.",
      en: "A looper for light. Record, slow down, reverse.",
    },
    short: {
      cs: "Nahrává DMX pohyby, zpomaluje a obrací čas, prolíná scény a rozumí typům svítidel.",
      en: "Records DMX movement, slows and reverses time, blends scenes and understands fixture types.",
    },
    long: {
      cs: [
        "LUX_CORE pracuje se světlem jako páskový looper se zvukem. Nahraješ pohyb hlav, barevné přechody nebo stroboskop a pak smyčku zpomalíš, zrychlíš, zastavíš nebo pustíš pozpátku — ručně i napětím z racku.",
        "Klíčem je knihovna profilů svítidel. Modul ví, který kanál je stmívač, který 16bitový Pan/Tilt a který gobo kolo. Při zpomalení proto pohyb hlavy plynule interpoluje, zatímco gobo a barevné kolo přeskakují čistě mezi polohami a nezastaví se mezi nimi.",
        "Vstupy přijímá současně z Patchbay modulů (RJ45) i z DMX pultu nebo DMX_OUT (XLR) a umí je slučovat — například nahranou trajektorii doplnit živým LFO z moduláru.",
      ],
      en: [
        "LUX_CORE treats light the way a tape looper treats sound. Record moving-head paths, colour fades or strobe bursts, then slow the loop down, speed it up, freeze it or play it backwards — by hand or with voltage from the rack.",
        "The key is a fixture-profile library. The module knows which channel is a dimmer, which is 16-bit Pan/Tilt and which is a gobo wheel. When slowed down, head movement is smoothly interpolated while gobo and colour wheels snap cleanly between slots instead of stopping halfway.",
        "It takes input from Patchbay modules (RJ45) and from a DMX desk or DMX_OUT (XLR) at the same time, and merges them — for example adding a live LFO from the modular on top of a recorded path.",
      ],
    },
    useCases: [
      {
        t: { cs: "Choreografie hlav", en: "Moving-head choreography" },
        d: {
          cs: "Nahraj trajektorii jednou, pak ji vrstvi, zpomaluj a rozkládej vlnou přes více svítidel.",
          en: "Record a path once, then layer it, slow it and fan it out as a wave across fixtures.",
        },
      },
      {
        t: { cs: "Zpomalený čas", en: "Slow motion" },
        d: {
          cs: "Plynulé zpomalení až na desetinu rychlosti bez schodů — vhodné pro taneční a divadelní scény.",
          en: "Smooth slow-down to a tenth of the speed without stepping — great for dance and theatre.",
        },
      },
      {
        t: { cs: "Rytmický stroboskop", en: "Rhythmic strobe" },
        d: {
          cs: "Zkrácení smyčky na desítky milisekund a synchronizace s clockem z racku.",
          en: "Shrink the loop to tens of milliseconds and sync it to the rack clock.",
        },
      },
      {
        t: { cs: "Slučování zdrojů", en: "Merging sources" },
        d: {
          cs: "DMX z pultu + CV z moduláru v jednom výstupu (HTP, LTP, prolínání, maskování).",
          en: "DMX from a desk + CV from the modular in one output (HTP, LTP, crossfade, masking).",
        },
      },
    ],
    controls: {
      cs: [
        "OLED, enkodér SELECT, tlačítka PROF a PATCH, slot microSD",
        "SPEED (střed), START, LENGTH",
        "REC, PLAY, DUB, CLR + LED smyčky",
        "CV matice 3×3: CLK, REC, SPEED, START, LEN, BLEND, DIM CV, FIXT CV, EOC OUT",
        "PATCH RJ45 IN, DMX IN (XLR), DMX OUT (XLR)",
      ],
      en: [
        "OLED, SELECT encoder, PROF and PATCH buttons, microSD slot",
        "SPEED (center), START, LENGTH",
        "REC, PLAY, DUB, CLR + loop LED",
        "3×3 CV matrix: CLK, REC, SPEED, START, LEN, BLEND, DIM CV, FIXT CV, EOC OUT",
        "PATCH RJ45 IN, DMX IN (XLR), DMX OUT (XLR)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "14 HP (70,9 mm) / 3U"),
      S("DMX vstup / výstup", "DMX in / out", { cs: "XLR-3, galvanicky oddělené", en: "XLR-3, galvanically isolated" }, "doc", true),
      S("DMX univerzum", "DMX universe", { cs: "512 kanálů, 250 kbit/s", en: "512 channels, 250 kbit/s" }, "doc"),
      S("Patchbay vstup", "Patchbay input", "RJ45 (Patchbay 8–128 ch)"),
      S("Rozlišení záznamu", "Recording resolution", { cs: "44 / 88 snímků/s", en: "44 / 88 frames/s" }, "doc", true),
      S("Interní interpolace", "Internal interpolation", "200 Hz, 16 bit Pan/Tilt", "doc", true),
      S("Rychlost přehrávání", "Playback speed", "−200 % … 0 % (freeze) … +200 %", "doc", true),
      S("Délka smyčky", "Loop length", "25 ms – 120 s", "doc", true),
      S("Prolnutí smyčky", "Loop crossfade", "0 – 500 ms", "doc"),
      S("Režimy slučování", "Merge modes", "HTP, LTP, Blend CV, Additive, Mask"),
      S("CV vstupy", "CV inputs", "8× ±10 V", "doc"),
      S("Vstupní impedance CV", "CV input impedance", "—", "tbd"),
      S("EOC výstup", "EOC output", "trigger +5 V"),
      S("Displej", "Display", "OLED 1,54″, 128 × 64"),
      S("Úložiště", "Storage", { cs: "microSD — profily svítidel, banky smyček", en: "microSD — fixture profiles, loop banks" }),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "—", "tbd", true),
    ],
    gallery: [
      { src: "assets/products/lux-core/preview.png?v=20261130r21", cap: { cs: "Čelní panel — náhled", en: "Front panel — preview" } },
    ],
    related: ["patchbay-8ch", "dmx-out", "cue-frames"],
  },

  "cue-frames": {
    division: "LUX",
    divisions: ["LUX", "AUD"],
    name: "CUE_FRAMES",
    hp: "22 HP",
    serial: "DD-CF01 // 8CH.DAC",
    status: { cs: "Schéma + 22 HP panel (LUX / AUD)", en: "Schematic + 22 HP panel (LUX / AUD)" },
    image: "assets/products/cue-frames/preview.png?v=20261130r21",
    imageByDiv: {
      LUX: "assets/products/cue-frames/preview.png?v=20261130r21",
      AUD: "assets/products/cue-frames/preview_black.png?v=20261130r21",
      VID: "assets/products/cue-frames/preview.png?v=20261130r21",
    },
    tagline: {
      cs: "Osm knobů. Osm enginů na STM32F765. Jeden firmware pro světlo i zvuk.",
      en: "Eight knobs. Eight STM32F765 engines. One firmware for light and sound.",
    },
    short: {
      cs: "22 HP: 32 scén s morfem (Keyframer), krokový sekvencer, Random Sampler, Tidal Modulator, Poly-LFO, Euclidean, 8kanálový Function Generator i 16oscilátorový Poly VCO — plus hardwarově přepínané výstupy SUM 1-4 a SUM ALL.",
      en: "22 HP: 32 morphing cues (Keyframer), Step Sequencer, Random Sampler, Tidal Modulator, Poly-LFO, Euclidean, 8-channel Function Generator, and 16-oscillator Poly VCO — plus hardware-switched SUM 1-4 and SUM ALL outputs.",
    },
    long: {
      cs: [
        "CUE_FRAMES je univerzální 22 HP osmikanálový CV/audio modul na STM32F765VIT6 (Cortex-M7 @ 216 MHz) se stejným hardwarem i firmwarem pro divize Světlo (bílý LUX panel) i Zvuk (černý AUD panel). Panel nabízí 16 jacků včetně samostatných vstupů CLOCK a RESET, tlačítka MOD a OPT, indikační LED CUE u ADD/DEL a ikony 8 režimů přímo nad potenciometry CH 1–8.",
        "Chytré analogové sčítání a sjednocené ovládání: výstup SUM 1-4 trvale sčítá kanály 1–4, zatímco SUM ALL v nezapojeném stavu SUM 1-4 sčítá všech 8 kanálů (CH 1–8) a po zasunutí kabelu do SUM 1-4 automaticky čistě v analogu (izolovaný spínací kontakt + TMUX6119) vyloučí kanály 1–4 a sčítá pouze CH 5–8. Společná výstupní pipeline nabízí pickup potenciometrů, per-channel routing bez smyček, slew limiter, nezávislou kalibraci výstupů a USB-C správu 32 presetů.",
        "1. KEYFRAMER (CUES): až 32 scén ukládaných přes ADD/DEL (ADD ukládá aktuální výstupní hodnoty). 1:SHAPE volí křivku interpolace pro každý kanál (Linear, Exponential, Logarithmic, Step), 2:RATE rychlost auto-morfu, 3:SPREAD časový rozptyl kanálů (Fixture Fan), 4:SHIFT posun scény, 5:STEPS počet aktivních scén (2–32), 6:GLIDE vyhlazení (Pan/Tilt), 7:LOOP směr průchodu (Forward, Reverse, Ping-Pong, Random), 8:RANGE rozsah (0–5 V / 0–10 V).",
        "2. STEP SEQUENCER (SEQ): 8krokový sekvencer, kde knoby CH 1–8 nastavují napětí kroků 1–8 a na OUT 1–8 je aktivní krok (SUM ALL dává souhrnnou sekvenci). 1:SHAPE volí tvar výstupu kroku (Trigger 2 ms, Short Gate 25 %, Half Gate 50 %, Long Gate 75 %, Full Legato 100 %, Step CV Level), 2:RATE interní hodiny / dělička, 3:SPREAD rozptyl délek brány, 4:SHIFT transpozice/posun kroků, 5:STEPS délka sekvence (2–8 kroků), 6:GLIDE portamento mezi kroky, 7:LOOP směr (Forward, Reverse, Pendulum, Ping-Pong, Random Walk, Random), 8:RANGE napěťový rozsah.",
        "3. RANDOM SAMPLER: 8kanálový generátor náhody s Déjà Vu smyčkou (knob FRAME vlevo = stále nové hodnoty, uprostřed 12:00 = zamčená smyčka, vpravo = mutace zamčené smyčky). 1:SHAPE volí pravděpodobnostní rozdělení (Uniform Stepped, Bell / Gaussian, Bi-Modal Extremes, Stepped Ramp, Smooth Drift), 2:RATE rychlost hodin, 3:SPREAD rozptyl napětí CH 1–8, 4:SHIFT těžiště (Bias), 5:STEPS kvantizace stupnic (Unquantized, Chromatic, Major, Minor, Pentatonic, Whole-Tone, Octaves + 5ths), 6:GLIDE slew, 7:LOOP délka smyčky (2–16 kroků), 8:RANGE rozsah.",
        "4. TIDAL MODULATOR: 8 vzájemně provázaných funkčních generátorů v LFO i audio pásmu (V/OCT). 1:SHAPE volí tvar vlny (Triangle / Saw / Ramp, Sine, Exponential, Logarithmic, Wavefolded, Sub-Harmonic), 2:RATE základní frekvence, 3:SPREAD rozptyl poměrů frekvencí, 4:SHIFT sklon/symetrie (Attack/Decay Tilt), 5:STEPS sady poměrů (Free, Octaves ÷4..×4, 5ths & Octaves, Harmonic Series, Prime Ratios, Golden Ratio φ), 6:GLIDE wavefolder / vyhlazení, 7:LOOP režim (AD One-Shot, Looping Cycle, AR Gated), 8:RANGE (0–10 V / ±5 V).",
        "5. POLY LFO: 8 fázově rozložených LFO napojených na centrální ClockEngine a ResetEngine (dělení/násobení 1/16..8×, fázový reset přes RESET). 1:SHAPE volí průběh vlny (Sine, Triangle, Ramp Up, Ramp Down, Square, Sample & Hold, Smooth Random), 2:RATE frekvence / násobič hodin, 3:SPREAD frekvenční/rytmický rozptyl, 4:SHIFT symetrie vlny, 5:STEPS děličky clocku (1/16..8×), 6:GLIDE vyhlazení hran, 7:LOOP synchronizace (Free-Run, CLOCK Sync, RESET Phase), 8:RANGE (0–10 V / ±5 V).",
        "6. EUCLIDEAN: 8× Euklidovský rytmický generátor (knoby nastavují počet úderů na kanálech 1–8, FRAME rotuje rytmy, RESET nuluje pozice všech stop). 1:SHAPE volí tvar pulzu/obálky (1 ms Trigger, 10 ms Gate, 50 % Gate, Fast Decay Env, Log Decay Env), 2:RATE dělička hodin, 3:SPREAD rozptyl hustoty úderů, 4:SHIFT globální rotace (0–15), 5:STEPS délka cyklu (4–16 kroků), 6:GLIDE délka doznění, 7:LOOP polyrytmický režim (Standard Euclidean, Inverted Rests, Alternating, Accented Downbeat), 8:RANGE úroveň (0–5 V / 0–10 V).",
        "7. FUNCTION GENERATOR: 8 nezávislých obálek a tvarovaných CV generátorů (1 ms – 30 s) s plynulým bezskokovým morfingem křivek (Logarithmic, Exponential, Linear, S-Curve, Custom 17-point) a režimy AD, AR, ASR, LOOP, ONE-SHOT a GATE. Kanály lze vzájemně řetězit přes EOR/EOF události (s ochranou proti smyčkám v DAG grafu), fázově posouvat, zpožďovat (0–5 s), synchronizovat s CLOCK/RESET nebo využít jako interní modulační zdroje pro jiné kanály.",
        "8. POLY VCO: 16oscilátorový polyfonní aditivní/FM/wavefold syntezátor běžící při 2× převzorkování (96 kHz → 48 kHz) přes dedikovaný 24bitový Audio DAC (PCM5102A), přičemž všech 8 CV výstupů OUT 1–8 zůstává plně aktivních. Parametry ROOT (+ V/OCT), SCALE (16 vestavěných + 8 uživatelských harmonických i neharmonických spekter včetně zvonů a Zlatého řezu φ), SPREAD, DETUNE, TWIST (phase distortion), WARP (ADAA wavefolding), CROSS FM (thru-zero PM), FREEZE (Ratio / Absolute) a MIX.",
      ],
      en: [
        "CUE_FRAMES is a universal 22 HP 8-channel CV/audio module powered by STM32F765VIT6 (Cortex-M7 @ 216 MHz), sharing identical hardware and firmware across Light (matte white LUX panel) and Sound (matte black AUD panel). The 22 HP front panel provides 16 jacks including dedicated CLOCK and RESET inputs, MOD and OPT buttons, the CUE LED beside ADD/DEL, and the 8 mode icons positioned directly above potentiometers CH 1–8.",
        "Smart analog summing & unified control: SUM 1-4 permanently sums channels 1–4, while SUM ALL sums all 8 channels (CH 1–8) when SUM 1-4 is unplugged and automatically excludes CH 1–4 in hardware (isolated switch contact + TMUX6119) to output only CH 5–8 when SUM 1-4 is patched. A shared output pipeline provides pot pickup mode, loop-free channel routing, time-based slew limiting, per-channel DAC calibration, and USB-C management for 32+ CRC-protected presets.",
        "1. KEYFRAMER (CUES): up to 32 scenes stored via ADD/DEL (ADD captures current output values). 1:SHAPE selects per-channel interpolation (Linear, Exponential, Logarithmic, Step), 2:RATE auto-morph speed, 3:SPREAD fixture fan timing, 4:SHIFT scene offset, 5:STEPS active cue count (2–32), 6:GLIDE slew/inertia (Pan/Tilt), 7:LOOP playback direction (Forward, Reverse, Ping-Pong, Random), 8:RANGE scale (0–5 V / 0–10 V).",
        "2. STEP SEQUENCER (SEQ): 8-step sequencer where CH 1–8 set step levels and OUT 1–8 output the active step (SUM ALL provides the combined sequence CV). 1:SHAPE selects step output shape (Trigger 2 ms, Short Gate 25%, Half Gate 50%, Long Gate 75%, Full Legato 100%, Step CV Level), 2:RATE clock rate/divider, 3:SPREAD gate-width spread, 4:SHIFT step/pitch transpose, 5:STEPS sequence length (2–8), 6:GLIDE portamento, 7:LOOP direction (Forward, Reverse, Pendulum, Ping-Pong, Random Walk, Random), 8:RANGE output scale.",
        "3. RANDOM SAMPLER: 8-channel random shift register with Déjà Vu loop (FRAME CCW = fresh values, 12:00 = locked loop, CW = random mutation). 1:SHAPE selects probability distribution (Uniform Stepped, Bell / Gaussian, Bi-Modal Extremes, Stepped Ramp, Smooth Drift), 2:RATE clock rate, 3:SPREAD voltage spread across CH 1–8, 4:SHIFT voltage bias, 5:STEPS quantizer scales (Unquantized, Chromatic, Major, Minor, Pentatonic, Whole-Tone, Octaves + 5ths), 6:GLIDE slew, 7:LOOP loop length (2–16 steps), 8:RANGE output scale.",
        "4. TIDAL MODULATOR: 8 phase-coupled function generators at LFO or audio rates (V/OCT). 1:SHAPE selects waveshape (Triangle / Saw / Ramp, Sine, Exponential, Logarithmic, Wavefolded, Sub-Harmonic), 2:RATE base frequency, 3:SPREAD frequency ratio spread, 4:SHIFT attack/decay tilt, 5:STEPS ratio sets (Free, Octaves ÷4..×4, 5ths & Octaves, Harmonic Series, Prime Ratios, Golden Ratio φ), 6:GLIDE wavefolder / smoothness, 7:LOOP cycle mode (AD One-Shot, Looping Cycle, AR Gated), 8:RANGE (0–10 V / ±5 V).",
        "5. POLY LFO: 8 phase-spread LFOs driven by the centralized ClockEngine and ResetEngine (1/16..8× divisions/multiplications, deterministic phase reset). 1:SHAPE selects LFO waveforms (Sine, Triangle, Ramp Up, Ramp Down, Square, Sample & Hold, Smooth Random), 2:RATE frequency / clock multiplier, 3:SPREAD rhythmic/frequency spread, 4:SHIFT wave symmetry, 5:STEPS clock divisions (1/16..8×), 6:GLIDE edge slew, 7:LOOP sync mode (Free-Run, CLOCK Sync, RESET Phase), 8:RANGE (0–10 V / ±5 V).",
        "6. EUCLIDEAN: 8× Euclidean rhythm generator (CH 1–8 set hits per channel, FRAME rotates patterns, RESET resets all patterns). 1:SHAPE selects pulse/envelope shape (1 ms Trigger, 10 ms Gate, 50% Gate, Fast Decay Env, Log Decay Env), 2:RATE clock divider, 3:SPREAD hit density spread, 4:SHIFT global pattern rotation (0–15), 5:STEPS cycle length (4–16), 6:GLIDE decay/slew, 7:LOOP polyrhythm mode (Standard Euclidean, Inverted Rests, Alternating, Accented Downbeat), 8:RANGE gate level (0–5 V / 0–10 V).",
        "7. FUNCTION GENERATOR: 8 independent envelope and shaped CV generators (1 ms – 30 s) with glitch-free continuous curve morphing (Logarithmic, Exponential, Linear, S-Curve, Custom 17-point) across AD, AR, ASR, LOOP, ONE-SHOT, and GATE modes. Supports EOR/EOF channel chaining (with DAG cycle prevention), delay (0–5 s), phase offset, CLOCK/RESET sync, and cross-channel internal modulation.",
        "8. POLY VCO: 16-oscillator polyphonic additive/FM/wavefold synthesizer running 2× oversampled (96 kHz → 48 kHz) through a dedicated 24-bit Audio DAC (PCM5102A), keeping all 8 CV outputs OUT 1–8 fully active. Features ROOT (+ V/OCT), SCALE (16 built-in + 8 custom harmonic & inharmonic/bell/Golden Ratio φ spectra), SPREAD, DETUNE, TWIST (phase distortion), WARP (ADAA wavefolding), CROSS FM (thru-zero PM), FREEZE (Ratio / Absolute), and MIX.",
      ],
    },
    longMedia: {
      1: {
        srcByDiv: {
          LUX: "assets/diagrams/cue-frames-inline-panel-sum-lux.svg?v=20261118",
          AUD: "assets/diagrams/cue-frames-inline-panel-sum-aud.svg?v=20261118",
        },
        cap: {
          cs: "Architektura STM32F765VIT6: 8 módů přes MOD+FRAME, parametry OPT (1:SHAPE–8:RANGE) a automaticky přepínané analogové sčítačky SUM 1-4 / SUM ALL",
          en: "STM32F765VIT6 architecture: 8 modes via MOD+FRAME, unified OPT knobs (1:SHAPE–8:RANGE), and auto-switched analog summers SUM 1-4 / SUM ALL",
        },
      },
      3: {
        srcByDiv: {
          LUX: "assets/diagrams/cue-frames-inline-cues-seq-lux.svg?v=20261118",
          AUD: "assets/diagrams/cue-frames-inline-cues-seq-aud.svg?v=20261118",
        },
        cap: {
          cs: "Módy 1 & 2: 32 scén Keyframeru (Linear, Exponential, Logarithmic, Step) a Step Sequencer 1–8 + SUM ALL",
          en: "Modes 1 & 2: 32-cue Keyframer curves (Linear, Exponential, Logarithmic, Step) and Step Sequencer 1–8 + SUM ALL",
        },
      },
      7: {
        srcByDiv: {
          LUX: "assets/diagrams/cue-frames-inline-modulators-lux.svg?v=20261118",
          AUD: "assets/diagrams/cue-frames-inline-modulators-aud.svg?v=20261118",
        },
        cap: {
          cs: "Módy 3–6: Random Sampler (Déjà Vu), Tidal Modulator (poměry), fázový Poly LFO a Euclidean polyrytmy",
          en: "Modes 3–6: Random Sampler (Déjà Vu), Tidal Modulator (ratios), phase-spread Poly LFO, and Euclidean polyrhythms",
        },
      },
      8: {
        srcByDiv: {
          LUX: "assets/diagrams/cue-frames-inline-funcgen-lux.svg?v=20261118",
          AUD: "assets/diagrams/cue-frames-inline-funcgen-aud.svg?v=20261118",
        },
        cap: {
          cs: "Mód 7 (Function Generator): 6 režimů obálek (AD, AR, ASR, LOOP, ONE-SHOT, GATE), plynulý morf křivek a EOR/EOF řetězení (klikni pro zvětšení)",
          en: "Mode 7 (Function Generator): 6 envelope modes (AD, AR, ASR, LOOP, ONE-SHOT, GATE), glitch-free curve morphing, and EOR/EOF chaining (click to zoom)",
        },
      },
      9: {
        srcByDiv: {
          LUX: "assets/diagrams/cue-frames-inline-vco-chords-lux.svg?v=20261118",
          AUD: "assets/diagrams/cue-frames-inline-vco-chords-aud.svg?v=20261118",
        },
        cap: {
          cs: "Mód 8 (Poly VCO): 16 oscilátorů, TWIST / ADAA WARP / CROSS FM a dedikovaný 24bit Audio DAC (PCM5102A) při zachování OUT 1–8",
          en: "Mode 8 (Poly VCO): 16 oscillators, TWIST / ADAA WARP / CROSS FM, and dedicated 24-bit Audio DAC (PCM5102A) while keeping OUT 1–8 active",
        },
      },
    },
    useCases: [
      {
        t: { cs: "Keyframer: 32 světelných scén + 32 presetů", en: "Keyframer: 32 lighting cues + 32 presets" },
        d: {
          cs: "Ukládej až 32 scén na preset přes ADD/DEL (ADD snímá aktuální výstupy) a pro každý kanál zvol Linear, Exponential, Logarithmic nebo Step. SUM ALL automaticky odpojí CH 1–4 při zapojení SUM 1-4.",
          en: "Store up to 32 cues per preset via ADD/DEL (ADD captures live output values) with per-channel Linear, Exponential, Logarithmic, or Step curves. SUM ALL automatically drops CH 1–4 when SUM 1-4 is patched.",
        },
      },
      {
        t: { cs: "Function Generator: 8× obálka & řetězení", en: "Function Generator: 8× envelopes & chaining" },
        d: {
          cs: "Osm samostatných AD/AR/ASR/LOOP/ONE-SHOT/GATE generátorů s kaskádním EOR/EOF spouštěním, křížovou modulací bez cyklů, zpožděním a bezskokovým morfováním křivek.",
          en: "Eight independent AD/AR/ASR/LOOP/ONE-SHOT/GATE generators with EOR/EOF cascade chaining, cycle-safe cross-modulation, trigger delay, and glitch-free curve morphing.",
        },
      },
      {
        t: { cs: "Centrální CLOCK / RESET & Slew / Pickup", en: "Central CLOCK / RESET & Slew / Pickup" },
        d: {
          cs: "Dedikované vstupy CLOCK a RESET se Schmittovou úpravou řídí všechny synchronizované módy (1/16..8×), zatímco pot pickup, slew limiter a per-kanál kalibrace hlídají plynulost.",
          en: "Dedicated Schmitt-conditioned CLOCK and RESET inputs drive all synced modes (1/16..8×), while pot pickup mode, slew limiting, and per-channel calibration ensure smooth precision.",
        },
      },
      {
        t: { cs: "16oscilátorový Poly VCO + 8× CV výstupy", en: "16-oscillator Poly VCO + 8× CV outputs" },
        d: {
          cs: "Aditivní/FM/wavefold syntéza 16 oscilátorů s FREEZE a neharmonickými škálami běží přes 24bit Audio DAC (96 kHz interně), zatímco všech 8 CV výstupů OUT 1–8 zůstává volných.",
          en: "16-oscillator additive/FM/wavefold synthesis with FREEZE and inharmonic scales streams via a 24-bit Audio DAC (96 kHz internal) while all 8 CV outputs OUT 1–8 stay free.",
        },
      },
    ],
    controls: {
      cs: [
        "1:SHAPE – 8:RANGE — 8 potenciometrů s ikonami 8 módů přímo nad knoby a LED indikátory pod knoby (pickup + aktivita)",
        "FRAME — centrální velký knob s RGB LED (morf scén / Déjà Vu / časování / ROOT pitch)",
        "ADD / DEL + LED CUE — uložení/smazání scén, FREEZE a správa 32 presetů",
        "MOD / OPT — symetrická tlačítka pro výběr z 8 režimů, křížového routingu a 8 OPT parametrů",
        "MODULATION — atenuverter vstupu FRAME CV",
        "Vstupy & sync (3×2): FRAME CV IN, V/OCT IN, CLOCK IN, STEP OUT, TRIG IN, RESET IN",
        "Výstupy: OUT 1–8 (2× DAC8164) + automaticky přepínané SUM 1-4 / SUM ALL + USB-C servis (DFU, presety, kalibrace, MIDI)",
      ],
      en: [
        "1:SHAPE – 8:RANGE — 8 potentiometers with the 8 mode icons directly above and channel LEDs below (pickup + activity)",
        "FRAME — centered large knob with RGB LED (cue morph / Déjà Vu / timing / ROOT pitch)",
        "ADD / DEL + CUE LED — store/delete cues, FREEZE, and 32-preset management",
        "MOD / OPT — symmetrical buttons for 8 modes, channel routing, and 8 OPT parameters",
        "MODULATION — attenuverter for FRAME CV input",
        "Inputs & sync (3×2): FRAME CV IN, V/OCT IN, CLOCK IN, STEP OUT, TRIG IN, RESET IN",
        "Outputs: OUT 1–8 (2× DAC8164) + auto-switched SUM 1-4 / SUM ALL + USB-C service (DFU, presets, calibration, MIDI)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "22 HP (111,56 mm) / 3U"),
      S("Procesor (MCU)", "Processor (MCU)", "STM32F765VIT6 (ARM Cortex-M7 @ 216 MHz, DP-FPU, LQFP-100)", "doc", true),
      S("CV / Audio výstupy", "CV / Audio outputs", { cs: "8× CV (OUT 1–8) + HW přepínaný SUM 1-4 / SUM ALL + 24bit Audio DAC (PCM5102A)", en: "8× CV (OUT 1–8) + HW-switched SUM 1-4 / SUM ALL + 24-bit Audio DAC (PCM5102A)" }, "doc", true),
      S("Rozlišení D/A", "D/A resolution", "14 bit CV (2× TI DAC8164, LDAC sync) · 24 bit Audio (PCM5102A)", "doc", true),
      S("Výstupní rozsah", "Output range", { cs: "0 – 10 V / ±10 V (per-kanál kalibrace + slew limiter)", en: "0 – 10 V / ±10 V (per-channel calibration + slew limiter)" }, "doc", true),
      S("Výstupní impedance", "Output impedance", "1 kΩ", "doc", true),
      S("Režimy (tlačítko MOD)", "Modes (MOD button)", { cs: "8 režimů (ikony nad knoby): Keyframer, Step Sequencer, Random Sampler, Tidal Modulator, Poly-LFO, Euclidean, Function Generator, Poly VCO", en: "8 modes (icons above pots): Keyframer, Step Sequencer, Random Sampler, Tidal Modulator, Poly-LFO, Euclidean, Function Generator, Poly VCO" }, "doc", true),
      S("Nastavení (tlačítko OPT)", "Settings (OPT button)", { cs: "Jednotná vrstva: 1:SHAPE, 2:RATE, 3:SPREAD, 4:SHIFT, 5:STEPS, 6:GLIDE, 7:LOOP, 8:RANGE + pickup", en: "Unified layer: 1:SHAPE, 2:RATE, 3:SPREAD, 4:SHIFT, 5:STEPS, 6:GLIDE, 7:LOOP, 8:RANGE + pickup" }, "doc", true),
      S("Ladění & vstupy", "Pitch & inputs", { cs: "V/OCT (1 V/Oct), FRAME CV IN, CLOCK IN, RESET IN, TRIG IN, STEP OUT", en: "V/OCT (1 V/Oct), FRAME CV IN, CLOCK IN, RESET IN, TRIG IN, STEP OUT" }, "doc", true),
      S("Servis & paměť", "Service & storage", { cs: "USB-C (DFU, záloha 32 presetů s CRC32, kalibrace, MIDI)", en: "USB-C (DFU, 32-preset CRC32 backup, calibration, MIDI)" }, "doc", true),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "—", "tbd", true),
    ],
    credit: {
      cs: "Vychází z Mutable Instruments Frames (Émilie Gillet, CC-BY-SA 3.0).",
      en: "Based on Mutable Instruments Frames (Émilie Gillet, CC-BY-SA 3.0).",
    },
    gallery: [
      { src: "assets/products/cue-frames/preview.png?v=20261130r21", cap: { cs: "Hlavní výrobní panel 22 HP — LUX (bílý)", en: "Main 22 HP production panel — LUX (white)" } },
      { src: "assets/products/cue-frames/preview_black.png?v=20261130r21", cap: { cs: "Hlavní výrobní panel 22 HP — AUD (černý)", en: "Main 22 HP production panel — AUD (black)" } },
      { src: "assets/diagrams/cue-frames-firmware-lux.svg?v=20261118", cap: { cs: "Architektura firmwaru — LUX (světelná verze)", en: "Firmware architecture — LUX (light version)" } },
      { src: "assets/diagrams/cue-frames-firmware-aud.svg?v=20261118", cap: { cs: "Architektura firmwaru — AUD (zvuková verze)", en: "Firmware architecture — AUD (audio version)" } },
      { src: "assets/diagrams/cue-frames-modes-lux.svg?v=20261118", cap: { cs: "Přehled 8 režimů — LUX", en: "8-mode overview — LUX" } },
      { src: "assets/diagrams/cue-frames-modes-aud.svg?v=20261118", cap: { cs: "Přehled 8 režimů — AUD", en: "8-mode overview — AUD" } },
    ],
    galleryByDiv: {
      LUX: [
        { src: "assets/products/cue-frames/preview.png?v=20261130r21", cap: { cs: "Čelní panel 22 HP — LUX (Matte White PCB)", en: "22 HP Front Panel — LUX (Matte White PCB)" } },
        { src: "assets/diagrams/cue-frames-firmware-lux.svg?v=20261118", cap: { cs: "Architektura STM32F765 & výstupy (LUX)", en: "STM32F765 architecture & outputs (LUX)" } },
        { src: "assets/diagrams/cue-frames-modes-lux.svg?v=20261118", cap: { cs: "Přehled 8 režimů (MOD) & vrstvy 1:SHAPE–8:RANGE", en: "8 modes (MOD) & 1:SHAPE–8:RANGE layer" } },
        { src: "assets/diagrams/cue-frames-m1-cues-lux.svg?v=20261118", cap: { cs: "Mode 1 // Keyframer — 32 světelných scén & křivky", en: "Mode 1 // Keyframer — 32 lighting cues & curves" } },
        { src: "assets/diagrams/cue-frames-m2-seq-lux.svg?v=20261118", cap: { cs: "Mode 2 // Step Sequencer — 8krokový chase & CV", en: "Mode 2 // Step Sequencer — 8-step chase & CV" } },
        { src: "assets/diagrams/cue-frames-m3-random-lux.svg?v=20261118", cap: { cs: "Mode 3 // Random Sampler — Déjà Vu náhodné smyčky", en: "Mode 3 // Random Sampler — Déjà Vu random loops" } },
        { src: "assets/diagrams/cue-frames-m4-tidal-lux.svg?v=20261118", cap: { cs: "Mode 4 // Tidal Modulator — 8× fázově posunutý svah", en: "Mode 4 // Tidal Modulator — 8× phase-shifted slope" } },
        { src: "assets/diagrams/cue-frames-m5-lfo-lux.svg?v=20261118", cap: { cs: "Mode 5 // Poly-LFO — Volné i clockované LFO", en: "Mode 5 // Poly-LFO — Free & clocked LFO" } },
        { src: "assets/diagrams/cue-frames-m6-euclid-lux.svg?v=20261118", cap: { cs: "Mode 6 // Euclidean — 8× Euklidovské rytmy & stroboskop", en: "Mode 6 // Euclidean — 8× Euclidean rhythms & strobe" } },
        { src: "assets/diagrams/cue-frames-m7-funcgen-lux.svg?v=20261118", cap: { cs: "Mode 7 // Function Generator — 8× AD/AR/ASR/LOOP & řetězení", en: "Mode 7 // Function Generator — 8× AD/AR/ASR/LOOP & chaining" } },
        { src: "assets/diagrams/cue-frames-m8-vco-lux.svg?v=20261118", cap: { cs: "Mode 8 // Poly VCO — 16oscilátorový ensemble (PCM5102A + 8× CV)", en: "Mode 8 // Poly VCO — 16-oscillator ensemble (PCM5102A + 8× CV)" } },
      ],
      AUD: [
        { src: "assets/products/cue-frames/preview_black.png?v=20261130r21", cap: { cs: "Čelní panel 22 HP — AUD (Matte Black PCB)", en: "22 HP Front Panel — AUD (Matte Black PCB)" } },
        { src: "assets/diagrams/cue-frames-firmware-aud.svg?v=20261118", cap: { cs: "Architektura STM32F765 & výstupy (AUD)", en: "STM32F765 architecture & outputs (AUD)" } },
        { src: "assets/diagrams/cue-frames-modes-aud.svg?v=20261118", cap: { cs: "Přehled 8 režimů (MOD) & vrstvy 1:SHAPE–8:RANGE", en: "8 modes (MOD) & 1:SHAPE–8:RANGE layer" } },
        { src: "assets/diagrams/cue-frames-m1-cues-aud.svg?v=20261118", cap: { cs: "Mode 1 // Keyframer — 32 scén & plynulý CV morf", en: "Mode 1 // Keyframer — 32 scenes & CV morphing" } },
        { src: "assets/diagrams/cue-frames-m2-seq-aud.svg?v=20261118", cap: { cs: "Mode 2 // Step Sequencer — 8krokový sekvencer (HW SUM = CV)", en: "Mode 2 // Step Sequencer — 8-step sequencer (HW SUM = CV)" } },
        { src: "assets/diagrams/cue-frames-m3-random-aud.svg?v=20261118", cap: { cs: "Mode 3 // Random Sampler — Déjà Vu generátor náhody", en: "Mode 3 // Random Sampler — Déjà Vu random generator" } },
        { src: "assets/diagrams/cue-frames-m4-tidal-aud.svg?v=20261118", cap: { cs: "Mode 4 // Tidal Modulator — 8× fázově posunutý svah", en: "Mode 4 // Tidal Modulator — 8× coupled slope generator" } },
        { src: "assets/diagrams/cue-frames-m5-lfo-aud.svg?v=20261118", cap: { cs: "Mode 5 // Poly-LFO — Volné i clockované LFO", en: "Mode 5 // Poly-LFO — Free & clocked LFO" } },
        { src: "assets/diagrams/cue-frames-m6-euclid-aud.svg?v=20261118", cap: { cs: "Mode 6 // Euclidean — 8× Euklidovský polyrytmický generátor", en: "Mode 6 // Euclidean — 8× Euclidean polyrhythm generator" } },
        { src: "assets/diagrams/cue-frames-m7-funcgen-aud.svg?v=20261118", cap: { cs: "Mode 7 // Function Generator — 8× AD/AR/ASR/LOOP & DAG mod", en: "Mode 7 // Function Generator — 8× AD/AR/ASR/LOOP & DAG mod" } },
        { src: "assets/diagrams/cue-frames-m8-vco-aud.svg?v=20261118", cap: { cs: "Mode 8 // Poly VCO — 16-osc aditivní/FM/wavefold + 8× CV", en: "Mode 8 // Poly VCO — 16-osc additive/FM/wavefold + 8× CV" } },
      ],
    },
    related: ["dmx-out", "lux-core", "the-in", "the-out"],
  },

  /* ------------------------------------------------------- VIDEO */
  "cube-seq": {
    division: "AUD",
    name: "CUBE_SEQ",
    hp: "22 HP",
    serial: "DD-CB01 // 3X3X3.PERM",
    status: { cs: "Schéma + DPS + panel 22 HP (Rev 1.0 · KiCad 10)", en: "Schematic + PCB + 22 HP panel (Rev 1.0 · KiCad 10)" },
    image: "assets/products/cube-seq/preview.png?v=20261130r21",
    tagline: {
      cs: "Generativní 2D Rubikova kostka: 9× potů vč. KEY/OCT & rytmické sekce, 54 stupnic na LED matici.",
      en: "Generative 2D Rubik's Cube sequencer with 9 performance/rhythm pots, 54-LED scale picker & dual memories.",
    },
    short: {
      cs: "22 HP (Rev 1.0): 54-LED 2D projekce kostky (1·2·3 = Low/Mid/High), 4× EC11 enkodéry (AXIS X/Y/Z + SCALE), 9× potů (RATE/DIV, TRAV, STEPS, KEY, OCT + DEJA VU, PROB, RATCHET, DENSITY), 3× 1V/Oct CV + MOD CV + 3× Trigger.",
      en: "22 HP (Rev 1.0): 54-LED 2D cube on 3×3 rings (1·2·3 = Low/Mid/High), 4× EC11 encoders (AXIS X/Y/Z + SCALE), 9× pots (RATE/DIV, TRAV, STEPS, KEY, OCT + DEJA VU, PROB, RATCHET, DENSITY), 3× 1V/Oct CV + MOD CV + 3× Trigger.",
    },
    long: {
      cs: [
        "ZÁKLADNÍ PRINCIP & 2D PROJEKCE (22 HP): CUBE_SEQ převádí Rubikovu kostku 3×3×3 na generativní Eurorack sekvencer pomocí velké horně posazené 2D kruhové reprezentace (3 osy X, Y, Z × 3 soustředné kruhy 1 · 2 · 3, celkem 54 RGB LED viditelných současně). Systém striktně odděluje hudební role: barva políčka určuje tónovou identitu, prostorová vrstva (1 / 2 / 3) registr, SCALE intervalová pravidla, KEY tóninu (C–B), OCT oktávovou transpozici (−3 až +3) a TRAV pořadí čtení. Otáčením enkodérů AXIS X, AXIS Y a AXIS Z (stisk volí kruh 1 · 2 · 3) permutujete 20 políček o 90° podle teorie grup.",
        "TÓNOVÁ MAPA (6 BAREV, 3 KVINTOVÉ DVOJICE): Šest barev kostky tvoří tři dvojice protilehlých stran — Bílá ↔ Žlutá, Červená ↔ Oranžová a Modrá ↔ Zelená. Výchozí návrh C major pentatonic mapuje Bílá = C, Žlutá = G (kvinta C–G), Červená = D, Oranžová = A (kvinta D–A) a Modrá = E, Zelená = B (kvinta E–B). Každá barva má vlastní půltónový offset color_semitones[6] vůči kořenu KEY, zcela oddělený od 12bitové kvantizační masky.",
        "PROSTOROVÉ VRSTVY (1:LOW · 2:MID · 3:HIGH) & REŽIMY LAYER: Tři soustředné kruhy na každé ose definují registr — 1 (vnitřní kruh) = nízký registr, 2 (střední kruh) = střední registr a 3 (vnější kruh) = vysoký registr. Výchozí režim OCTAVE pracuje např. s C3, C4 a C5; tlačítko LAYER se čtveřicí LED (OCT · INT · CHD · UNI) přepíná mezi režimy OCTAVE, INTERVAL (0 / +7 / +12 st), CHORD a UNISON (0 / 0 / 0 st).",
        "SCALE – VÝBĚR 54 STUPNIC NA LED MATICI & KEY / OCT: Samostatně orámovaný enkodér SCALE (54 PRESETS / PUSH TO SELECT) přepíná matici 54 LED do Scale selection mode, kde každá LED představuje jednu z až 54 stupnic (Major, Minor, Pentatonic, Blues, Symmetric, Exotic, Chromatic a uživatelské mapy). Základní tón KEY (C–B) i oktávu OCT (−3..+3 okt) lze přitom měnit samostatnými potenciometry zcela nezávisle na zvolené stupnici.",
        "TRAV (9 REŽIMŮ) & ODDĚLENÁ RYTMICKÁ PAMĚŤ: Potenciometr TRAV vybírá buď jednu ze 6 stran kostky (U · D · F · B · L · R, kroky 1–9), nebo průchod celou kostkou (PENDULUM · SNAKE · RANDOM, kroky 1–54). Rytmická řada (DEJA VU · PROB · RATCHET 1×–8× · DENSITY) pracuje v oddělené RHYTHM MEMORY (princip Marbles) nezávisle na melodické PITCH MEMORY.",
        "15JACKOVÉ I/O (8 IN + 7 OUT): Horní řada INPUT nabízí CLK, RST, CW TR, AXIS, SCRMB, SOLVE, TRNSP CV (1V/Oct sčítané s KEY a OCT) a TRAV CV (plus tlačítka PLAY, SOLVE, SCRMB). Spodní řada OUTPUT dodává CV1–CV3 (1V/Oct), MOD CV (modulační výstup z 14bit DAC8164), TRG1, TRG2 a synchronizovaný accent ACC.",
      ],
      en: [
        "CORE PRINCIPLE & 2D PROJECTION (22 HP): CUBE_SEQ turns a 3×3×3 Rubik's Cube into a generative Eurorack sequencer via an oversized upper-centered 2D ring projection (3 axes X, Y, Z × 3 concentric rings 1 · 2 · 3, 54 RGB LEDs visible simultaneously). Musical roles are strictly separated: sticker color defines pitch identity, spatial layer (1 / 2 / 3) defines register, SCALE sets interval quantization, KEY picks root note (C–B), OCT sets octave transpose (−3 to +3), and TRAV selects read order. Turning AXIS X, Y, Z push encoders (push selects active ring 1 · 2 · 3) permutes 20 stickers by 90° under group theory.",
        "TONE MAP (6 COLORS, 3 FIFTH PAIRS): The cube's six colors form three opposite pairs — White ↔ Yellow, Red ↔ Orange, and Blue ↔ Green. Default C major pentatonic maps White = C, Yellow = G (C–G fifth), Red = D, Orange = A (D–A fifth), and Blue = E, Green = B (E–B fifth). Each color holds a dedicated semitone offset color_semitones[6] relative to KEY, strictly separated from the 12-bit quantization mask.",
        "SPATIAL LAYERS (1:LOW · 2:MID · 3:HIGH) & LAYER MODES: The three concentric rings per axis define register — 1 (inner ring) = low register, 2 (middle ring) = mid register, and 3 (outer ring) = high register. Default OCTAVE mode maps e.g. C3, C4, C5; the LAYER button with four LEDs (OCT · INT · CHD · UNI) cycles OCTAVE, INTERVAL (0 / +7 / +12 st), CHORD, and UNISON (0 / 0 / 0 st).",
        "SCALE – 54-LED MATRIX PICKER & KEY / OCT: The framed SCALE push-encoder (54 PRESETS / PUSH TO SELECT) switches all 54 cube LEDs into Scale selection mode across up to 54 presets (Major, Minor, Pentatonic, Blues, Symmetric, Exotic, Chromatic, and user maps). Separate dedicated KEY (C–B) and OCT (−3..+3 oct) potentiometers transpose independently of SCALE.",
        "TRAV (9 MODES) & INDEPENDENT RHYTHM MEMORY: TRAV selects either one of the 6 individual faces (U · D · F · B · L · R, 1–9 steps) or full-cube traversals (PENDULUM · SNAKE · RANDOM, 1–54 steps). The dedicated rhythm row (DEJA VU · PROB · RATCHET 1×–8× · DENSITY) runs in a separate RHYTHM MEMORY (Marbles-style) independently of melodic PITCH MEMORY.",
        "15-JACK I/O (8 IN + 7 OUT): The upper INPUT row provides CLK, RST, CW TR, AXIS, SCRMB, SOLVE, TRNSP CV (1 V/Oct summed with KEY & OCT), and TRAV CV alongside PLAY, SOLVE, and SCRMB buttons. The lower OUTPUT row delivers CV1–CV3 (1 V/Oct), MOD CV (14-bit DAC8164 modulation output), TRG1, TRG2, and synced accent ACC.",
      ],
    },
    useCases: [
      {
        t: { cs: "Permutační & vrstvené melodie", en: "Permutation & layered melodies" },
        d: {
          cs: "Otočením vrstvy 1/2/3 se mění prostorové rozmístění barev napříč registry OCTAVE, INTERVAL, CHORD nebo UNISON.",
          en: "Spinning layers 1/2/3 rearranges colors across OCTAVE, INTERVAL, CHORD, or UNISON registers while keeping the pitch pool.",
        },
      },
      {
        t: { cs: "Výběr z 54 stupnic + KEY / OCT", en: "54-scale LED matrix + KEY / OCT" },
        d: {
          cs: "Enkodér SCALE vybere ze 54 stupnic na matici LED, zatímco samostatné knoby KEY (C–B) a OCT (−3..+3) pohotově transponují tóninu i oktávu.",
          en: "SCALE picks from 54 presets on the LED matrix while dedicated KEY (C–B) and OCT (−3..+3) pots transpose key and octave independently.",
        },
      },
      {
        t: { cs: "9 trajektorií TRAV (strany i celá kostka)", en: "9 TRAV modes (faces & full cube)" },
        d: {
          cs: "Čti jednu ze 6 stran kostky (U/D/F/B/L/R, 1–9 kroků) nebo celou kostku přes PENDULUM, SNAKE či RANDOM (1–54 kroků).",
          en: "Read any single face (U/D/F/B/L/R, 1–9 steps) or traverse all 54 stickers via PENDULUM, SNAKE, or RANDOM (1–54 steps).",
        },
      },
      {
        t: { cs: "Rytmická sekce & 3× CV + MOD CV", en: "Rhythm engine & 3× CV + MOD CV" },
        d: {
          cs: "DEJA VU, PROB, RATCHET (1×–8×) a DENSITY generují živou rytmiku na TRG1/TRG2/ACC nezávisle na melodiích CV1–CV3 a MOD CV.",
          en: "DEJA VU, PROB, RATCHET (1×–8×), and DENSITY drive TRG1/TRG2/ACC in a dedicated rhythm memory alongside CV1–CV3 and MOD CV.",
        },
      },
    ],
    controls: {
      cs: [
        "3× enkodér s tlačítkem (AXIS X, AXIS Y, AXIS Z) + 9× LED vrstvy (1:LOW · 2:MID · 3:HIGH)",
        "1× enkodér s tlačítkem SCALE (zvýrazněný blok 54 PRESETS / PUSH TO SELECT — výběr až 54 stupnic na 54 LED kostky)",
        "4× tlačítko: PLAY, SOLVE, SCRMB, LAYER (+ 4× LED prostorových režimů OCT · INT · CHD · UNI)",
        "5× pot sekvenceru & tóniny: RATE / DIV, TRAV (9 režimů), STEPS (1–9 / 54), KEY (C–B), OCT (−3..+3)",
        "4× pot rytmické sekce: DEJA VU (NEW/LOOP/VAR), PROB (0–100 %), RATCHET (1×–8×), DENSITY (0–100 %)",
        "8× INPUT: CLK, RST, CW TR, AXIS, SCRMB, SOLVE, TRNSP (1V/OCT CV), TRAV (CV)",
        "7× OUTPUT: CV1 (1V/OCT), CV2 (1V/OCT), CV3 (1V/OCT), MOD CV, TRG1 (TRIG), TRG2 (TRIG), ACC (TRIG)",
      ],
      en: [
        "3× push-rotary encoders (AXIS X, Y, Z) + 9× layer LEDs (1:LOW · 2:MID · 3:HIGH concentric rings)",
        "1× push-rotary encoder SCALE (highlighted 54 PRESETS / PUSH TO SELECT block — 54-LED scale picker)",
        "4× buttons: PLAY, SOLVE, SCRMB, LAYER (+ 4× layer mode LEDs OCT · INT · CHD · UNI)",
        "5× sequencer & pitch pots: RATE / DIV, TRAV (9 modes), STEPS (1–9 / 54), KEY (C–B), OCT (−3..+3)",
        "4× rhythm pots: DEJA VU (NEW/LOOP/VAR), PROB (0–100%), RATCHET (1×–8×), DENSITY (0–100%)",
        "8× INPUT: CLK, RST, CW TR, AXIS, SCRMB, SOLVE, TRNSP (1V/OCT CV), TRAV (CV)",
        "7× OUTPUT: CV1 (1V/OCT), CV2 (1V/OCT), CV3 (1V/OCT), MOD CV, TRG1 (TRIG), TRG2 (TRIG), ACC (TRIG)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", { cs: "22 HP (111,46 mm × 128,5 mm) / 3U", en: "22 HP (111.46 mm × 128.5 mm) / 3U" }),
      S("LED matice", "LED matrix", { cs: "67× SK6812-EC15 RGB (54× kostka Perf/Scale mode + 9× vrstvy 1·2·3 + 4× Layer mode)", en: "67× SK6812-EC15 RGB (54× cube Perf/Scale mode + 9× slice 1·2·3 + 4× Layer mode)" }, "doc", true),
      S("Tónová mapa & tónina", "Tone map & key", { cs: "6 barev ve 3 kvintových párech (C–G, D–A, E–B) · KEY (C–B) · OCT (−3..+3) · OCT/INT/CHD/UNI", en: "6 colors in 3 fifth pairs (C–G, D–A, E–B) · KEY (C–B) · OCT (−3..+3) · OCT/INT/CHD/UNI" }, "doc", true),
      S("Knihovna stupnic", "Scale library", { cs: "Až 54 stupnic (Major, Minor, Pentatonic, Blues, Symmetric, Exotic, Chromatic + User)", en: "Up to 54 scales (Major, Minor, Pentatonic, Blues, Symmetric, Exotic, Chromatic + User)" }, "doc", true),
      S("Průchody & rytmika", "Traversal & rhythm", { cs: "TRAV (9): U·D·F·B·L·R / PENDULUM·SNAKE·RANDOM · RHYTHM MEMORY (Deja Vu, Prob, Ratchet 1–8×, Density)", en: "TRAV (9): U·D·F·B·L·R / PENDULUM·SNAKE·RANDOM · RHYTHM MEMORY (Deja Vu, Prob, Ratchet 1–8×, Density)" }, "doc", true),
      S("Výkonné jádro", "MCU core", { cs: "STM32G474RCT3 @ 170 MHz (shodný s DMX_OUT)", en: "STM32G474RCT3 @ 170 MHz (shared with DMX_OUT)" }, "doc"),
      S("CV převodník", "CV DAC", "TI DAC8164 (4× 14-bit SPI DAC) + OPA4172", "ds", true),
      S("Analogové výstupy", "Analog CV outputs", { cs: "3× 1 V/Oct Pitch (CV1–CV3) + 1× MOD CV", en: "3× 1 V/Oct Pitch (CV1–CV3) + 1× MOD CV" }, "doc", true),
      S("Trigger / Gate výstupy", "Trigger / Gate outputs", "3× +5 V (TRG1, TRG2, ACC)", "doc", true),
      S("Vstupy CV / Clock", "CV / Clock inputs", "8× 100 kΩ (CLK, RST, CW TR, AXIS, SCRMB, SOLVE, TRNSP, TRAV)", "doc"),
      S("KiCad projekt", "KiCad project", { cs: "Kompletní 4listové schéma + DPS, ARCHITECTURE.md & SCALES.md v AUDIO_eurorack/Cube_seq", en: "Full 4-sheet schematic + PCB, ARCHITECTURE.md & SCALES.md in AUDIO_eurorack/Cube_seq" }, "doc"),
      S("Napájení", "Power", { cs: "±12 V Eurorack (odhad ~230 mA +12 V LED max / 25 mA −12 V)", en: "±12 V Eurorack (est. ~230 mA +12 V LED max / 25 mA −12 V)" }, "tbd", true),
    ],
    gallery: [
      { src: "assets/products/cube-seq/preview.png?v=20261130r21", cap: { cs: "Čelní panel 22 HP (Rev 1.0) — 9 potenciometrů (KEY, OCT, DEJA VU, PROB, RATCHET, DENSITY) & 15 I/O", en: "22 HP Front Panel (Rev 1.0) — 9 pots (KEY, OCT, DEJA VU, PROB, RATCHET, DENSITY) & 15 I/O" } },
      { src: "assets/diagrams/cube-seq-pipeline.svg?v=20261118d", cap: { cs: "Architektura CUBE_SEQ Rev 1.0: 4× EC11, 9× POT, 54 stupnic & 4× CV + 3× Gate", en: "CUBE_SEQ Rev 1.0 Architecture: 4× EC11, 9× POT, 54 scales & 4× CV + 3× Gate" } },
    ],
    related: ["cue-frames", "elements-v04", "the-in"],
  },

  "monobox": {
    division: "AUD",
    name: "MONOBOX",
    hp: "10 HP",
    serial: "DD-MB01 // REV 2.0",
    status: { cs: "Frontpanel 10 HP · revize PCB v přípravě", en: "10 HP front panel · PCB revision in progress" },
    image: "assets/products/monobox/preview.png?v=20261130r21",
    tagline: {
      cs: "Vestavný 10 HP reproduktorový odposlech přímo do Eurorack skříně.",
      en: "Built-in 10 HP Eurorack speaker monitor for quick patching and rehearsal checks.",
    },
    short: {
      cs: "10 HP odposlech s oválným reproduktorem Visaton SC 5.9 OM (8 Ω / 10 W), 2vstupy (IN 1, IN 2), regulací hlasitosti VOL a hardwarovým přepínačem MUTE + LED ON.",
      en: "10 HP monitor with a Visaton SC 5.9 OM oval speaker (8 Ω / 10 W), dual inputs (IN 1, IN 2), VOL attenuator, and hardware MUTE switch + ON LED.",
    },
    long: {
      cs: [
        "MONOBOX (2W_module Rev 2.0) je kompaktní 10 HP reproduktorový modul navržený jako pohotový odposlech přímo v modulárním kufru — ideální pro testování patchů, ladění oscilátorů nebo samostatné hraní bez nutnosti zapojovat externí monitory či sluchátka.",
        "Horní a střední část čelního panelu nese čistě vycentrovanou akustickou hexagonální mřížku a montážní otvory 40,0 × 75,0 mm (4× M3) přesně pro širokopásmový oválný reproduktor Visaton SC 5.9 OM (8 Ω, 10 W RMS, 90 Hz – 20 kHz).",
        "Spodní ovládací lišta v jednotném designu DECØY DEVICES // AUDIO sjednocuje dva 3,5mm mono vstupy (IN 1, IN 2) do interního součtu, posuvný přepínač MUTE s LED indikací aktivního stavu ON a přehledný potenciometr hlasitosti VOL.",
      ],
      en: [
        "MONOBOX (2W_module Rev 2.0) is a compact 10 HP speaker module designed as an always-ready monitor right inside your Eurorack case — ideal for patch checks, tuning oscillators, or standalone sketching without external monitors or headphones.",
        "The upper and center sections feature a clean staggered hexagonal acoustic grille and 40.0 × 75.0 mm (4× M3) mounting pattern fitted for the Visaton SC 5.9 OM wideband oval driver (8 Ω, 10 W RMS, 90 Hz – 20 kHz).",
        "Along the bottom strip, in the unified DECØY DEVICES // AUDIO style, sit two 3.5 mm mono inputs (IN 1, IN 2) summed together, a hardware MUTE slide switch with an ON status LED, and a VOL level control.",
      ],
    },
    useCases: [
      {
        t: { cs: "Odposlech v kufru bez kabeláže", en: "Self-contained case monitoring" },
        d: {
          cs: "Okamžitý zvuk přímo z racku na cestách, ve zkušebně i při ladění modulu na stole.",
          en: "Instant sound straight out of the skiff on the road, in rehearsals, or at the workbench.",
        },
      },
      {
        t: { cs: "Rychlý A/B check dvou zdrojů", en: "Quick 2-channel sum check" },
        d: {
          cs: "Dva vstupy IN 1 a IN 2 umožňují porovnat nebo sečíst dva signály bez obsazení hlavního mixu.",
          en: "Dual inputs IN 1 and IN 2 let you monitor or sum two voices without occupying your main mixer.",
        },
      },
      {
        t: { cs: "Tiché přepínání přes MUTE", en: "Clean hardware MUTE" },
        d: {
          cs: "Mechanický přepínač MUTE s LED ON okamžitě umlčí výstup během přepojování kabelů.",
          en: "A physical MUTE slide switch with ON indicator silences the speaker cleanly while repatching.",
        },
      },
    ],
    controls: {
      cs: [
        "Reproduktor: Visaton SC 5.9 OM (8 Ω / 10 W, montáž 4× M3 v rastru 40,0 × 75,0 mm)",
        "IN 1, IN 2 — 2× 3,5mm audio vstup (součtový vstup)",
        "MUTE + ON LED — posuvný přepínač ztlumení a indikátor aktivního stavu",
        "VOL — potenciometr výstupní hlasitosti",
      ],
      en: [
        "Speaker: Visaton SC 5.9 OM (8 Ω / 10 W, 4× M3 mounting 40.0 × 75.0 mm)",
        "IN 1, IN 2 — dual 3.5 mm summed audio inputs",
        "MUTE + ON LED — hardware mute slide switch and active indicator",
        "VOL — output volume attenuator",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "10 HP (50,60 mm × 128,50 mm) / 3U"),
      S("Reproduktor", "Driver", "Visaton SC 5.9 OM (8 Ω, 10 W RMS, 90 Hz – 20 kHz)", "ds", true),
      S("Zesilovač (cíl revize)", "Amplifier (target)", "TI LM4950TS Mono-BTL (až 7,5 W @ 8 Ω)", "ds", true),
      S("Vstupy", "Inputs", "2× 3,5 mm mono (IN 1, IN 2)", "doc", true),
      S("Ovládání", "Controls", "VOL (potenciometr), MUTE (přepínač) + LED ON", "doc", true),
      S("Čelní panel", "Front panel", "Matně černá PCB, bílý silkscreen, HASL stříbro", "doc"),
      S("Napájení", "Power", "+12 V Eurorack (−12 V nezapojeno)", "doc", true),
    ],
    gallery: [
      { src: "assets/products/monobox/preview.png?v=20261130r21", cap: { cs: "Čelní panel 10 HP — DECØY DEVICES AUDIO", en: "10 HP Front Panel — DECØY DEVICES AUDIO" } },
    ],
    related: ["the-out", "the-in", "cube-seq"],
  },

  "fvck-girl": {
    division: "VID",
    tab: "desktop",
    name: "FVCK_GIRL",
    hp: "DESKTOP · 112,5×233 mm",
    serial: "DD-FG01 // VID.SYN.AB",
    status: {
      cs: "Univerzální hlavní PCB (Varianta A + B) + firmware STM32",
      en: "Universal main PCB (Variant A + B) + STM32 firmware",
    },
    image: "assets/products/fvck-girl/preview.svg?v=20261119b",
    tagline: {
      cs: "Univerzální video syntezátor s jedním hmatovým panelem a dvěma výpočetními světy: Raspberry Pi Zero 2 W (Varianta A) nebo Tang Nano 20K FPGA (Varianta B) — s otevřenou cestou pro Orange Pi a Radxa.",
      en: "Universal video synthesizer pairing one tactile control deck with two compute worlds: Raspberry Pi Zero 2 W (Variant A) or Tang Nano 20K FPGA (Variant B) — built to scale to Orange Pi and Radxa.",
    },
    short: {
      cs: "Desktop video synth (112,5 × 233,05 mm): 8× otočný potenciometr, 4× podsvícený 45mm fader Bourns PTL45, 8× mechanické klávesy Cherry MX, enkodér EC11 a STM32C092. Dvě osazovací varianty PCB (RPi Zero 2 W / Tang Nano 20K) přes izolovaný 1 Mbaud UART.",
      en: "Desktop video synth (112.5 × 233.05 mm): 8× rotary pots, 4× backlit 45 mm Bourns PTL45 faders, 8× Cherry MX mechanical keys, EC11 encoder, and STM32C092. Two PCB assembly variants (RPi Zero 2 W / Tang Nano 20K) over isolated 1 Mbaud UART.",
    },
    long: {
      cs: [
        "KONCEPCE UNIVERZÁLNÍ HLAVNÍ PCB: FVCK_GIRL staví na jediné společné základní desce (112,5 × 233,05 mm), která odděluje hmatové ovládání od samotného video enginu. Horní zónu desky tvoří oddělená pozice AREA A (J_RPI) vlevo, napájecí vstup 5V USB-C IN s duálními LDO uprostřed a pozice AREA B (J_FPGA) vpravo; pod nimi leží enkodér EC11 (mode / param), 2 řady po 4 potenciometrech (RV3, RV4, RV1, RV2 nahoře · RV6, RV5, RV7, RV8 dole), 4 podsvícené 45mm fadery Bourns PTL45 (RV9–RV12) a 8 mechanických tlačítek Cherry MX (SW1–SW8). Vše čte přímo mikrořadič STM32C092RCT6TR bez multiplexeru (12× přímý 12bitový ADC s odděleným analogovým LDO +3V3A). Řídicí paket s kontrolním součtem proudí každých 16 ms rychlostí 1 Mbaud přes obousměrný izolátor SN74AVC4T245PW (ochrana proti zpětnému napájení vypnutého hostitele) do zvolené výpočetní pozice.",
        "VARIANTA A — RASPBERRY PI ZERO 2 W (GLSL / OPENFRAMEWORKS): Pozice J_RPI nese 40pinový GPIO konektor pro Raspberry Pi Zero 2 W (čtyřjádrový ARM Cortex-A53 + VideoCore IV GPU) s vlastním napájením přes microUSB 5 V a přímým mini-HDMI výstupem. Teoretické možnosti této varianty stojí na programovatelných GLSL ES shaderech a frameworku OpenFrameworks: komplexní 5-tap feedback blur (0–96 %), vícevrstvé míchání (LAYER 1 / LAYER 2), doménové deformace, fraktální a fluidní generátory, přehrávání video smyček či textur z microSD karty, ukládání presetů i bezdrátová synchronizace přes Wi-Fi / OSC / Web UI. Ideální pro organické, bohatě texturované vizuály a rychlé psaní vlastních shaderů.",
        "VARIANTA B — TANG NANO 20K (FPGA REAL-TIME ENGINE): Pozice J_FPGA hostí desku Sipeed Tang Nano 20K (Gowin GW2AR-18: 20 736 LUT, 48 DSP bloků, 64 Mb integrované SDRAM) napájenou z hlavního USB-C přes rozpojitelnou propojku SJ_FPGA_5V, s přímým HDMI výstupem bez operačního systému. Teoretické možnosti FPGA varianty spočívají v pravé hardwarové syntéze obrazu v reálném čase: deterministických 60 fps s nulovým jitterem, latence v řádu jednotlivých řádků (sub-frame odezva na pohyb faderu či stisk MX klávesy), okamžitý start pod 1 sekundu, přesné digitální oscilátory X/Y, hardwarový kaleidoskop, bit-crushing, XOR/solarize klíčování, scanline deformace a feedback smyčky přímo v SDRAM. Skvělá pro nekompromisní živé hraní, kde nesmí nic spadnout ani zamrznout.",
        "BUDOUCÍ VÝVOJ — ORANGE PI & RADXA (VÝKONNÉ ARM64 SBC): Protože ovládací deska s STM32 komunikuje po čistém 3,3 V UART protokolu a HDMI nevede přes hlavní PCB, je architektura FVCK_GIRL připravena na budoucí generaci výkonnějších jednodeskových počítačů — konkrétně řady Orange Pi (Zero 2W / 3B / 5 s čipy Allwinner H618 a Rockchip RK3566–RK3588) a Radxa (Zero 3W / Rock 5 s GPU Mali-G610 a integrovanou NPU až 6 TOPS). Teoreticky to otevře cestu k 1080p60 až 4K GLSL/Vulkan shaderům bez kompromisů, živému HDMI-IN nebo USB video vstupu (zpracování kamer a externích video synthů v reálném čase), vícevrstvému video mixu, síťovým protokolům NDI / Art-Net / OSC i experimentálním neuronovým efektům (real-time style-transfer, optický tok, segmentace scény) — při zachování naprosto stejného panelu i firmwaru STM32.",
      ],
      en: [
        "UNIVERSAL MAIN PCB CONCEPT: FVCK_GIRL is built around a single universal motherboard (112.5 × 233.05 mm) separating the tactile control surface from the video compute engine. The top section holds AREA A (J_RPI) on the left, the 5V USB-C IN supply with dual LDOs in the center, and AREA B (J_FPGA) on the right; below sit the EC11 encoder (mode / param), two rows of four pots (RV3, RV4, RV1, RV2 top · RV6, RV5, RV7, RV8 bottom), four backlit 45 mm Bourns PTL45 faders (RV9–RV12), and eight Cherry MX mechanical switches (SW1–SW8). All controls are scanned directly by an STM32C092RCT6TR without any multiplexer (12× direct 12-bit ADC powered by a dedicated +3V3A analog LDO). Checksummed UART control frames stream every 16 ms at 1 Mbaud through an SN74AVC4T245PW isolator (zero back-powering when the host is off) into the populated compute bay.",
        "VARIANT A — RASPBERRY PI ZERO 2 W (GLSL / OPENFRAMEWORKS): Bay J_RPI provides a 40-pin GPIO header for a Raspberry Pi Zero 2 W (quad-core ARM Cortex-A53 + VideoCore IV GPU) with independent 5 V microUSB power and direct mini-HDMI output. Theoretically, Variant A shines at programmable GLSL ES shaders and OpenFrameworks pipelines: 5-tap feedback blur (0–96%), multi-layer compositing (LAYER 1 / LAYER 2), domain warping, fractal and fluid generators, microSD video loop/texture playback, preset recall, and wireless Wi-Fi / OSC / Web UI control. Ideal for lush, organic visuals and rapid shader iteration.",
        "VARIANT B — TANG NANO 20K (FPGA REAL-TIME ENGINE): Bay J_FPGA mounts a Sipeed Tang Nano 20K (Gowin GW2AR-18: 20,736 LUTs, 48 DSP blocks, 64 Mb integrated SDRAM), powered from the main USB-C rail via a disconnectable SJ_FPGA_5V jumper, with direct HDMI output and zero operating system. Theoretically, the FPGA path unlocks true hardware real-time video synthesis: deterministic 60 fps with zero frame jitter, sub-frame scanline-level latency to every fader move and Cherry MX hit, instant < 1 s boot, cycle-accurate X/Y oscillators, hardware kaleidoscope, bit-level glitching, XOR/solarize keying, and SDRAM feedback loops. Built for rock-solid live shows where nothing can crash or stall.",
        "FUTURE ROADMAP — ORANGE PI & RADXA (HIGH-POWER ARM64 SBCs): Because the STM32 control deck speaks a clean 3.3 V UART protocol and HDMI never routes through the main PCB, FVCK_GIRL is naturally ready for next-generation ARM64 boards — specifically Orange Pi (Zero 2W / 3B / 5 on Allwinner H618 and Rockchip RK3566–RK3588) and Radxa (Zero 3W / Rock 5 with Mali-G610 GPU and up to 6 TOPS NPU). Theoretically, this unlocks uncompromising 1080p60 to 4K GLSL/Vulkan shaders, live HDMI-IN / USB capture (processing cameras and external video synths in real time), multi-layer video mixing, NDI / Art-Net / OSC networking, and real-time neural FX (style transfer, optical flow, live segmentation) — all using the exact same control surface and STM32 firmware.",
      ],
    },
    comparisonMeta: {
      num: { cs: "// VARIANTA A vs. VARIANTA B vs. BUDOUCNOST", en: "// VARIANT A vs. VARIANT B vs. ROADMAP" },
      heading: { cs: "POROVNÁNÍ VÝPOČETNÍCH VARIANT", en: "COMPUTE VARIANT COMPARISON" },
      col0: { cs: "OBLAST / PARAMETR", en: "FEATURE / PARAMETER" },
      col1: { cs: "VARIANTA A: RPI ZERO 2 W", en: "VARIANT A: RPI ZERO 2 W" },
      col2: { cs: "VARIANTA B: TANG NANO 20K", en: "VARIANT B: TANG NANO 20K" },
      col3: { cs: "BUDOUCNOST: ORANGE PI / RADXA", en: "FUTURE: ORANGE PI / RADXA" },
    },
    comparison: [
      {
        f: { cs: "Výpočetní jádro", en: "Compute core" },
        orig: { cs: "4× ARM Cortex-A53 (1 GHz) + VideoCore IV GPU, 512 MB RAM", en: "Quad ARM Cortex-A53 (1 GHz) + VideoCore IV GPU, 512 MB RAM" },
        v04: { cs: "Gowin GW2AR-18 FPGA (20 736 LUT, 48 DSP, 64 Mb SDRAM)", en: "Gowin GW2AR-18 FPGA (20,736 LUTs, 48 DSPs, 64 Mb SDRAM)" },
        imp: { cs: "Allwinner H618 / Rockchip RK3566–RK3588, Mali-G610 GPU + až 6 TOPS NPU", en: "Allwinner H618 / Rockchip RK3566–RK3588, Mali-G610 GPU + up to 6 TOPS NPU" },
      },
      {
        f: { cs: "Video engine", en: "Video engine" },
        orig: { cs: "OpenFrameworks (C++) + GLSL ES 2.0 shadery pod Linuxem", en: "OpenFrameworks (C++) + GLSL ES 2.0 shaders on Linux" },
        v04: { cs: "Čistá RTL / Verilog hardwarová video pipeline bez OS", en: "Pure RTL / Verilog hardware video pipeline, bare-metal (no OS)" },
        imp: { cs: "GLSL ES 3.2 / Vulkan, GStreamer / OpenFrameworks, NPU AI pipeline", en: "GLSL ES 3.2 / Vulkan, GStreamer / OpenFrameworks, NPU AI pipeline" },
      },
      {
        f: { cs: "Start & latence", en: "Boot & latency" },
        orig: { cs: "Start ~12–20 s (Linux); odezva 1–2 snímky (~16–33 ms)", en: "~12–20 s Linux boot; 1–2 frames latency (~16–33 ms)" },
        v04: { cs: "Okamžitý start < 1 s; sub-řádková / 0–1 snímková deterministická odezva", en: "Instant < 1 s boot; sub-line / 0–1 frame deterministic latency" },
        imp: { cs: "Start ~8–15 s; 1 snímek @ 60 fps i pro velmi náročné shadery", en: "~8–15 s boot; steady 1-frame @ 60 fps even for heavy shaders" },
      },
      {
        f: { cs: "Teoretické možnosti", en: "Theoretical capabilities" },
        orig: { cs: "5-tap feedback blur, fraktály, fluid/warp shadery, microSD smyčky, Wi-Fi/OSC", en: "5-tap feedback blur, fractals, fluid/warp shaders, microSD loops, Wi-Fi/OSC" },
        v04: { cs: "Hardwarové X/Y oscilátory, scanline glitch, bit-XOR, kaleidoskop, SDRAM feedback", en: "Hardware X/Y oscillators, scanline glitch, bit-XOR, kaleidoscope, SDRAM feedback" },
        imp: { cs: "1080p60–4K shadery, HDMI-IN / USB capture, multi-layer mix, NDI/Art-Net, AI style-transfer", en: "1080p60–4K shaders, HDMI-IN / USB capture, multi-layer mix, NDI/Art-Net, AI style-transfer" },
      },
      {
        f: { cs: "Napájení modulu", en: "Module power" },
        orig: { cs: "Vlastní microUSB PWR IN (5 V); galvanicky oddělené napájení od hlavní PCB", en: "Dedicated microUSB PWR IN (5 V); isolated from main PCB power rails" },
        v04: { cs: "Z hlavního USB-C přes rozpojitelnou propojku SJ_FPGA_5V", en: "Powered from main PCB USB-C via disconnectable SJ_FPGA_5V jumper" },
        imp: { cs: "Vlastní USB-C 5 V napájení SBC + společná GND a izolovaný 3,3 V UART", en: "Dedicated SBC USB-C 5 V supply + common GND and isolated 3.3 V UART" },
      },
      {
        f: { cs: "HDMI & rozhraní", en: "HDMI & I/O" },
        orig: { cs: "Přímý mini-HDMI z RPi (bez vedení přes PCB), microSD, Wi-Fi/BT", en: "Direct mini-HDMI from RPi (not routed on PCB), microSD, Wi-Fi/BT" },
        v04: { cs: "Přímý HDMI z Tang Nano 20K, USB-C debugger, microSD", en: "Direct HDMI from Tang Nano 20K, USB-C debugger, microSD" },
        imp: { cs: "Přímý plnohodnotný HDMI / micro-HDMI (+ HDMI-IN u Rock 5 / OPi 5), USB 3.0, GbE", en: "Direct full/micro-HDMI (+ HDMI-IN on Rock 5 / OPi 5), USB 3.0, GbE" },
      },
      {
        f: { cs: "Ideální použití", en: "Best suited for" },
        orig: { cs: "Komplexní generativní shadery, VJing, snadné psaní vlastního kódu", en: "Complex generative shaders, VJing, fast custom shader authoring" },
        v04: { cs: "Nezničitelný koncertní/divadelní nástroj s nulovým jitterem a syrovou estetikou", en: "Bulletproof live/stage instrument with zero jitter and raw hardware aesthetics" },
        imp: { cs: "Profesionální 4K projekce, živé zpracování kamer a AI/NPU vizuální experimenty", en: "Pro 4K projections, live camera processing, and real-time AI/NPU visual experiments" },
      },
    ],
    useCases: [
      {
        t: { cs: "Živé VJing & klubové projekce (Varianta A)", en: "Live VJing & club visuals (Variant A)" },
        d: {
          cs: "Plynulé GLSL shadery, 5-tap feedback blur a přepínání scén přes 8 mechanických kláves Cherry MX s okamžitou hmatovou odezvou.",
          en: "Fluid GLSL shaders, 5-tap feedback blur, and instant scene switching on 8 Cherry MX mechanical keys with tactile feedback.",
        },
      },
      {
        t: { cs: "Tvrdá FPGA syntéza bez OS (Varianta B)", en: "Bare-metal FPGA synthesis (Variant B)" },
        d: {
          cs: "Zapneš a do vteřiny hraješ v pevných 60 fps bez bootování Linuxu — surové scanline oscilátory, bitové glitche a hardwarový kaleidoskop.",
          en: "Power on and play at locked 60 fps in under a second with no OS boot — raw scanline oscillators, bit glitches, and hardware kaleidoscope.",
        },
      },
      {
        t: { cs: "Jedna deska, budoucí upgrade na Orange Pi / Radxa", en: "One deck, future Orange Pi / Radxa upgrade" },
        d: {
          cs: "Stejná ovládací deska s STM32 a 1 Mbaud izolovaným UARTem může v budoucnu řídit výkonné ARM64 desky pro 4K shadery, živé kamery i NPU efekty.",
          en: "The same STM32 control deck and isolated 1 Mbaud UART can drive future ARM64 boards for 4K shaders, live camera feeds, and NPU effects.",
        },
      },
      {
        t: { cs: "Scénická & divadelní synchronizace", en: "Stage & theatrical integration" },
        d: {
          cs: "Podsvícené 45mm fadery (LAYER 1, LAYER 2, HUE, SATURATION) čitelné ve tmě, FX HOLD pro rytmické akcenty a HUD / BYPASS pro čistý střih.",
          en: "Backlit 45 mm faders (LAYER 1, LAYER 2, HUE, SATURATION) readable in the dark, FX HOLD for rhythmic accents, and HUD / BYPASS for clean cuts.",
        },
      },
    ],
    controls: {
      cs: [
        "8× otočný potenciometr: LFO SPEED (0,04–10 Hz), LFO DEPTH, OSC X, OSC Y, BLUR, FEEDBACK (0–96 %), FX MIX, BRIGHTNESS",
        "4× podsvícený 45mm fader (Bourns PTL45-10R0, 3,3 V): LAYER 1, LAYER 2, HUE, SATURATION",
        "8× mechanické tlačítko Cherry MX: SHADER, RANDOMIZE, INVERT, FREEZE, FX HOLD, LFO SYNC, MIRROR, HUD / BYPASS (dlouhý stisk ≥ 0,5 s)",
        "1× otočný enkodér s tlačítkem (EC11E): výběr režimu a podrobných parametrů + stavová RGB LED (WS2812B-2020)",
        "Napájení hlavní PCB: USB-C 5 V sink (CC1/CC2 5,1 kΩ, PTC pojistka, TVS ochrana) + duální LDO (+3V3 dig / +3V3A ana)",
        "Výpočetní pozice (osazuje se vždy jedna): J_RPI (40pin GPIO) nebo J_FPGA (2×20pin + propojka SJ_FPGA_5V); HDMI vede přímo z modulu",
      ],
      en: [
        "8× rotary pots: LFO SPEED (0.04–10 Hz), LFO DEPTH, OSC X, OSC Y, BLUR, FEEDBACK (0–96%), FX MIX, BRIGHTNESS",
        "4× backlit 45 mm faders (Bourns PTL45-10R0, 3.3 V): LAYER 1, LAYER 2, HUE, SATURATION",
        "8× Cherry MX mechanical switches: SHADER, RANDOMIZE, INVERT, FREEZE, FX HOLD, LFO SYNC, MIRROR, HUD / BYPASS (long press ≥ 0.5 s)",
        "1× push-rotary encoder (EC11E): mode & parameter selection + RGB status LED (WS2812B-2020)",
        "Main PCB power: USB-C 5 V sink (CC1/CC2 5.1 kΩ, PTC fuse, TVS protection) + dual LDO (+3V3 dig / +3V3A analog)",
        "Compute bays (mutually exclusive assembly): J_RPI (40-pin GPIO) or J_FPGA (2×20-pin + SJ_FPGA_5V jumper); HDMI directly from compute module",
      ],
    },
    specs: [
      S("Rozměry hlavní PCB", "Main PCB dimensions", "112,5 × 233,05 mm (desktop formát)", "doc", true),
      S("Řídicí MCU", "Control MCU", "STM32C092RCT6TR (ARM Cortex-M0+, 48 MHz, 12× přímý 12-bit ADC)", "doc", true),
      S("Komunikace MCU ↔ Host", "MCU ↔ Host bus", "UART 3,3 V @ 1 Mbaud (16 ms paket s CRC/XOR) + HOST_READY, SN74AVC4T245PW + 330 Ω", "doc", true),
      S("Varianta A (FVCK_GIRL_RPI)", "Variant A (FVCK_GIRL_RPI)", { cs: "Raspberry Pi Zero 2 W · OpenFrameworks / GLSL · vlastní microUSB 5 V · mini-HDMI", en: "Raspberry Pi Zero 2 W · OpenFrameworks / GLSL · own 5 V microUSB · mini-HDMI" }, "doc", true),
      S("Varianta B (FVCK_GIRL_FPGA)", "Variant B (FVCK_GIRL_FPGA)", { cs: "Sipeed Tang Nano 20K (GW2AR-18) · FPGA video engine · 5 V přes SJ_FPGA_5V · HDMI", en: "Sipeed Tang Nano 20K (GW2AR-18) · FPGA video engine · 5 V via SJ_FPGA_5V · HDMI" }, "doc", true),
      S("Budoucí SBC platformy", "Future SBC roadmap", { cs: "Orange Pi (Zero 2W / 3B / 5) & Radxa (Zero 3W / Rock 5) — stejný UART protokol", en: "Orange Pi (Zero 2W / 3B / 5) & Radxa (Zero 3W / Rock 5) — same UART protocol" }, "doc", true),
      S("Ovládací prvky", "Controls", { cs: "8× Alpha pot + 4× Bourns PTL45 LED fader + 8× Cherry MX + EC11 enkodér", en: "8× Alpha pots + 4× Bourns PTL45 LED faders + 8× Cherry MX + EC11 encoder" }, "doc"),
      S("Napájení hlavní PCB", "Main PCB power", "USB-C 5 V sink (5,1 kΩ CC1/CC2), PTC 1,5 A, SMBJ5.0CA, 2× AP2112K-3.3", "doc", true),
      S("Podsvícení faderů", "Fader backlight", "3,3 V spínané MOSFETem 2N7002 (PA9 z MCU), oddělené od analogové větve", "doc"),
      S("MIDI / HDMI přes PCB", "MIDI / HDMI via PCB", { cs: "Bez MIDI · HDMI vždy přímo z výpočetního modulu", en: "No MIDI · HDMI always direct from compute module" }, "doc"),
    ],
    gallery: [
      { src: "assets/products/fvck-girl/preview.svg?v=20261119b", cap: { cs: "FVCK_GIRL — přesný layout čelního panelu 1:1 dle PCB (112,5 × 233,05 mm)", en: "FVCK_GIRL — exact 1:1 front panel layout from PCB (112.5 × 233.05 mm)" } },
    ],
    related: ["fvck-boy", "cue-frames"],
  },

  "fvck-boy": {
    division: "VID",
    tab: "desktop",
    name: "FVCK_BOY",
    hp: "CONSOLE · 367×241 mm",
    serial: "DD-FB01 // ARENA.CTRL",
    status: {
      cs: "Revize STM32H562 + kompletní firmware & PCB popisy",
      en: "STM32H562 revision + complete firmware & PCB overlays",
    },
    image: null,
    tagline: {
      cs: "Hardwarová konzole pro Resolume Arena na STM32H562VIT6 s obousměrnou RGB LED maticí (10×5), 87 spínači, 45 analogy a 4 vestavěnými režimy přes jediný enkodér.",
      en: "Hardware Resolume Arena controller built on STM32H562VIT6 with a bidirectional 10×5 RGB LED grid, 87 switches, 45 analog controls, and 4 onboard modes via a single encoder.",
    },
    short: {
      cs: "Konzole 367 × 241 mm: 10×5 Cherry MX RGB Clip Grid, 11 podsvícených faderů PTL45/60, 4×4 OneShot grid, joystick & EC11 enkodér. Primárně Resolume Arena (USB MIDI + OSC SysEx feedback), sekundárně MIDI Sequencer, WAV Sampler a 48 kHz DSP Synth.",
      en: "367 × 241 mm console: 10×5 Cherry MX RGB Clip Grid, 11 backlit PTL45/60 faders, 4×4 OneShot grid, joystick & EC11 encoder. Primary Resolume Arena mode (USB MIDI + OSC SysEx feedback), plus MIDI Sequencer, WAV Sampler, and 48 kHz DSP Synth.",
    },
    long: {
      cs: [
        "PRIMÁRNÍ REŽIM — RESOLUME ARENA CONTROLLER (AR): FVCK_BOY je navržen především jako nekompromisní hardwarový kontroler pro živé VJing a scénické odbavování v Resolume Arena. Ústřední 10×5 mechanický grid (Cherry MX + podsvícení WS2812B-2020) mapuje 10 sloupců × 5 vrstev přímo na klipy v Resolume, doplněný o 10 tlačítek Stop Clip, 10 layer stripů (45mm PTL45 fader + Transmission knob + Vertical pot), 60mm Master fader PTL60, 3 SubMastery (např. Hazer / Fan), 8 knobů Dashboard, 4×4 OneShot / Strobe grid, kontrolní sekci BPM (Play/Pause/Resync/Tap + SHIFT Ch2) a 2osý joystick pro plynulé scrollování.",
        "OBOUSMĚRNÁ KOMUNIKACE & STAVOVÝ AUTOMAT LED: Barva a jas každé z 50 buněk nekopírují jen poslední lokální stisk — autoritativně zobrazují skutečný stav Resolume Arena ze dvou možných cest zpětné vazby: buď přímo přes USB MIDI feedback, nebo přes přiložený Python bridge (resolume_osc_bridge.py), který čte OSC výstup z Resolume a posílá kompaktní SysEx pakety (F0 7D 46 42). Každá buňka rozlišuje stavy IDLE (~2 % pro prázdné sloty), AVAILABLE (~10 % barvy vrstvy), PRESSED (okamžitý 80ms bílý flash), PENDING (pulzující čekání na potvrzení s timeoutem 450 ms), ACTIVE (~90 % při přehrávání) a SELECTED, zatímco LED D82 indikuje stav spojení (oranžová = odpojeno, modrá = čeká na sync, tyrkysová = synchronizováno). Současně běží obousměrné MIDI směrování USB MIDI ↔ TRS Type-A MIDI (J10/J13).",
        "HARDWAROVÁ ARCHITEKTURA (REVIZE STM32H562VIT6): Nová revize opouští RP2350 ve prospěch MCU STM32H562VIT6 (Cortex-M33 @ 240 MHz, 2 MB Flash bez externí QSPI, 640 KB SRAM). Na 2vrstvém PCB (367 × 241 mm) je osazeno 9× 16kanálových multiplexerů CD74HC4067M pro čtení všech 87 tlačítek (Active-Low s RC filtry) a 45 analogových vstupů, samostatný LDO +3V3LED (U13 MIC29302AWU) pro řetězec 81× WS2812B + 4× WS2811, dva USB-C porty (datový J4 s ESD D67 + napájecí J1 s vypínačem SW86), DMX512 XLR-3 (MAX3485), TRS MIDI IN (optočlen 6N137) / OUT a šestice 3,5mm jacků s externím 16bitovým DAC8552 (U16), interním 12bitovým DAC (PA4/PA5) a 5V TTL trigery.",
        "SDÍLENÝ OS & SEKUNDÁRNÍ REŽIMY PŘES ENKODÉR ENC1: Sdílená vrstva firmware (Core/ + OS/) obsluhuje panelovou matici, MIDI i LED displej 10×5 (50px bitmapové menu). Stiskem enkodéru ENC1 lze kdykoli přepnout z Resolume kontroleru (AR) do dalších tří samostatných nástrojů: 5stopého generativního MIDI krokového sekvenceru (SQ — probability, ratchet, polymetrie, Euclidean), 50krokové WAV bicí mašiny (SM — interní 48 kHz DAC) a algoritmického DSP drum syntezátoru (SY — Kick, Snare, Hi-Hat s choke, Tom/Clap/FM přes 16bitový DAC8552 na J3/J9).",
      ],
      en: [
        "PRIMARY MODE — RESOLUME ARENA CONTROLLER (AR): FVCK_BOY is built first and foremost as a dedicated tactile live controller for Resolume Arena. Its central 10×5 mechanical switch matrix (Cherry MX + WS2812B-2020) maps 10 columns × 5 layers directly to clips, backed by 10 Stop Clip switches, 10 full channel strips (45 mm backlit PTL45 fader + Transmission knob + Vertical pot), a 60 mm PTL60 Master fader, 3 SubMasters (e.g. Hazer / Fan), 8 Dashboard knobs, a 4×4 OneShot / Strobe grid, transport & BPM controls (Play/Pause/Resync/Tap + SHIFT page 2), and an analog 2-axis joystick.",
        "BIDIRECTIONAL FEEDBACK & LED STATE MACHINE: Cell colors never just reflect local button presses—they represent the live, authoritative state of Resolume Arena via either native USB MIDI feedback or the included Python OSC-to-USB-MIDI Bridge (resolume_osc_bridge.py) over custom SysEx frames (F0 7D 46 42). Every cell distinguishes IDLE (~2% unassigned), AVAILABLE (~10% layer color), PRESSED (80 ms tactile flash), PENDING (pulsing confirmation wait with 450 ms timeout), ACTIVE (~90% playing), and SELECTED states, while D82 indicates link status (amber = disconnected, blue = awaiting sync, teal = synced), alongside bidirectional USB MIDI ↔ TRS Type-A MIDI Thru.",
        "HARDWARE REVISION (STM32H562VIT6): Moving from RP2350 to STM32H562VIT6 (Cortex-M33 @ 240 MHz, 2 MB internal Flash without external QSPI, 640 KB SRAM), the 367 × 241 mm PCB houses 9× CD74HC4067M 16-channel multiplexers scanning 87 switches and 45 analog channels, a dedicated +3V3LED rail (U13 MIC29302AWU) driving 81× WS2812B + 4× WS2811 fader LEDs, dual USB-C ports (J4 data + J1 power with SW86), DMX512 XLR-3 (MAX3485), 6N137-isolated TRS MIDI IN/OUT, and six 3.5 mm jacks driven by an external 16-bit DAC8552 (SPI2), internal 12-bit DACs, and 5V TTL triggers.",
        "SHARED OS & SECONDARY ENCODER MODES (ENC1): A common OS kernel (Core/ + OS/) handles hardware scanning, MIDI routing, and a 50 px (10×5) RGB menu overlay. Clicking ENC1 switches seamlessly between Resolume Arena (AR) and three standalone instruments: a 5-track generative MIDI step sequencer (SQ), a 50-step WAV sample drum machine (SM), and a pure 48 kHz DSP drum synthesizer (SY — Kick, Snare, Hats with choke, Tom/Clap/FM rendered via the onboard 16-bit DAC8552 to J3/J9).",
      ],
    },
    comparisonMeta: {
      num: { cs: "// 4 APLIKACE V JEDNOM FIRMWARE (MENU ENC1)", en: "// 4 APPS IN ONE FIRMWARE (ENC1 MENU)" },
      heading: { cs: "PŘEHLED VESTAVĚNÝCH REŽIMŮ", en: "ONBOARD APPLICATION MODES" },
      col0: { cs: "APLIKACE / KÓD", en: "APPLICATION / CODE" },
      col1: { cs: "ROLE & VÝSTUP", en: "ROLE & OUTPUT" },
      col2: { cs: "OVLÁDÁNÍ NA GRIDU 10×5", en: "10×5 GRID WORKFLOW" },
      col3: { cs: "KLÍČOVÁ FUNKCE", en: "KEY HIGHLIGHT" },
    },
    comparison: [
      {
        f: { cs: "01 // AR — ARENA (Hlavní)", en: "01 // AR — ARENA (Primary)" },
        orig: { cs: "Resolume Arena Controller přes USB MIDI + OSC SysEx + TRS Thru", en: "Resolume Arena Controller via USB MIDI + OSC SysEx + TRS Thru" },
        v04: { cs: "10 sloupců × 5 vrstev klipů (Ch 1 / SHIFT Ch 2) + Stop Clip + 4×4 Pads", en: "10 columns × 5 layers (Ch 1 / SHIFT Ch 2) + Stop Clip + 4×4 Pads" },
        imp: { cs: "Stav LED vždy odráží potvrzený stav Resolume (State 0..5 + D82 sync)", en: "LEDs always reflect confirmed Resolume state (State 0..5 + D82 sync)" },
      },
      {
        f: { cs: "02 // SQ — SEQUENCER", en: "02 // SQ — SEQUENCER" },
        orig: { cs: "Samostatný generativní MIDI sekvencer přes USB & TRS MIDI OUT", en: "Standalone generative MIDI sequencer over USB & TRS MIDI OUT" },
        v04: { cs: "5 nezávislých MIDI stop × 10 kroků (Step / Vel / Prob / Ratchet / Dens)", en: "5 independent MIDI tracks × 10 steps (Step / Vel / Prob / Ratchet / Dens)" },
        imp: { cs: "Polymetrie, Euclidean, Randomize + Undo, interní/externí MIDI Clock", en: "Polymetry, Euclidean, Randomize + Undo, internal/external MIDI Clock" },
      },
      {
        f: { cs: "03 // SM — SAMPLER", en: "03 // SM — SAMPLER" },
        orig: { cs: "5stopá bicí mašina přehrávající 16bit WAV PCM (interní DAC 48 kHz)", en: "5-track 16-bit WAV PCM drum machine (internal 48 kHz DAC)" },
        v04: { cs: "10–50 kroků na 5 stránkách (Kick / Snare / CHH / OHH / Perc + Live Pads)", en: "10–50 steps across 5 pages (Kick / Snare / CHH / OHH / Perc + Live Pads)" },
        imp: { cs: "Pitch, Reverse, Choke Group, Micro-timing, Euclidean & Kit/Pattern banky", en: "Pitch, Reverse, Choke Group, Micro-timing, Euclidean & Kit/Pattern banks" },
      },
      {
        f: { cs: "04 // SY — SYNTH", en: "04 // SY — SYNTH" },
        orig: { cs: "Čistá DSP bicí syntéza na STM32 přes 16bit DAC8552 @ 48 kHz -> J3/J9", en: "Pure STM32 DSP drum synthesis via 16-bit DAC8552 @ 48 kHz -> J3/J9" },
        v04: { cs: "10–50 kroků s per-step Pitch / Decay / Accent / Ratchet & Performance pady", en: "10–50 steps with per-step Pitch / Decay / Accent / Ratchet & Performance pads" },
        imp: { cs: "Kick/Snare/Hats + Track 5 Tom↔Clap↔FM, Parameter Drift & Master Comp/Lim", en: "Kick/Snare/Hats + Track 5 Tom↔Clap↔FM, Parameter Drift & Master Comp/Lim" },
      },
    ],
    useCases: [
      {
        t: { cs: "Živé odbavení Resolume Arena (Hlavní)", en: "Live Resolume Arena shows (Primary)" },
        d: {
          cs: "Okamžitý vizuální přehled obsazených, hrajících a vybraných klipů v 10 sloupcích a 5 vrstvách bez koukání na notebook — včetně synchronizace po změně myší v PC.",
          en: "Instant visual overview of available, active, and selected clips across 10 columns and 5 layers without staring at your laptop—even staying synced after mouse edits.",
        },
      },
      {
        t: { cs: "Hmatový mix, efekty & BPM Control", en: "Tactile mixing, FX & BPM control" },
        d: {
          cs: "10 podsvícených faderů PTL45 + Master PTL60, 10 Transmission + 10 Vertical potů, SubMastery pro hazer/fan, 8 Dashboard knobů a 16 OneShot/Strobe padů pod prsty.",
          en: "10 backlit PTL45 faders + Master PTL60, 10 Transmission + 10 Vertical pots, SubMasters for hazer/fan, 8 Dashboard knobs, and 16 OneShot/Strobe pads at hand.",
        },
      },
      {
        t: { cs: "Samostatný MIDI Sequencer pro rack i klub", en: "Standalone MIDI Sequencer for rack & stage" },
        d: {
          cs: "Přepnutím přes ENC1 na SQ se konzole změní na 5stopý polyrytmický MIDI sekvencer pro syntezátory přes USB i TRS Type-A MIDI.",
          en: "Spin ENC1 to SQ and the console turns into a 5-track polyrhythmic MIDI sequencer driving synths over USB and TRS Type-A MIDI.",
        },
      },
      {
        t: { cs: "Vestavěný WAV Sampler & DSP Drum Synth", en: "Built-in WAV Sampler & DSP Drum Synth" },
        d: {
          cs: "Režimy SM a SY mění kontroler v 50krokovou bicí mašinu bez PC — s 48 kHz výstupem přímo na jacky z vestavěných DAC převodníků.",
          en: "Modes SM and SY transform the controller into a 50-step standalone drum machine with direct 48 kHz audio from the onboard DACs.",
        },
      },
    ],
    controls: {
      cs: [
        "10×5 Clip / Step Grid (SW1..SW50): mechanické spínače Cherry MX s adresovatelnými RGB LED WS2812B-2020",
        "10× Stop Clip / Track Strip (SW51..SW60) & 4×4 OneShot / Mode Grid (SW64..SW82)",
        "10× podsvícený 45mm fader PTL45 (WS2811 LED) + 1× 60mm Master fader PTL60 (R147)",
        "10× otočný Layer Trans knob (RV2..RV11) + 10× vertikální pot Alps (R81..R90) + horizontální pot RV1",
        "8× Dashboard knob (RV13, 15..17, 19..22) + 3× SubMaster (RV12, 14, 18) + 5× taktické tlačítko (SW95..SW99)",
        "Control Strip (SHIFT SW61, BPM Play/Pause/Resync/Tap SW62..66) + 2osý joystick U14 + enkodér ENC1",
        "Konektory: USB-C Data (J4), USB-C Power + vypínač SW86 (J1), DMX512 XLR-3 (J2), TRS MIDI IN/OUT (J10/J13), 6× 3,5mm Audio/CV/Gate/Trig (J3, J5..J9)",
      ],
      en: [
        "10×5 Clip / Step Grid (SW1..SW50): Cherry MX mechanical switches with individually addressable WS2812B-2020 LEDs",
        "10× Stop Clip / Track Strip (SW51..SW60) & 4×4 OneShot / Mode Grid (SW64..SW82)",
        "10× backlit 45 mm PTL45 faders (WS2811 LEDs) + 1× 60 mm Master fader PTL60 (R147)",
        "10× rotary Layer Trans pots (RV2..RV11) + 10× vertical Alps pots (R81..R90) + horizontal pot RV1",
        "8× Dashboard knobs (RV13, 15..17, 19..22) + 3× SubMaster knobs (RV12, 14, 18) + 5× tactile buttons (SW95..SW99)",
        "Control Strip (SHIFT SW61, BPM Play/Pause/Resync/Tap SW62..66) + 2-axis joystick U14 + ENC1 rotary push-encoder",
        "Ports: USB-C Data (J4), USB-C Power + SW86 switch (J1), DMX512 XLR-3 (J2), TRS MIDI IN/OUT (J10/J13), 6× 3.5 mm Audio/CV/Gate/Trig (J3, J5..J9)",
      ],
    },
    specs: [
      S("Hlavní určení", "Primary role", { cs: "Resolume Arena Controller (obousměrný USB MIDI + OSC Bridge)", en: "Resolume Arena Controller (bidirectional USB MIDI + OSC Bridge)" }, "doc", true),
      S("Rozměry PCB / vrstvy", "PCB size / layers", "367,3 × 240,7 mm (obdélník) · 2vrstvá FR-4 · 453 pouzder", "doc", true),
      S("Řídicí MCU", "Main MCU", "STM32H562VIT6 (ARM Cortex-M33 @ 240 MHz, 2 MB Flash, 640 KB SRAM)", "doc", true),
      S("Vstupní matice", "Control matrix", { cs: "87× spínač (6× CD74HC4067M) + 45× analog (3× CD74HC4067M) + EC11 ENC1", en: "87× switches (6× CD74HC4067M) + 45× analogs (3× CD74HC4067M) + EC11 ENC1" }, "doc", true),
      S("RGB LED systém", "RGB LED system", "81× WS2812B-2020 + 4× WS2811 (11 fader LED) · LDO U13 MIC29302AWU (+3V3LED)", "doc", true),
      S("USB & MIDI I/O", "USB & MIDI I/O", { cs: "USB-C Data (J4, ESD D67) + USB-C PWR (J1) · TRS Type-A MIDI IN (6N137) & OUT (Thru)", en: "USB-C Data (J4, ESD D67) + USB-C PWR (J1) · TRS Type-A MIDI IN (6N137) & OUT (Thru)" }, "doc", true),
      S("DMX512 & Jack výstupy", "DMX512 & Jack I/O", { cs: "XLR-3 MAX3485 (J2) · 2× 16bit DAC8552 (J3/J9) · 2× 12bit DAC (J5/J7) · 2× 5V Trig (J6/J8)", en: "XLR-3 MAX3485 (J2) · 2× 16-bit DAC8552 (J3/J9) · 2× 12-bit DAC (J5/J7) · 2× 5V Trig (J6/J8)" }, "doc"),
      S("Režimy OS (ENC1 menu)", "OS Modes (ENC1 menu)", { cs: "1. AR Arena (hlavní) · 2. SQ Sequencer · 3. SM Sampler · 4. SY DSP Synth (48 kHz)", en: "1. AR Arena (primary) · 2. SQ Sequencer · 3. SM Sampler · 4. SY DSP Synth (48 kHz)" }, "doc", true),
      S("Testy firmware", "Firmware tests", { cs: "5 host testovacích sad (OS Menu, Resolume 12 scénářů, Seq, Sampler, Synth)", en: "5 host test suites (OS Menu, Resolume 12 scenarios, Seq, Sampler, Synth)" }, "doc"),
    ],
    gallery: [],
    related: ["fvck-girl", "dmx-out", "cue-frames"],
  },

  "decoy-grid": {
    division: "VID",
    tab: "desktop",
    name: "DECOY_GRID",
    hp: "MODULAR · 106×106 mm",
    serial: "DD-GR01 // MAG.MESH",
    status: {
      cs: "GRID_CORE KiCad 10 + 7 modulů + STM32H562 firmware",
      en: "GRID_CORE KiCad 10 + 7 modules + STM32H562 firmware",
    },
    image: "assets/products/decoy-grid/preview.svg",
    tagline: {
      cs: "Otevřený modulární magnetický MIDI/HID kontroler inspirovaný Intech Studio Grid: 106 × 106 mm bloky (EN16, PO16, BU16, PBF4, EF44, TEK2, VSN1) propojené 4směrnou pogo-pin sběrnicí přes jediný USB-C kabel.",
      en: "Open modular magnetic MIDI/HID controller ecosystem cloning Intech Studio Grid: 106 × 106 mm tiles (EN16, PO16, BU16, PBF4, EF44, TEK2, VSN1) linked via 4-edge pogo-pin mesh over a single USB-C cable.",
    },
    short: {
      cs: "7 výměnných modulů na univerzální desce GRID_CORE (STM32H562RGT6 @ 250 MHz): 8× N52 magnetů + 4× symetrický 6pin pogo UART mesh na každé hraně, jednokabelové USB-C napájení až 8 bloků, USB MIDI/HID & RGB LED zpětná vazba.",
      en: "7 modular tops on a universal GRID_CORE motherboard (STM32H562RGT6 @ 250 MHz): 8× N52 magnets + 4× symmetric 6-pin pogo UART mesh per edge, single USB-C powering up to 8 tiles, USB MIDI/HID & RGB LED feedback.",
    },
    long: {
      cs: [
        "UNIVERZÁLNÍ ZÁKLADNA GRID_CORE (106 × 106 MM): Každý blok ekosystému DECOY_GRID sdílí stejnou 4vrstvou základní desku GRID_CORE s procesorem STM32H562RGT6 (Cortex-M33 @ 250 MHz, 1 MB Flash, 640 KB SRAM), duálním LDO napájením AP2112K-3.3 (+3V3 digitální / +3.3V analogová větev) a USB-C konektorem s ESD ochranou USBLC6-2SC6. Přiložením horní ovládací desky na 2×20 konektor J_TOP_A firmware automaticky rozpozná typ modulu přes rezistorový dělič MOD_ID_ADC.",
        "4SMĚRNÁ MAGNETICKÁ POGO-PIN SBĚRNICE (ROTATION-AGNOSTIC): Všechny čtyři hrany desky nesou dvojici N52 neodymových magnetů (3×3×3 mm) a vycentrovaný 6pinový pogo konektor se symetrickým palindromickým pinoutem [GND, +5V, TX, RX, +5V, GND]. Díky zrcadlovému rozložení pinů i magnetů lze moduly skládat libovolně otočené o 0° / 90° / 180° / 270° bez rizika zkratu. Čtyři hardwarové UART sběrnice (USART1/2/3/6) přenášejí události i napájení napříč celou sítí k uzlu připojenému k USB-C.",
        "KOMPLETNÍ ŘADA 7 MODULŮ (EN16, PO16, BU16, PBF4, EF44, TEK2, VSN1): Řada pokrývá 16× nekonečný push enkodér (EN16), 16× analogový potenciometr (PO16), 16× Hall/MX tlačítko (BU16), hybridní mixážní moduly s 30mm a 60mm fadery (PBF4, EF44), duální bezdotyková jog kolečka AS5600 (TEK2) i vizuální kontroler VSN1 s 320×240 IPS displejem ST7789.",
      ],
      en: [
        "UNIVERSAL GRID_CORE MOTHERBOARD (106 × 106 MM): Every tile in the DECOY_GRID ecosystem shares the same 4-layer GRID_CORE motherboard built around an STM32H562RGT6 (Cortex-M33 @ 250 MHz, 1 MB Flash, 640 KB SRAM), dual AP2112K-3.3 LDO rails (digital +3V3 and clean analog +3.3V), and a USBLC6-2SC6-protected USB-C port. Attached top decks are auto-identified over the 2×20 J_TOP_A header via MOD_ID_ADC.",
        "4-EDGE SYMMETRIC MAGNETIC POGO-PIN MESH: Each edge pairs two N52 neodymium magnets (3×3×3 mm) with a centered 6-pin spring-loaded pogo bus in a palindromic layout [GND, +5V, TX, RX, +5V, GND]. Any tile snaps onto any edge in 0°, 90°, 180°, or 270° orientation with zero shorting risk, while USART1/2/3/6 dynamically discover neighbor coordinates and route events to the USB-C Master.",
        "COMPLETE 7-MODULE LINEUP (EN16, PO16, BU16, PBF4, EF44, TEK2, VSN1): Covers 16× push encoders (EN16), 16× rotary pots (PO16), 16× Hall/MX keys (BU16), 30 mm / 60 mm fader hybrids (PBF4, EF44), dual AS5600 jog wheels (TEK2), and the VSN1 visual unit with a 320×240 ST7789 IPS display.",
      ],
    },
    comparisonMeta: {
      num: { cs: "// RODINA MODULŮ DECOY_GRID (106 × 106 MM)", en: "// DECOY_GRID MODULE FAMILY (106 × 106 MM)" },
      heading: { cs: "PŘEHLED 7 MODULŮ EKOSYSTÉMU", en: "7-MODULE ECOSYSTEM COMPARISON" },
      col0: { cs: "PARAMETR", en: "PARAMETER" },
      col1: { cs: "4×4 MATICE: EN16 / PO16 / BU16", en: "4×4 MATRIX: EN16 / PO16 / BU16" },
      col2: { cs: "HYBRIDNÍ FADERY: PBF4 / EF44", en: "FADER HYBRIDS: PBF4 / EF44" },
      col3: { cs: "JOG & DISPLEJ: TEK2 / VSN1", en: "JOG & DISPLAY: TEK2 / VSN1" },
    },
    comparison: [
      {
        f: { cs: "Ovládací prvky", en: "Controls" },
        orig: { cs: "EN16: 16× push enkodér · PO16: 16× pot · BU16: 16× Hall/MX klávesa", en: "EN16: 16× push encoders · PO16: 16× pots · BU16: 16× Hall/MX keys" },
        v04: { cs: "PBF4: 4× pot + 4× 30mm fader + 4× btn · EF44: 4× enkodér + 4× 60mm fader", en: "PBF4: 4× pots + 4× 30 mm faders + 4× btns · EF44: 4× encoders + 4× 60 mm faders" },
        imp: { cs: "TEK2: 2× jog + 8× Hall btn · VSN1: 320×240 IPS LCD + 1× jog + 8× Hall + 4× soft btn", en: "TEK2: 2× jogs + 8× Hall keys · VSN1: 320×240 IPS LCD + 1× jog + 8× Hall + 4× soft btns" },
      },
      {
        f: { cs: "Senzory & skenování", en: "Sensing & scan" },
        orig: { cs: "6× 74HC165 (SPI1) / CD74HC4067M (12bit ADC)", en: "6× 74HC165 (SPI1) / CD74HC4067M (12-bit ADC)" },
        v04: { cs: "CD74HC4067M + přímé ADC vstupy + 74HC165", en: "CD74HC4067M + direct ADC channels + 74HC165" },
        imp: { cs: "AS5600 12bit magnetické Hall enkodéry (I2C1) + ST7789 SPI1 LCD", en: "AS5600 12-bit magnetic Hall encoders (I2C1) + ST7789 SPI1 LCD" },
      },
      {
        f: { cs: "Magnetické propojení", en: "Magnetic mesh" },
        orig: { cs: "4× symetrický 6pin pogo konektor + 8× N52 magnet", en: "4× symmetric 6-pin pogo connector + 8× N52 magnets" },
        v04: { cs: "4× symetrický 6pin pogo konektor + 8× N52 magnet", en: "4× symmetric 6-pin pogo connector + 8× N52 magnets" },
        imp: { cs: "4× symetrický 6pin pogo konektor + 8× N52 magnet", en: "4× symmetric 6-pin pogo connector + 8× N52 magnets" },
      },
      {
        f: { cs: "Protokoly", en: "Protocols" },
        orig: { cs: "USB MIDI, TRS Type-A MIDI, USB HID, 4× page ActionEngine", en: "USB MIDI, TRS Type-A MIDI, USB HID, 4× page ActionEngine" },
        v04: { cs: "USB MIDI, TRS Type-A MIDI, USB HID, 4× page ActionEngine", en: "USB MIDI, TRS Type-A MIDI, USB HID, 4× page ActionEngine" },
        imp: { cs: "USB MIDI, TRS MIDI, HID + živá telemetrie na IPS LCD (VSN1)", en: "USB MIDI, TRS MIDI, HID + live IPS LCD telemetry (VSN1)" },
      },
    ],
    useCases: [
      {
        t: { cs: "Rozšiřitelný control surface pro DAW, VJing & DMX", en: "Expandable control surface for DAW, VJing & DMX" },
        d: {
          cs: "Přicvakni EN16, EF44 a VSN1 jedním USB-C kabelem podle konkrétní show — bez driverů a bez změti kabelů.",
          en: "Snap EN16, EF44, and VSN1 together over a single USB-C cable tailored to each show — class-compliant and cable-free.",
        },
      },
      {
        t: { cs: "Komplementární ovladač k FVCK_BOY, FVCK_GIRL & DMX_Processor", en: "Companion surface for FVCK_BOY, FVCK_GIRL & DMX_Processor" },
        d: {
          cs: "Volitelný TRS Type-A MIDI port (UART5) i USB MIDI umožňují ovládat video shadery FVCK_GIRL nebo MA3 Grid palety v DMX_Processoru.",
          en: "Optional TRS Type-A MIDI (UART5) and USB MIDI drive FVCK_GIRL video shaders or MA3 Grid palettes on DMX_Processor.",
        },
      },
    ],
    controls: {
      cs: [
        "EN16 (DD-GR01): 16× nekonečný push enkodér + 16× RGB LED prstenec",
        "PO16 (DD-GR02): 16× otočný potenciometr 10 kΩ + 16× RGB LED",
        "BU16 (DD-GR03): 16× Hall-effect / MX spínač + 16× RGB LED",
        "PBF4 (DD-GR04): 4× pot + 4× 30mm fader + 4× tlačítko + 12× RGB LED",
        "EF44 (DD-GR05): 4× push enkodér + 4× 60mm fader + 8× RGB LED",
        "TEK2 (DD-GR06): 2× AS5600 push jog kolečko + 8× Hall tlačítko",
        "VSN1 (DD-GR07): 320×240 IPS LCD (ST7789) + 1× jog + 8× Hall + 4× soft tlačítko",
      ],
      en: [
        "EN16 (DD-GR01): 16× endless push encoders + 16× RGB LED rings",
        "PO16 (DD-GR02): 16× 10 kΩ rotary pots + 16× RGB LEDs",
        "BU16 (DD-GR03): 16× Hall-effect / MX switches + 16× RGB LEDs",
        "PBF4 (DD-GR04): 4× pots + 4× 30 mm faders + 4× buttons + 12× RGB LEDs",
        "EF44 (DD-GR05): 4× push encoders + 4× 60 mm faders + 8× RGB LEDs",
        "TEK2 (DD-GR06): 2× AS5600 push jog wheels + 8× Hall switches",
        "VSN1 (DD-GR07): 320×240 IPS LCD (ST7789) + 1× jog + 8× Hall + 4× soft keys",
      ],
    },
    specs: [
      S("Formát bloku", "Tile dimensions", "106,0 × 106,0 mm (zaoblení R3 mm, univerzální základna GRID_CORE)", "doc", true),
      S("Hlavní MCU", "Main MCU", "STM32H562RGT6 (LQFP-64, Cortex-M33 @ 250 MHz, 1 MB Flash, 640 KB SRAM)", "doc", true),
      S("Magnetická sběrnice", "Magnetic mesh bus", "4× 6pin symetrický pogo konektor (USART1/2/3/6) + 8× N52 magnet 3×3×3 mm", "doc", true),
      S("USB-C & napájení", "USB-C & power", "Jednokabelový USB-C Host (5 V, 3 A PTC, SS34 power-OR) + 2× AP2112K-3.3 (+3V3 / +3.3V)", "doc", true),
      S("Rozhraní horní desky", "Top-deck interface", "J_TOP_A (2×20 pin): SPI1, SPI2 (WS2812B), I2C1 (AS5600), 16ch MUX ADC, MOD_ID_ADC", "doc"),
      S("Open-hardware předloha", "Reference design", "Plný klon Intech Studio Grid (EN16, PO16, BU16, PBF4, EF44, TEK2, VSN1)", "doc", true),
    ],
    gallery: [
      { src: "assets/products/decoy-grid/preview.svg", cap: { cs: "DECOY_GRID — přehled všech 7 magnetických modulů (EN16..VSN1)", en: "DECOY_GRID — full 7-module magnetic ecosystem overview (EN16..VSN1)" } },
      { src: "assets/products/decoy-grid/en16.svg", cap: { cs: "EN16 — 16× nekonečný push enkodér", en: "EN16 — 16× endless push encoders" } },
      { src: "assets/products/decoy-grid/po16.svg", cap: { cs: "PO16 — 16× otočný potenciometr", en: "PO16 — 16× rotary potentiometers" } },
      { src: "assets/products/decoy-grid/bu16.svg", cap: { cs: "BU16 — 16× Hall/MX tlačítko", en: "BU16 — 16× Hall/MX keys" } },
      { src: "assets/products/decoy-grid/pbf4.svg", cap: { cs: "PBF4 — 4× pot + 4× 30mm fader + 4× tlačítko", en: "PBF4 — 4× pots + 4× 30 mm faders + 4× buttons" } },
      { src: "assets/products/decoy-grid/ef44.svg", cap: { cs: "EF44 — 4× push enkodér + 4× 60mm fader", en: "EF44 — 4× push encoders + 4× 60 mm faders" } },
      { src: "assets/products/decoy-grid/tek2.svg", cap: { cs: "TEK2 — 2× jog kolečko + 8× Hall tlačítko", en: "TEK2 — 2× jog wheels + 8× Hall keys" } },
      { src: "assets/products/decoy-grid/vsn1.svg", cap: { cs: "VSN1 — 320×240 IPS LCD + jog + 8× Hall", en: "VSN1 — 320×240 IPS LCD + jog + 8× Hall" } },
    ],
    related: ["fvck-boy", "fvck-girl", "dmx-processor"],
  },

  /* ------------------------------------------------------- RETRO & NOVÉ MODULY */
  "opl3-fm": {
    division: "AUD",
    name: "OPL3 FM",
    hp: "18 HP",
    serial: "DD-RT04 // RTR.FM.01",
    status: { cs: "Schéma + 2vrstvá PCB + panel + firmware", en: "Schematic + 2-layer PCB + panel + firmware" },
    image: "assets/products/opl3-fm/preview.png?v=20261130r21",
    tagline: {
      cs: "Monofonní 4-operátorový FM oscilátor se skutečným čipem Yamaha YMF262-M (OPL3) a 16bit DAC YAC512-M.",
      en: "Monophonic 4-operator FM oscillator powered by a genuine Yamaha YMF262-M (OPL3) & 16-bit YAC512-M DAC.",
    },
    short: {
      cs: "18 HP RETRO edice (smaragdová maska + ENIG zlato): autentický LSI čip YMF262-M @ 14,31818 MHz, 4 algoritmy 4-OP FM, 8 průběhů WS0–WS7, hardwarový ADSR / Drone režim, 15bit oversampling ADC a dvoubodová 1V/Oct kalibrace.",
      en: "18 HP RETRO edition (emerald green + ENIG gold): genuine YMF262-M LSI silicon @ 14.31818 MHz, 4 4-OP FM algorithms, 8 OPL3 waveforms (WS0–WS7), hardware ADSR / Drone mode, 15-bit oversampled ADC, and 2-point 1V/Oct calibration.",
    },
    long: {
      cs: [
        "SKUTEČNÝ KŘEMÍK YAMAHA OPL3 V EURORACKU: OPL3 FM není softwarová emulace — veškerý zvuk generuje originální 4-operátorový FM syntezátorový čip Yamaha YMF262-M napojený na sériový 16bitový DAC Yamaha YAC512-M s přesným hodinovým oscilátorem 14,31818 MHz (vzorkovací kmitočet 49,716 kHz). O řízení sběrnice, snímání potenciometrů a CV vstupů se stará 32bitový mikrokontrolér STM32G0B1RET6 (64 MHz).",
        "4-OP FM ALGORITMY, RATIO & 8 PRŮBĚHŮ (WS0–WS7): Ovladač ALGO vybírá jeden ze 4 hardwarových 4-operátorových FM algoritmů (FM-FM, FM-AM, AM-FM, AM-AM) s automatickou kompenzací hlasitosti nosičů. Knob RATIO volí z 24 přednastavených poměrů násobičů operátorů (s hysterezí proti přeskokům), FM INDEX řídí modulační hloubku, FEEDBACK zpětnou vazbu OP1 (0–7) a WAVE přepíná 12 kombinací osmi ikonických průběhů OPL3 (WS0–WS7 zobrazených přímo v osciloskopickém okně na čelním panelu).",
        "HARMONICKÁ PŘESNOST & DRONE REŽIM: Vstup 1V/OCT (0–8 V) prochází přesným tenkovrstvým děličem (0,1 %, 25 ppm/°C) a 15bitovým hardwarově převzorkovaným ADC (64× oversampling na referenci REF3030 3,000 V) s rozlišením ~0,34 centu a dvoubodovou kalibrací (0 V / 5 V) uloženou s CRC-32 ve Flash. Při vytažení kabelu ze vstupu GATE se modul automaticky přepne do kontinuálního Drone režimu; po zapojení Gate spouští interní hardwarovou obálku ADSR všech operátorů.",
        "ANALOGOVÝ VÝSTUP & RETRO PANEL: Dvojice sample-hold kondenzátorů C0G a trojpólový rekonstrukční LPF (TL074IDR, útlum vzorkování > 27 dB) dodávají čistý 10 Vpp signál přes výstupní ochranu 1,00 kΩ. Všechna SMD elektronika sedí jednostranně na B.Cu dvouvrstvé desky a smaragdově zelený přední panel s ENIG zlatými ISA edge-fingery a reliéfem křemíkového čipu (retro_silicon) nese schémata všech 4 algoritmů i 8 průběhů OPL3.",
      ],
      en: [
        "GENUINE YAMAHA OPL3 SILICON IN EURORACK: OPL3 FM is no software emulation—all audio is synthesized directly by an authentic Yamaha YMF262-M 4-operator FM chip paired with a YAC512-M 16-bit serial DAC clocked at 14.31818 MHz (49.716 kHz sample rate). An STM32G0B1RET6 MCU (64 MHz) handles shadow-cached register writes, hysteresis filtering, and high-resolution CV/pot scanning.",
        "4-OP FM ALGORITHMS, RATIOS & 8 WAVEFORMS (WS0–WS7): ALGO sweeps across all 4 hardware 4-operator topologies (FM-FM, FM-AM, AM-FM, AM-AM) with automatic carrier gain compensation. RATIO steps cleanly through 24 curated operator multiplier ratios, FM INDEX sets modulation depth, FEEDBACK controls OP1 self-modulation (0–7), and WAVE selects 12 combinations of the 8 classic OPL3 waveforms printed directly on the panel.",
        "1V/OCT PRECISION & AUTOMATIC DRONE: The 1V/OCT input (0–8 V) uses 0.1% / 25 ppm/°C thin-film dividers feeding a 15-bit hardware-oversampled ADC (64× on a 3.000 V REF3030 reference, ~0.34-cent step) with 2-point Flash calibration (CRC-32 protected). Unplugging the GATE jack switches straight to continuous Drone mode; patching a Gate engages the YMF262's internal hardware ADSR across all active operators.",
        "3RD-ORDER LPF & RETRO PCB PANEL: C0G sample-and-hold capacitors and a 3rd-order TL074 reconstruction filter (> 27 dB sample-clock attenuation) deliver a hot 10 Vpp Eurorack output. Built on a 2-layer single-sided B.Cu SMD PCB behind an emerald green + ENIG gold RETRO front panel with silicon-die copper relief and ISA edge fingers.",
      ],
    },
    useCases: [
      {
        t: { cs: "Autentická Sound Blaster / AdLib FM syntéza", en: "Authentic Sound Blaster / AdLib FM tones" },
        d: {
          cs: "Skutečný čip YMF262-M dává nezaměnitelné kovové basy, zvonky, chiptune leady i syrovou digitální zpětnou vazbu přímo v moduláru.",
          en: "Real YMF262-M silicon delivers unmistakable metallic basses, bells, chiptune leads, and raw feedback grit straight in your rack.",
        },
      },
      {
        t: { cs: "4-OP FM s CV modulací v reálném čase", en: "Live CV modulation over 4-OP FM" },
        d: {
          cs: "Vstupy FM CV, RATIO CV a FB CV dovolují modulovat barvu, poměr operátorů i feedback pomocí LFO nebo obálek bez klikání.",
          en: "Dedicated FM CV, RATIO CV, and FB CV jacks sweep timbre, harmonic ratios, and feedback smoothly via rack LFOs and envelopes.",
        },
      },
      {
        t: { cs: "Drone VCO nebo samostatný ADSR hlas", en: "Drone VCO or self-contained ADSR voice" },
        d: {
          cs: "Bez zapojeného Gate hraje modul trvale jako komplexní 4-OP oscilátor; s Gate kabelem funguje jako kompletní FM hlas s vestavěným ADSR.",
          en: "Unpatched Gate gives a continuous 4-OP drone oscillator; patched Gate turns it into a full FM voice with onboard hardware ADSR.",
        },
      },
    ],
    controls: {
      cs: [
        "TUNE, RATIO (24 poměrů), FM INDEX, FEEDBACK (0–7), ALGO (1–4 s blokovými ikonami), WAVE (12 sad WS0–WS7)",
        "ATK, DEC, SUS, REL — interní hardwarová obálka YMF262-M + LEVEL (výstupní úroveň)",
        "Vstupy: 1V/OCT (0–8 V), FM CV, RATIO CV, FB CV (0–5 V), GATE (0–10 V + detekce Drone)",
        "Výstup: OUT (10 Vpp / 1,00 kΩ) + indikátory GATE / CAL a tlačítko SW_CAL na PCB",
      ],
      en: [
        "TUNE, RATIO (24 presets), FM INDEX, FEEDBACK (0–7), ALGO (1–4 with block icons), WAVE (12 WS0–WS7 sets)",
        "ATK, DEC, SUS, REL — YMF262-M internal hardware envelope + analog LEVEL attenuator",
        "Inputs: 1V/OCT (0–8 V), FM CV, RATIO CV, FB CV (0–5 V), GATE (0–10 V + Drone auto-detect)",
        "Output: OUT (10 Vpp / 1.00 kΩ) + GATE / CAL LEDs and rear SW_CAL calibration button",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "18 HP (91,24 mm × 128,50 mm) / 3U", "doc", true),
      S("Zvukový čip & DAC", "Sound IC & DAC", "Yamaha YMF262-M (OPL3) + YAC512-M (16 bit DAC)", "doc", true),
      S("Hodinový kmitočet", "Master clock", "14,31818 MHz (fs ≈ 49,716 kHz)", "doc", true),
      S("Řídicí MCU", "Control MCU", "STM32G0B1RET6 (Cortex-M0+ @ 64 MHz, 15bit oversampled ADC)", "doc", true),
      S("Pitch & CV vstupy", "Pitch & CV inputs", { cs: "1V/OCT (0–8 V, ~0,34 centu) + 3× CV (0–5 V) + Gate/Drone", en: "1V/OCT (0–8 V, ~0.34 ct) + 3× CV (0–5 V) + Gate/Drone" }, "doc", true),
      S("Audio výstup", "Audio output", "10,0 Vpp (3. řád LPF, Z_out = 1,00 kΩ)", "doc", true),
      S("Čelní panel", "Front panel", { cs: "RETRO smaragdově zelená PCB + ENIG zlato + reliéf retro_silicon", en: "RETRO emerald green PCB + ENIG gold + retro_silicon relief" }, "doc"),
      S("Odběr +12 V / −12 V", "Current draw +12 V / −12 V", "+12 V ≈ 76 mA · −12 V ≈ 16 mA", "doc", true),
    ],
    gallery: [
      { src: "assets/products/opl3-fm/preview.png?v=20261130r21", cap: { cs: "Čelní panel 18 HP — RETRO smaragdová + ENIG zlato (retro_silicon)", en: "18 HP Front Panel — RETRO Emerald + ENIG Gold (retro_silicon)" } },
    ],
    related: ["triple-psg", "elements-v04", "cube-seq", "the-out"],
  },

  "triple-psg": {
    division: "AUD",
    name: "TRIPLE PSG",
    hp: "20 HP",
    serial: "DD-RT03 // RTR.PSG.03",
    status: { cs: "Schéma + PCB + panel + firmware + SysEx", en: "Schematic + PCB + panel + firmware + SysEx" },
    image: "assets/products/triple-psg/preview.png?v=20261130r21",
    tagline: {
      cs: "Tříhlasý chiptune oscilátor s paticí pro originální AY-3-8910 / YM2149F, MIDI CC & SysEx.",
      en: "Triple chiptune voice with drop-in autodetect socket for AY-3-8910 / YM2149F, MIDI CC & SysEx.",
    },
    short: {
      cs: "20 HP RETRO edice (smaragdová + ENIG zlato): 3 nezávislé PSG kanály (OSC A/B/C + MIX OUT), autodetekce AY-3-8910 / YM2149F @ 2,000 MHz, 8 hardwarových obálek, LFSR šum, FM IN, TRS MIDI Type-A (Ch 1–3) i přímý zápis registrů přes SysEx.",
      en: "20 HP RETRO edition (emerald green + ENIG gold): 3 independent PSG voices (OSC A/B/C + MIX OUT), AY-3-8910 / YM2149F drop-in autodetection @ 2.000 MHz, 8 hardware envelopes, LFSR noise, FM IN, TRS Type-A MIDI (Ch 1–3) & raw register SysEx.",
    },
    long: {
      cs: [
        "AUTODETEKCE AY-3-8910 vs. YM2149F BEZ JUMPERŮ: TRIPLE PSG osazuje originální 40pinovou DIP patici (U6), do které lze bez jakýchkoli úprav zasunout legendární zvukový čip General Instrument AY-3-8910 (ZX Spectrum 128K, MSX, Amstrad CPC) nebo Yamaha YM2149F (Atari ST). Při startu firmware STM32C071 čip automaticky identifikuje zpětným čtením registru R1, dodává mu přesné 2,0000 MHz (±50 ppm) hodiny a přizpůsobí obálkové rozlišení (16 kroků u AY vs. 32 kroků u YM).",
        "TŘI NEZÁVISLÉ HLASY + CHYTRÝ ANALOGOVÝ MIX: Sekce OSC A (MAIN) nabízí plné panelové ovládání: PITCH A, FINE A, FM AMT (bipolární FM modulace z jacku FM IN), LEVEL A, ENV SPD, přepínače TONE / BOTH / NOISE a ENV ON / OFF, plus tlačítko SHAPE se třemi indikačními LED (S0–S2) pro cyklování 8 tvarů hardwarové obálky. Sekce OSC B a OSC C disponují vlastními ovladači PITCH a LEVEL a každý z hlasů má vlastní 1V/OCT, LVL CV, GATE a samostatný výstup OSC A/B/C OUT (8,5–12,5 Vpp) i společný součtový výstup MIX OUT.",
        "PLNÝ MIDI & SYSEX PŘÍSTUP PRO VŠECHNY 3 KANÁLY: Optoizolovaný vstup MIDI A IN (3,5 mm TRS Type A, 6N137S) mapuje MIDI kanály 1–3 přímo na OSC A, OSC B a OSC C včetně Velocity a Pitch Bendu (±2 půltóny). Zatímco fyzický panel šetří místo u OSC B a C, přes MIDI CC (CC 7 Volume, CC 14 Fine Tune, CC 15 Tone/Noise/Mute, CC 16 Env Enable, CC 17 Noise Period, CC 18 Env Period, CC 19 Env Shape) i SysEx rámce (F0 7D 50 <CMD> ... F7) máte identický přístup k úplně všem funkcím včetně přímého zápisu do registrů R0–R15.",
        "RETRO ARCADE PANEL & 1:1 HARDWAROVÝ DESIGN: Na smaragdově zeleném panelu s měděným reliéfem retro_arcade (Outrun slunce, Space Invaders a laserová mřížka) jsou přímo vytištěny průběhy všech 8 hardwarových obálek (000–111), blokové schéma 3× PSG MIX (0xFFFD), piktogram 5pin DIN MIDI i ISA zlaté edge-fingery.",
      ],
      en: [
        "JUMPER-FREE AY-3-8910 / YM2149F AUTODETECTION: TRIPLE PSG features a 40-pin DIP socket (U6) accepting either a classic General Instrument AY-3-8910 (ZX Spectrum 128K, MSX, Amstrad CPC) or Yamaha YM2149F (Atari ST) with zero hardware jumpers. On boot, the STM32C071 firmware identifies the installed chip via register readback, clocks it at a rock-solid 2.0000 MHz (±50 ppm), and adapts to 16-step (AY) or 32-step (YM) envelope curves.",
        "THREE INDEPENDENT VOICES + HEADROOM-SAFE MIX: OSC A (MAIN) provides full panel control—PITCH A, FINE A, bipolar FM AMT, LEVEL A, ENV SPD, TONE / BOTH / NOISE and ENV ON / OFF toggles, plus the arcade SHAPE switch with S0–S2 LEDs cycling through 8 hardware envelope modes. OSC B and OSC C offer dedicated PITCH, LEVEL, 1V/OCT, LVL CV, GATE, and individual 8.5–12.5 Vpp outputs alongside a clipping-free MIX OUT.",
        "FULL MIDI CC & RAW REGISTER SYSEX: Opto-isolated TRS Type-A MIDI IN (6N137S) maps MIDI Channels 1–3 to OSC A, B, and C with Velocity and ±2-semitone Pitch Bend. Through MIDI CC (CC 7 Volume, CC 14 Fine Tune, CC 15 Tone/Noise/Mute, CC 16 Env Enable, CC 17–19 Noise & Env) and custom SysEx (F0 7D 50 <CMD> ... F7), OSC B and C gain identical control over Tone/Noise mixing, envelopes, and raw R0–R15 register writes.",
        "RETRO ARCADE PANEL: Built on an emerald-green + ENIG gold PCB front panel with retro_arcade copper relief (Outrun striped sun, Space Invaders, perspective laser grid), featuring an onboard AY-3-8910 envelope reference chart (000–111), 3× PSG mixer diagram, MIDI DIN icon, and ISA gold edge fingers.",
      ],
    },
    comparisonMeta: {
      num: { cs: "// MIDI CC & SYSEX MAPA (ETAPA 10)", en: "// MIDI CC & SYSEX SPEC (STAGE 10)" },
      heading: { cs: "HARDWAROVÁ ARCHITEKTURA & SYSEX PROTOKOL", en: "SILICON AUTODETECT & MIDI / SYSEX SPEC" },
      col0: { cs: "OBLAST / PŘÍKAZ", en: "FEATURE / COMMAND" },
      col1: { cs: "HARDWAROVÉ OVLÁDÁNÍ", en: "FRONT PANEL CONTROL" },
      col2: { cs: "MIDI CC (CH 1 / 2 / 3)", en: "MIDI CC (CH 1 / 2 / 3)" },
      col3: { cs: "SYSEX (F0 7D 50 ... F7)", en: "SYSEX (F0 7D 50 ... F7)" },
    },
    comparison: [
      {
        f: { cs: "Mix Tone / Both / Noise / Mute", en: "Tone / Both / Noise / Mute" },
        orig: { cs: "SW1 přepínač pro OSC A", en: "SW1 toggle for OSC A" },
        v04: { cs: "CC 15 (0..3) nezávisle pro OSC A/B/C", en: "CC 15 (0..3) independently on OSC A/B/C" },
        imp: { cs: "CMD 0x05 <voice 0..2> <mode 0..3>", en: "CMD 0x05 <voice 0..2> <mode 0..3>" },
      },
      {
        f: { cs: "Hardwarová obálka (R11–R13)", en: "Hardware envelope (R11–R13)" },
        orig: { cs: "SW2 (ENV) + RV5 (ENV SPD) + SW4 (SHAPE)", en: "SW2 (ENV) + RV5 (ENV SPD) + SW4 (SHAPE)" },
        v04: { cs: "CC 16 (On/Off), CC 18 (Period), CC 19 (Shape)", en: "CC 16 (On/Off), CC 18 (Period), CC 19 (Shape)" },
        imp: { cs: "CMD 0x03 (16b perioda) & CMD 0x04 (tvar + trig)", en: "CMD 0x03 (16b period) & CMD 0x04 (shape + trig)" },
      },
      {
        f: { cs: "LFSR šumový generátor (R6)", en: "LFSR noise generator (R6)" },
        orig: { cs: "Sdílený šumový generátor PSG", en: "Shared PSG noise generator" },
        v04: { cs: "CC 17 (5bit Noise Period 0..31)", en: "CC 17 (5-bit Noise Period 0..31)" },
        imp: { cs: "CMD 0x02 <period 0..31>", en: "CMD 0x02 <period 0..31>" },
      },
      {
        f: { cs: "Přímý přístup do registrů", en: "Raw PSG register access" },
        orig: { cs: "Autodetekce AY-3-8910 / YM2149F při startu", en: "Boot autodetect AY-3-8910 / YM2149F" },
        v04: { cs: "CC 7 (Vol), CC 14 (±100 ct), Pitch Bend (±2 st)", en: "CC 7 (Vol), CC 14 (±100 ct), Pitch Bend (±2 st)" },
        imp: { cs: "CMD 0x01 <reg 0..15> <lo4> <hi4> · CMD 0x07 Save", en: "CMD 0x01 <reg 0..15> <lo4> <hi4> · CMD 0x07 Save" },
      },
    ],
    useCases: [
      {
        t: { cs: "Tříhlasé chiptune akordy & arpeggia", en: "Three-voice chiptune chords & arps" },
        d: {
          cs: "Tři nezávislé 1V/Oct hlasy ze společného čipu nebo přes jediný MIDI TRS kabel na kanálech 1–3.",
          en: "Three independent 1V/Oct voices from real retro silicon—patched via CV/Gate or driven polyphonically over MIDI Ch 1–3.",
        },
      },
      {
        t: { cs: "Hardwarové obálky jako rychlá modulace", en: "Hardware envelopes & bass buzz" },
        d: {
          cs: "Klasické 16/32krokové trojúhelníkové a pilovité obálky PSG mohou běžet v audio pásmu pro typický Atari ST / ZX bass buzz.",
          en: "Run the iconic 16/32-step PSG hardware triangle and sawtooth envelopes into audio rates for classic Atari ST / ZX buzz tones.",
        },
      },
      {
        t: { cs: "LFSR chiptune bicí & retro šumy", en: "LFSR chiptune drums & noise" },
        d: {
          cs: "Kombinace obdélníku, sdíleného LFSR šumu a rychlých obálek dává autentické 8bitové hajtky, snary i laserové efekty.",
          en: "Blend square tones with the shared LFSR noise generator and snappy envelopes for authentic 8-bit snares, hats, and arcade SFX.",
        },
      },
    ],
    controls: {
      cs: [
        "OSC A (MAIN): PITCH A, FINE A, FM AMT, LEVEL A, ENV SPD, přepínače TONE/NOISE & ENV/OFF, tlačítko SHAPE + LED S0–S2",
        "OSC B & OSC C: PITCH B/C, LEVEL B/C, vstupy 1V/OCT, LVL CV, GATE a výstupy OSC A/B/C OUT + společný MIX OUT",
        "MIDI A IN (3,5 mm TRS Type A) + MIDI RX LED + zadní 40pin patice U6 (AY-3-8910 / YM2149F) a tlačítko CAL",
      ],
      en: [
        "OSC A (MAIN): PITCH A, FINE A, FM AMT, LEVEL A, ENV SPD, TONE/NOISE & ENV/OFF toggles, arcade SHAPE button + S0–S2 LEDs",
        "OSC B & OSC C: PITCH B/C, LEVEL B/C, 1V/OCT, LVL CV, GATE inputs, individual OSC A/B/C outputs & summed MIX OUT",
        "MIDI A IN (3.5 mm TRS Type A) + MIDI RX LED + rear 40-pin U6 socket (AY-3-8910 / YM2149F) and CAL button",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "20 HP (101,40 mm × 128,50 mm) / 3U", "doc", true),
      S("Zvukový čip (patice U6)", "Sound IC (U6 socket)", "AY-3-8910 / YM2149F (automatická detekce při startu)", "doc", true),
      S("Hodinový signál", "Clock frequency", "2,0000 MHz (±50 ppm, 50 % střída, 5 V CMOS)", "doc", true),
      S("Řídicí MCU", "Control MCU", "STM32C071 (snímání CV/potů, MIDI UART & SysEx)", "doc", true),
      S("Audio výstupy", "Audio outputs", { cs: "OSC A/B/C OUT (8,5–12,5 Vpp) + MIX OUT (bez ořezu při A+B+C)", en: "OSC A/B/C OUT (8.5–12.5 Vpp) + MIX OUT (clipping-free sum)" }, "doc", true),
      S("CV & Gate vstupy", "CV & Gate inputs", { cs: "3× 1V/OCT, 3× LVL CV (16 log kroků), FM IN, 3× Gate (práh ~1 V)", en: "3× 1V/OCT, 3× LVL CV (16 log steps), FM IN, 3× Gate (~1 V threshold)" }, "doc", true),
      S("MIDI rozhraní", "MIDI interface", "3,5 mm TRS Type A (optoizolace 6N137S), Ch 1–3, CC 7/14–19 + SysEx", "doc", true),
      S("Čelní panel", "Front panel", { cs: "RETRO smaragdově zelená PCB + ENIG zlato + reliéf retro_arcade", en: "RETRO emerald green PCB + ENIG gold + retro_arcade relief" }, "doc"),
    ],
    gallery: [
      { src: "assets/products/triple-psg/preview.png?v=20261130r21", cap: { cs: "Čelní panel 20 HP — RETRO smaragdová + ENIG zlato (retro_arcade)", en: "20 HP Front Panel — RETRO Emerald + ENIG Gold (retro_arcade)" } },
    ],
    related: ["opl3-fm", "cube-seq", "elements-v04", "the-out"],
  },

  "dmx-processor": {
    division: "LUX",
    name: "DMX_PROCESSOR",
    hp: "20 HP",
    serial: "DD-DP02 // LUX.PROC.02",
    status: { cs: "Architektura + 20 HP panel + README", en: "Architecture + 20 HP panel + README" },
    image: "assets/products/dmx-processor/preview.png?v=20261130r21",
    tagline: {
      cs: "Mikro-DMX pult, multiefekt, DMX looper, CV-to-n-DMX router a CDJ-style Ethernet LINK v 20 HP.",
      en: "Micro-DMX desk, multieffect, DMX looper, CV-to-n-DMX router & CDJ-style Ethernet LINK in 20 HP.",
    },
    short: {
      cs: "20 HP (STM32H743 @ 480 MHz + KSZ8863MLL 3port switch): funguje mezi DMX_out a světly (XLR→XLR), přímo za Patchbay (RJ45→XLR) i samostatně. DELAY, RATCHET, COLOR SHIFT (HSV), STROBE, BLACKOUT, looper, USB-C Host pro FVCK_BOY a duální RJ45 LINK.",
      en: "20 HP (STM32H743 @ 480 MHz + KSZ8863MLL 3-port switch): operates between DMX_out and fixtures (XLR→XLR), directly after Patchbay (RJ45→XLR), or standalone. Features DELAY, RATCHET, HSV COLOR SHIFT, STROBE, BLACKOUT, looper, FVCK_BOY USB Host, and dual RJ45 LINK.",
    },
    long: {
      cs: [
        "TŘI REŽIMY ZAPOJENÍ SVĚTELNÉHO ŘETĚZCE: DMX_PROCESSOR funguje jako univerzální procesor mezi Resolume Arena / DMX_out a světly (galvanicky izolovaný XLR IN → XLR OUT s prioritami HTP, LTP, Override/Mask a Additive), jako skupinový procesor přímo za moduly Patchbay 8ch–128ch (RJ45 PATCH IN s vlastním I²C/ADC čtením multiplexerů MAX14662 bez nutnosti DMX_out), nebo zcela samostatně jako 512kanálový mikro-DMX-pult napájený z interních presetů na SD kartě a CV vstupů.",
        "MULTIEFEKT & KVANTIZOVANÝ DMX LOOPER: Tlačítka REC/STOP a PLAY/PAUSE nahrávají a smyčkují celý 512kanálový DMX proud do paměti (s kvantizací na CLK IN nebo LINK BPM). Živé efekty DELAY (fázový chase/wave fan-out napříč kanály), RATCHET (rytmický stutter ×1..×16), COLOR SHIFT (globální rotace odstínu 0–360° v HSV pro RGB/RGBW/CMY svítidla s respektem k diskrétním Gobo kanálům), STROBE a BLACKOUT pracují okamžitě bez zpoždění.",
        "MATICE CV IN → N DMX KANÁLŮ: Osm bipolárních CV/Clock jacků (−10 V .. +10 V: CLK IN, DELAY CV, RATCH CV, COLOR CV a CV 1..4) lze v matici [PATCH] na OLED displeji zapsat na libovolných n DMX kanálů současně s individuálním rozsahem Min/Max, inverzí a křivkou — jediné LFO tak může plynule měnit například dimmer na adrese 002 i pan na adrese 014.",
        "USB-C HOST PRO FVCK_BOY & CDJ-STYLE ETHERNET LINK: Přední port USB HOST (5 V / 1 A) přímo napájí a obsluhuje konzoli FVCK_BOY po jediném kabelu. Dvojice MagJack portů LINK A / LINK B s integrovaným 3portovým Ethernet switchem KSZ8863MLL umožňuje řetězení více procesorů za sebou (daisy-chain) pro distribuci MIDI příkazů včetně zpětné RGB LED odezvy do FVCK_BOY, sdílený BPM beatgrid, globální Blackout/Strobe i budoucí Art-Net / sACN.",
      ],
      en: [
        "THREE SIGNAL-CHAIN TOPOLOGIES: DMX_PROCESSOR inserts between Resolume Arena / DMX_out and stage fixtures (galvanically isolated XLR IN → XLR OUT with HTP, LTP, Override/Mask, and Additive merge), connects directly after Patchbay 8ch–128ch modules via RJ45 PATCH IN (reading MAX14662 multiplexers natively without needing DMX_out), or runs standalone as a 512-channel micro-DMX desk driven by microSD presets and CV.",
        "MULTIEFFECT & BEAT-QUANTIZED DMX LOOPER: REC/STOP and PLAY/PAUSE capture and loop live 512-channel DMX streams (quantized to CLK IN or LINK BPM). Dedicated controls for DELAY (multi-fixture chase/wave phase offset), RATCHET (×1..×16 rhythmic stutter), COLOR SHIFT (0–360° HSV Hue Rotate across RGB/RGBW/CMY fixtures while preserving stepped Gobo channels), STROBE, and BLACKOUT react immediately.",
        "ARBITRARY CV IN → N DMX MATRIX: Eight bipolar ±10 V CV/Clock jacks (CLK IN, DELAY CV, RATCH CV, COLOR CV, CV 1..4) can be routed in the OLED [PATCH] matrix to any n DMX channels simultaneously with independent Min/Max scaling, polarity inversion, and response curves.",
        "FVCK_BOY USB HOST & CDJ-STYLE ETHERNET LINK: A front-panel 5 V / 1 A USB-C Host port powers and communicates directly with the FVCK_BOY console over one cable. Dual RJ45 MagJacks (LINK A / LINK B) backed by a KSZ8863MLL 3-port Ethernet switch support daisy-chained multi-unit MIDI routing (with bidirectional LED feedback to FVCK_BOY), shared BPM sync, global Blackout/Strobe, and future Art-Net / sACN.",
      ],
    },
    useCases: [
      {
        t: { cs: "Smyčkování & efektování show z Resolume Arena", en: "Looping & FX on live Resolume Arena streams" },
        d: {
          cs: "Nahraj vizuální DMX smyčku (např. Metaballs), rozfázuj ji přes DELAY nebo do ní zasahuj živě přes Additive CV vstupy.",
          en: "Capture live DMX visuals from Arena, fan phases across fixtures with DELAY, and superimpose live Eurorack CV modulation.",
        },
      },
      {
        t: { cs: "Kompaktní skupinový DMX procesor za Patchbay", en: "Standalone group DMX engine with Patchbay" },
        d: {
          cs: "Připoj Patchbay jedním RJ45 kabelem přímo do DMX_PROCESSOR a nastav adresu skupiny na OLED displeji bez hlavního DMX_out.",
          en: "Plug any Patchbay directly into PATCH RJ45 IN, set its starting DMX address on the OLED, and drive fixtures straight from XLR OUT.",
        },
      },
      {
        t: { cs: "Propojení více modulů s konzolí FVCK_BOY", en: "Multi-unit LINK rig controlled by FVCK_BOY" },
        d: {
          cs: "Připoj FVCK_BOY jediným USB-C kabelem a řetěz další procesory po RJ45 Ethernet lince bez externího síťového switche.",
          en: "Connect FVCK_BOY over one USB-C cable and daisy-chain multiple DMX_PROCESSOR units via RJ45 LINK with no external switch.",
        },
      },
    ],
    controls: {
      cs: [
        "OLED displej + enkodér SELECT + tlačítka PATCH / MODE + microSD slot (SD // SHOWS)",
        "Efekty: DELAY, RATCHET, COLOR SHIFT, tlačítka REC/STOP, PLAY/PAUSE, STROBE, BLACKOUT + stavové LED",
        "CV & MIDI: CLK IN, DELAY CV, RATCH CV, COLOR CV, CV 1–4 (±10 V), MIDI IN / MIDI OUT (3,5 mm TRS Type A)",
        "Síť & DMX: LINK A / LINK B (2× RJ45 Ethernet), USB HOST (FVCK_BOY), PATCH RJ45 IN, DMX IN (XLR-3), DMX OUT (XLR-3)",
      ],
      en: [
        "OLED display + SELECT encoder + PATCH / MODE buttons + microSD slot (SD // SHOWS)",
        "FX section: DELAY, RATCHET, COLOR SHIFT pots; REC/STOP, PLAY/PAUSE, STROBE, BLACKOUT buttons + status LEDs",
        "CV & MIDI: CLK IN, DELAY CV, RATCH CV, COLOR CV, CV 1–4 (±10 V), MIDI IN / MIDI OUT (3.5 mm TRS Type A)",
        "Network & DMX: LINK A / LINK B (2× RJ45 Ethernet), USB HOST (FVCK_BOY), PATCH RJ45 IN, DMX IN (XLR-3), DMX OUT (XLR-3)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "20 HP (101,40 mm × 128,50 mm) / 3U", "doc", true),
      S("Hlavní MCU", "Main MCU", "STM32H743VIT6 (Cortex-M7 @ 480 MHz, 1 MB RAM)", "doc", true),
      S("Ethernet LINK switch", "Ethernet LINK switch", "Microchip KSZ8863MLL (3portový 10/100 switch, 2× RJ45 MagJack)", "doc", true),
      S("DMX512 porty", "DMX512 ports", { cs: "XLR-3 DMX IN + DMX OUT (galvanicky izolované, 512 ch)", en: "XLR-3 DMX IN + DMX OUT (galvanically isolated, 512 ch)" }, "doc", true),
      S("USB Host", "USB Host", "USB-C Host (5 V / 1 A limit, přímá podpora FVCK_BOY)", "doc", true),
      S("Patchbay & CV vstupy", "Patchbay & CV inputs", { cs: "1× RJ45 PATCH IN (I²C + ADC) + 8× CV/Clock (−10 V .. +10 V)", en: "1× RJ45 PATCH IN (I²C + ADC) + 8× CV/Clock (−10 V .. +10 V)" }, "doc", true),
      S("MIDI I/O", "MIDI I/O", "3,5 mm TRS Type-A MIDI IN (6N137) & MIDI OUT", "doc"),
      S("Stav návrhu", "Design status", { cs: "Architektura + 20 HP panel (sendvičová PCB v přípravě)", en: "Architecture + 20 HP panel (sandwich PCB in development)" }, "tbd", true),
    ],
    gallery: [
      { src: "assets/products/dmx-processor/preview.png?v=20261130r21", cap: { cs: "Čelní panel 20 HP — DECØY DEVICES LIGHT (Matte White PCB)", en: "20 HP Front Panel — DECØY DEVICES LIGHT (Matte White PCB)" } },
    ],
    related: ["dmx-out", "patchbay-8ch", "patchbay-16ch", "fvck-boy", "cue-frames"],
  },

  /* ------------------------------------------------------- AUDIO_EURORACK NOVÉ MODULY */
  "twin-peaks": {
    division: "AUD",
    name: "TWIN PEAKS",
    hp: "8 + 8 HP",
    serial: "DD-AU16A/B // TWIN-F303",
    status: { cs: "Schéma + PCB + panely + FPU firmware", en: "Schematic + PCB + panels + FPU firmware" },
    image: "assets/products/twin-peaks/preview.png?v=20261130r21",
    tagline: {
      cs: "Duální ADSR/LFO/Drum procesor na STM32F303CC s diptychovým panelem Laura Palmer a 808/909 FPU bicími.",
      en: "Dual ADSR/LFO/Drum processor on STM32F303CC with Laura Palmer diptych panels & FPU 808/909 drums.",
    },
    short: {
      cs: "Dvojice 8 HP modulů (celkem 16 HP diptych TWIN + PEAKS): Cortex-M4F s FPU @ 72 MHz, 16bit DAC8552 @ 48 kHz/ch, ADSR obálky, LFO, Tap LFO a čtveřice FPU bicích enginů pro hutný 808/909 punch a industrial drive.",
      en: "Pair of 8 HP modules (16 HP diptych TWIN + PEAKS): Cortex-M4F w/ FPU @ 72 MHz, dual 16-bit DAC8552 @ 48 kHz/ch, ADSR, LFO, Tap LFO & 4 FPU drum engines tuned for fat 808/909 punch and techno/industrial drive.",
    },
    long: {
      cs: [
        "DIPTYCH TWIN + PEAKS (2× 8 HP SAMOSTATNÉ MODULY): Každý modul má plnohodnotný 8 HP černý PCB frontpanel se 4 montážními otvory a logem DECØY DEVICES uprostřed. Po osazení vedle sebe vytvoří levý TWIN a pravý PEAKS souvislý nápis TWIN PEAKS a 35µm stříbřený měděný reliéf portrétu Laury Palmer.",
        "HARDWARE UPGRADE NA STM32F303CCT6: Původní Cortex-M3 bez FPU byl v KiCadu nahrazen pin-kompatibilním čipem STM32F303CCT6 (72 MHz Cortex-M4F, 256 KB Flash, 40 KB SRAM + 8 KB CCMRAM) při zachování původní 2vrstvé desky i čistého 16bitového výstupu DAC8552 + OPA2171.",
        "FPU BICÍ ENGINY (808/909 + INDUSTRIAL DRIVE): Všechny čtyři bicí generátory (BassDrum, SnareDrum, HighHat, FmDrum) byly od základu přepsány do jedno-přesné FPU aritmetiky s Cytomic/ZDF filtry, asymetrickou saturací AsymDrive a 2× oversamplingem (96 kHz) na hi-hatech a FM bubnech — od hlubokého 808 subu přes 909 klubový knock až po agresivní techno drive.",
        "KLASICKÉ & SKRYTÉ REŽIMY: Kromě bicích nabízí duální ADSR/AR obálky, komplexní LFO, Tap-Tempo LFO, Mini Sequencer, Pulse Shaper, Pulse Randomizer a 2-operátorový FM Drum + Number Station v režimu Split i Twin.",
      ],
      en: [
        "TWIN + PEAKS DIPTYCH (2× 8 HP STANDALONE MODULES): Each 8 HP Matte Black FR4 panel has 4 mounting holes and centered DECØY DEVICES branding. Placed side by side, TWIN and PEAKS form the complete TWIN PEAKS header and a continuous 35 µm silver-plated copper relief of Laura Palmer.",
        "STM32F303CCT6 FPU HARDWARE UPGRADE: Replaced the original STM32F103C8/CB MCU with a pin-compatible STM32F303CCT6 (72 MHz Cortex-M4F, 256 KB Flash, 40 KB SRAM + 8 KB CCMRAM) while keeping the proven dual 16-bit DAC8552 and OPA2171 bipolar analog output stage.",
        "FPU 808/909 + INDUSTRIAL DRUM ENGINES: All four drum models (BassDrum, SnareDrum, HighHat, FmDrum) are rewritten in single-precision FPU DSP using ZDF filters, asymmetric AsymDrive soft-clip/wavefold saturation, and 2× oversampling (96 kHz) for metal/FM drums.",
        "FULL CLASSIC & EXPERT MODES: Dual independent or linked channels covering ADSR/AR envelopes, Multi-wave LFO, Tap LFO, 808/909 Drum, plus hidden Mini Sequencer, Pulse Shaper, Pulse Randomizer, 2-op FM Drum, and Number Station.",
      ],
    },
    comparisonMeta: {
      num: { cs: "// HARDWARE & DSP UPGRADE", en: "// HARDWARE & DSP UPGRADE" },
      heading: { cs: "PEAKS v3.0 (F103) vs. TWIN PEAKS (STM32F303CC FPU)", en: "PEAKS v3.0 (F103) vs. TWIN PEAKS (STM32F303CC FPU)" },
      col0: { cs: "OBLAST", en: "AREA" },
      col1: { cs: "PŮVODNÍ PEAKS (F103)", en: "ORIGINAL PEAKS (F103)" },
      col2: { cs: "TWIN PEAKS (F303CC FPU)", en: "TWIN PEAKS (F303CC FPU)" },
      col3: { cs: "PŘÍNOS", en: "IMPACT" },
    },
    comparison: [
      {
        f: { cs: "Mikrokontrolér & FPU", en: "MCU & FPU" },
        orig: { cs: "STM32F103CB (Cortex-M3, bez FPU, 128 KB)", en: "STM32F103CB (Cortex-M3, no FPU, 128 KB)" },
        v04: { cs: "STM32F303CCT6 (Cortex-M4F FPU, 256 KB + 48 KB RAM)", en: "STM32F303CCT6 (Cortex-M4F FPU, 256 KB + 48 KB RAM)" },
        imp: { cs: "ZDF filtry a nelineární saturace ve float bez kvantizace basů", en: "Float ZDF filters & nonlinear drive with zero low-end quantization" },
      },
      {
        f: { cs: "Bicí DSP & Saturace", en: "Drum DSP & Drive" },
        orig: { cs: "16bit fixed-point + tvrdé CLIP()", en: "16-bit fixed-point + hard CLIP()" },
        v04: { cs: "ZdfSvf + AsymDrive + 96 kHz 2× OS na HH/FM", en: "ZdfSvf + AsymDrive + 96 kHz 2× OS on HH/FM" },
        imp: { cs: "Hutný 808/909 punch, plynulý snare decay a průrazný industrial drive", en: "Fat 808/909 punch, smooth snare decay, aggressive industrial grit" },
      },
      {
        f: { cs: "Čelní panely", en: "Front panels" },
        orig: { cs: "Jednotný 8 HP hliníkový panel", en: "Single 8 HP aluminum panel" },
        v04: { cs: "Diptych TWIN (8 HP) + PEAKS (8 HP) s reliéfem Laury Palmer", en: "TWIN (8 HP) + PEAKS (8 HP) diptych with Laura Palmer relief" },
        imp: { cs: "Dva samostatné moduly tvořící jeden sjednocený 16 HP obrazec", en: "Two standalone 8 HP modules forming one unified 16 HP diptych" },
      },
    ],
    useCases: [
      {
        t: { cs: "Techno & industrial bicí dvojice", en: "Techno & industrial drum pair" },
        d: {
          cs: "TWIN na kopák + basovou obálku nebo snare, PEAKS na 909 hi-haty a FM kovové údery — vše s analogově hřejivým drivem.",
          en: "Run TWIN for 808/909 kick + snare and PEAKS for crisp 96 kHz hi-hats or metallic FM hits.",
        },
      },
      {
        t: { cs: "Duální ADSR & Tap-Sync modulace", en: "Dual ADSR & Tap-Sync modulation" },
        d: {
          cs: "Přesné 16bitové obálky a LFO synchronizovatelné externím clockem pro VCA-1, Warps i Elements.",
          en: "Precise 16-bit envelopes and clock-synced LFOs to drive VCA-1, Warps, or Elements.",
        },
      },
    ],
    controls: {
      cs: [
        "4× tahový/otočný parametr P1–P4 (Twin / Split mapování podle aktivního režimu)",
        "2× tlačítko režimu (Ch 1/2 Split & Expert Mode) + 4× LED indikace funkce a stavu",
        "Vstupy: TRIG 1, TRIG 2 (s normalizací Trig 1 → 2)",
        "Výstupy: OUT 1, OUT 2 (bipolární ±8 V / audio přes DAC8552 + OPA2171)",
      ],
      en: [
        "4× parameter knobs P1–P4 (Twin / Split mode mapping)",
        "Mode & Channel Split buttons with 4× function/trigger LEDs",
        "Inputs: TRIG 1, TRIG 2 (Trig 1 normalized to Ch 2)",
        "Outputs: OUT 1, OUT 2 (±8 V bipolar CV / audio via DAC8552 + OPA2171)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "8 HP (40,30 × 128,50 mm) / 16 HP pár", "doc", true),
      S("Mikrokontrolér", "MCU", "STM32F303CCT6 (Cortex-M4F FPU @ 72 MHz, 256 KB Flash)", "doc", true),
      S("DAC & výstup", "DAC & output", "Dual 16-bit TI DAC8552 @ 48 kHz/ch + OPA2171", "doc", true),
      S("Bicí DSP enginy", "Drum DSP engines", "BassDrum, SnareDrum, HighHat (96k OS), FmDrum (96k OS)", "doc", true),
      S("Čelní panely", "Front panels", { cs: "Diptych TWIN + PEAKS (Matte Black FR4 + HASL reliéf Laury Palmer)", en: "TWIN + PEAKS Diptych (Matte Black FR4 + HASL Laura Palmer relief)" }, "doc"),
      S("Odběr & cena stavby", "Draw & est. BOM", { cs: "±12 V · odhad ~$49.01 USD (1 127 Kč) / modul @ 5 ks", en: "±12 V · est. ~$49.01 USD (1,127 CZK) / unit @ 5 pcs" }, "doc"),
    ],
    gallery: [
      { src: "assets/products/twin-peaks/preview.png?v=20261130r21", cap: { cs: "Diptych TWIN + PEAKS (16 HP celek — Laura Palmer HASL reliéf)", en: "TWIN + PEAKS Diptych (16 HP pair — Laura Palmer HASL relief)" } },
      { src: "assets/products/twin-peaks/twin_preview.png?v=20261130r21", cap: { cs: "Levý modul TWIN (8 HP)" , en: "Left Module TWIN (8 HP)" } },
      { src: "assets/products/twin-peaks/peaks_preview.png?v=20261130r21", cap: { cs: "Pravý modul PEAKS (8 HP)", en: "Right Module PEAKS (8 HP)" } },
      { src: "assets/products/twin-peaks/twin_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu TWIN", en: "TWIN 3D Panel Render" } },
      { src: "assets/products/twin-peaks/peaks_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu PEAKS", en: "PEAKS 3D Panel Render" } },
    ],
    related: ["braids-v50", "bass-drum", "trigger-sequencer", "vca-1"],
  },

  "braids-v50": {
    division: "AUD",
    name: "BRAIDS (STM32F303)",
    hp: "12 HP",
    serial: "DD-AU50 // BRAIDS",
    status: { cs: "Schéma + PCB + panel + F3.0 FPU firmware", en: "Schematic + PCB + panel + F3.0 FPU firmware" },
    image: "assets/products/braids-v50/preview.png?v=20261130r21",
    tagline: {
      cs: "12 HP makro-oscilátor upgradovaný na STM32F303CCT6 s 8 FPU bicími enginy a menu efekty DRIV / PNCH.",
      en: "12 HP macro oscillator upgraded to STM32F303CCT6 with 8 FPU drum engines & DRIV / PNCH display menu.",
    },
    short: {
      cs: "STM32F303CC FPU port klasického makro-oscilátoru (96 kHz, 16bit DAC855X): všechny originální syntézy plus přepracované KICK/SNAR/CYMB, 5 nových bicích modelů (909K, CLAP, HHAT, FMDR, TOMS) a globální menu overdrive DRIV.",
      en: "STM32F303CC FPU edition (96 kHz, 16-bit DAC855X): all classic macro oscillator algorithms plus upgraded KICK/SNAR/CYMB, 5 brand-new FPU drum models (909K, CLAP, HHAT, FMDR, TOMS), and global menu DRIV / PNCH / DRDC.",
    },
    long: {
      cs: [
        "HARDWAROVÝ PORT NA STM32F303CCT6: Srdcem přepracované 12 HP desky je Cortex-M4F mikrořadič STM32F303CCT6 (72 MHz, FPU, 256 KB Flash, 40 KB SRAM + 8 KB CCMRAM) se sjednocenými 0603 SMD pouzdry optimalizovanými pro levnou jednostrannou JLCPCB Economic PCBA výrobu.",
        "5 NOVÝCH & 3 PŘEPRACOVANÉ FPU BICÍ MODELY: Kromě 45+ syntéz makro-oscilátoru obsahuje firmware vF3.0 vylepšené KICK, SNAR a CYMB a 5 nových bicích modelů běžících v single-precision FPU se ZDF filtry a saturací AsymDrive: 909K (909 kick + techno warehouse sub-rumble), CLAP (4-burst handclap), HHAT (closed/open hat s 96 kHz kovovým bankem), FMDR (2-op FM techno drum) a TOMS (1V/Oct tom přecházející do 808/909 rimshotu).",
        "DISPLEJOVÉ MENU F3.0 (DRIV · PNCH · DRDC): V menu na 4znakovém LED displeji přibyly tři nové položky: DRIV (globální analogový AsymDrive overdrive přes všechny synth i bicí modely), PNCH (hloubka pitch-sweep obálky a beater clicku 0–15) a DRDC (globální škálování dozvuku bicích 0,35×–2,2×).",
        "96 kHz AUDIO & 16BIT DAC + QPSK BOOTLOADER: Externí 12bit SPI ADC (MCP3204) čte 1V/Oct, Timbre, Color a FM bez kvantizačních schodů, zatímco 16bit DAC posílá čisté 96 kHz audio na výstup.",
      ],
      en: [
        "STM32F303CCT6 HARDWARE UPGRADE: Replaced the F103 MCU with STM32F303CCT6 (72 MHz Cortex-M4F w/ FPU, 256 KB Flash, 40 KB SRAM + 8 KB CCMRAM) and unified 0603 passives for single-sided JLCPCB Economic PCBA assembly.",
        "8 FPU DRUM MODELS (3 UPGRADED + 5 NEW): Retains the complete classic macro-oscillator bank while upgrading KICK, SNAR, and CYMB and adding 5 new FPU drum models with ZDF filters and AsymDrive: 909K (909 + warehouse sub-rumble), CLAP (4-burst handclap), HHAT (96 kHz 6-osc metallic hat), FMDR (2-op industrial FM drum), and TOMS (1V/Oct tom morphing into 808/909 rimshot).",
        "DISPLAY MENU ADDITIONS (vF3.0): Three new user-configurable settings on the 4-character alphanumeric LED display—DRIV (global analog overdrive across every synth & drum engine), PNCH (0–15 attack transient punch), and DRDC (0–15 drum decay multiplier).",
        "96 kHz AUDIO & 16-BIT DAC: Native F3 register drivers for 8-bit FRXTH SPI1 (MCP3204 CV ADC), 16-bit SPI2 (DAC855X @ 96 kHz), 2 KB Flash storage, and matching QPSK audio firmware bootloader.",
      ],
    },
    comparisonMeta: {
      num: { cs: "// STM32F303CC + DRUM EDITION", en: "// STM32F303CC + DRUM EDITION" },
      heading: { cs: "BRAIDS F103 vs. DECØY BRAIDS F3.0 (FPU)", en: "ORIGINAL BRAIDS (F103) vs. DECØY BRAIDS F3.0 (FPU)" },
      col0: { cs: "OBLAST", en: "AREA" },
      col1: { cs: "PŮVODNÍ BRAIDS", en: "ORIGINAL BRAIDS" },
      col2: { cs: "DECØY F3.0 (STM32F303CC)", en: "DECØY F3.0 (STM32F303CC)" },
      col3: { cs: "PŘÍNOS", en: "IMPACT" },
    },
    comparison: [
      {
        f: { cs: "MCU & paměť", en: "MCU & Memory" },
        orig: { cs: "STM32F103CB (128 KB / 20 KB, bez FPU)", en: "STM32F103CB (128 KB / 20 KB, no FPU)" },
        v04: { cs: "STM32F303CCT6 (256 KB / 40+8 KB, FPU)", en: "STM32F303CCT6 (256 KB / 40+8 KB, FPU)" },
        imp: { cs: "~120 KB volné Flash pro další enginy, plný FPU DSP výkon", en: "~120 KB free Flash headroom and hardware single-precision FPU" },
      },
      {
        f: { cs: "Bicí modely", en: "Drum models" },
        orig: { cs: "Základní KICK / SNAR / CYMB", en: "Basic KICK / SNAR / CYMB" },
        v04: { cs: "Vylepšené KICK/SNAR/CYMB + 909K, CLAP, HHAT, FMDR, TOMS", en: "Upgraded KICK/SNAR/CYMB + 909K, CLAP, HHAT, FMDR, TOMS" },
        imp: { cs: "Kompletní techno/industrial bicí sada včetně 909 rumblu", en: "Full 8-model techno/industrial drum kit including 909 rumble" },
      },
      {
        f: { cs: "Displej menu", en: "Display menu" },
        orig: { cs: "Klasické meta/VCA/quantizer menu", en: "Classic meta/VCA/quantizer menu" },
        v04: { cs: "Přidány DRIV (OFF/1..3/FULL), PNCH (0..15), DRDC (0..15)", en: "Added DRIV (OFF/1..3/FULL), PNCH (0..15), DRDC (0..15)" },
        imp: { cs: "Okamžitý analogový overdrive a globální punch přes všechny zvuky", en: "Instant global overdrive and transient punch across every timbre" },
      },
    ],
    useCases: [
      {
        t: { cs: "Hlavní digitální hlas i bicí automat", en: "All-in-one macro voice & drum synth" },
        d: {
          cs: "Přepínej mezi wavetably, FM, chordy a osmici FPU bicích s interní obálkou na každý trigger.",
          en: "Switch seamlessly between wavetables, FM, chords, and 8 self-enveloped FPU drum engines per trigger.",
        },
      },
      {
        t: { cs: "Modulace přes displejový overdrive DRIV", en: "Global DRIV saturation over harmonic algorithms" },
        d: {
          cs: "Globální AsymDrive dává i klasickým Braids modelům sytost analogového mixu bez nutnosti externího distortionu.",
          en: "Engage global AsymDrive in the menu to add analog console warmth or industrial crunch to any model.",
        },
      },
    ],
    controls: {
      cs: [
        "Enkodér + 4× 14segmentový alfanumerický LED displej (výběr modelů & menu DRIV / PNCH / DRDC)",
        "FINE, COARSE, FM ATTENUVERTER, TIMBRE, TIMBRE MOD, COLOR",
        "Vstupy: TRIG, 1V/OCT, FM, TIMBRE CV, COLOR CV",
        "Výstup: OUT (96 kHz / 16bit audio)",
      ],
      en: [
        "Encoder + 4-character alphanumeric LED display (model select & DRIV / PNCH / DRDC menu)",
        "FINE, COARSE, FM ATTENUVERTER, TIMBRE, TIMBRE MOD, COLOR",
        "Inputs: TRIG, 1V/OCT, FM, TIMBRE CV, COLOR CV",
        "Output: OUT (96 kHz / 16-bit audio)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "12 HP (60,70 × 128,60 mm) / 3U", "doc", true),
      S("Mikrokontrolér", "MCU", "STM32F303CCT6 (Cortex-M4F FPU @ 72 MHz, 256 KB Flash)", "doc", true),
      S("Audio výstup", "Audio output", "16-bit DAC855X @ 96 kHz + TL072/TL074", "doc", true),
      S("CV převodník", "CV ADC", "12-bit MCP3204 SPI1 (8-bit FRXTH) + interní ADC1_IN4", "doc", true),
      S("Firmware verze", "Firmware release", "vF3.0 (8 FPU bicích + DRIV / PNCH / DRDC + QPSK bootloader)", "doc"),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$58.89 USD (1 354 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/braids-v50/preview.png?v=20261130r21", cap: { cs: "Čelní panel 12 HP — DECØY DEVICES AUDIO", en: "12 HP Front Panel — DECØY DEVICES AUDIO" } },
      { src: "assets/products/braids-v50/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu BRAIDS", en: "BRAIDS 3D Panel Render" } },
    ],
    related: ["twin-peaks", "elements-v04", "rings", "vca-1"],
  },

  "bass-drum": {
    division: "AUD",
    name: "SMAŽÁK (BASS DRUM)",
    hp: "18 HP",
    serial: "DD-AU14 // BD.01",
    status: { cs: "Schéma + PCB + panel + 3D render", en: "Schematic + PCB + panel + 3D render" },
    image: "assets/products/bass-drum/preview.png?v=20261130r21",
    tagline: {
      cs: "100% analogový 18 HP kick & woodblock syntezátor postavený na duálních OTA LM13700.",
      en: "All-analog 18 HP bass drum & woodblock percussion synthesizer driven by dual LM13700 OTAs.",
    },
    short: {
      cs: "Masivní čistě analogový kopák bez digitálních kompromisů: 2× LM13700, 3× TL074, přesné reference 2× LM4040-10, ovladače IMPACT, SWEEP, WOOD/SHELL, DISTORTION, NOISE, DUCK a externí vstup EXT IN.",
      en: "Pure analog kick & woodblock voice built around 2× LM13700 OTAs, 3× TL074, and dual LM4040-10 references with IMPACT, SWEEP, WOOD/SHELL tuning, distortion, noise transient, ducking control & EXT IN.",
    },
    long: {
      cs: [
        "100% ANALOGOVÁ ARCHITEKTURA BEZ MCU: SMAŽÁK (DD-AU14 // BD.01) spojuje klasický analogový kick oscilátor a dřevitou rezonanční složku Woodblock / Shell na dvou integrovaných obvodech LM13700 a trojici TL074 se dvěma precizními 10V referencemi LM4040.",
        "TVAROVÁNÍ TĚLA, ÚDERU A SUB-SWEEPU: Potenciometry KICK PITCH, IMPACT, SWEEP a RANGE dovolují nastavit vše od kulatého sub-basového kopáku až po ostrý průrazný analogový punch s hlubokým přeladěním ataku.",
        "WOOD / SHELL, NOISE & OVERDRIVE: Sekce WOOD a SHELL přimíchává dřevitý / plechový perkusivní transient, zatímco NOISE přidává vzdušný šumový náběh a DIST klampuje signál skrz křemíkové diody (1N4148) až do sytého analogového zkreslení.",
        "EXT IN & DUCK AMT: Dedikovaný externí vstup EXT IN a atenuátor DUCK AMT rozšiřují využití modulu v patchi pro rytmické pumpování nebo zpracování cizího signálu přímo uvnitř perkusního jádra.",
      ],
      en: [
        "100% ALL-ANALOG TOPOLOGY: SMAŽÁK (DD-AU14 // BD.01) uses pure discrete/OTA analog circuitry built around 2× LM13700 dual OTAs, 3× TL074 quad op-amps, 8× MMBT3904/3906 transistors, and 2× LM4040-10 voltage references with zero firmware or latency.",
        "DEEP PITCH SWEEP & IMPACT CONTROL: Tune everything from sub-heavy rounded 808 thumps to hard-hitting analog kicks via PITCH, IMPACT, SWEEP, and RANGE controls plus dedicated PITCH CV input.",
        "WOODBLOCK / SHELL, NOISE & DIODE DISTORTION: Sculpt wooden/metallic body resonance with WOOD and SHELL pots, inject a crisp transient burst via NOISE, and saturate into heavy harmonic grit with diode-clipped DIST.",
        "EXT IN, DUCKING & MATTE BLACK PANEL: Includes external input, TRIG SENS adjustment, and DUCK AMT on a 18 HP Matte Black DECØY panel with twin_peaks silver HASL copper relief.",
      ],
    },
    useCases: [
      {
        t: { cs: "Analogový základ pro live techno set", en: "Zero-latency analog kick for live techno" },
        d: {
          cs: "Okamžitá fyzická odezva bez jakýchkoliv stránek v menu — každý parametr má svůj velký knob a CV jack.",
          en: "Immediate hands-on sculpting with dedicated knobs and CV for pitch, sweep, impact, distortion, and ducking.",
        },
      },
      {
        t: { cs: "Woodblock & rezonanční analogové perkuse", en: "Woodblock & resonant analog toms" },
        d: {
          cs: "Vytočením WOOD / SHELL a stažením SWEEP získáš úderné perkusivní dřevěné a rezonanční zvuky pro sekvencer.",
          en: "Dial up WOOD / SHELL with short decay for woody chimes, rim hits, and resonant analog toms.",
        },
      },
    ],
    controls: {
      cs: [
        "PITCH, IMPACT, SWEEP, RANGE, WOOD, SHELL, NOISE, DIST, TRIG SENS, DUCK AMT, VOL",
        "Patch bay (všechny klíčové vstupy a CV): TRIG IN, PITCH CV, EXT IN a CV vstupy modulace",
        "Výstup: Audio OUT (vysokoúrovňový analogový výstup)",
      ],
      en: [
        "PITCH, IMPACT, SWEEP, RANGE, WOOD, SHELL, NOISE, DIST, TRIG SENS, DUCK AMT, VOL",
        "Patch bay with TRIG IN, PITCH CV, EXT IN, and dedicated parameter CV jacks",
        "Output: Hot Eurorack analog audio OUT",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "18 HP (91,10 × 128,50 mm) / 3U", "doc", true),
      S("Topologie", "Circuit topology", "100% analog — 2× LM13700 OTA + 3× TL074 + 2× LM4040-10", "doc", true),
      S("Rozměr PCB / osazení", "PCB & assembly", "90,5 × 111,1 mm (2 vrstvy) · 136 SMT + 42 THT", "doc", true),
      S("Čelní panel", "Front panel", { cs: "Matte Black FR4 + HASL stříbrný reliéf twin_peaks", en: "Matte Black FR4 + silver HASL twin_peaks relief" }, "doc"),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$68.18 USD (1 568 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/bass-drum/preview.png?v=20261130r21", cap: { cs: "Čelní panel 18 HP — SMAŽÁK (DECØY DEVICES AUDIO)", en: "18 HP Front Panel — SMAŽÁK (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/bass-drum/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu SMAŽÁK", en: "SMAŽÁK 3D Panel Render" } },
      { src: "assets/products/bass-drum/render.png?v=20261130r21", cap: { cs: "Kompletní 3D vizualizace osazeného modulu", en: "Full 3D Hardware Assembly Render" } },
    ],
    related: ["trigger-sequencer", "twin-peaks", "vca-1", "the-out"],
  },

  "clouds": {
    division: "AUD",
    name: "CLOUDS (STM32H7)",
    hp: "18 HP",
    serial: "DD-AU15 // CLOUDS-H7",
    status: { cs: "Schéma + PCB + H7 firmware + panel", en: "Schematic + PCB + H7 firmware + panel" },
    image: "assets/products/clouds/preview.png?v=20261130r21",
    tagline: {
      cs: "18 HP granulární texturovací procesor přepracovaný na STM32H743 + 24bit kodek TI PCM3060.",
      en: "18 HP granular texture synthesizer upgraded to STM32H743 + 24-bit TI PCM3060 codec.",
    },
    short: {
      cs: "Klasický stereo granulární procesor, pitch-shifter, loop delay a spektrální procesor s novým jádrem STM32H743VIT6 (480 MHz, 1 MB RAM), zvukovým kodekem TI PCM3060 a op-ampy OPA1678 na 18 HP DECØY panelu.",
      en: "Stereo granular synthesizer, delay looper, and spectral processor upgraded to STM32H743VIT6 (480 MHz, 1 MB SRAM), TI PCM3060 24-bit codec & OPA1678 analog stage behind an 18 HP DECØY panel.",
    },
    long: {
      cs: [
        "NOVÁ GENERACE HARDWARE (STM32H7 + PCM3060): Oproti původnímu STM32F4 / WM8731 používá DECØY CLOUDS-H7 procesor STM32H743VIT6 s 1 MB interní RAM pro delší delay/reverb buffery a moderní 24bitový kodek Texas Instruments PCM3060 s nízkošumovým analogovým stupněm OPA1678IDR.",
        "GRANULÁRNÍ SYNTEZÁTOR & ZMRAZENÍ ČASU: Plynule vzorkuje stereo vstupní signál do kruhového bufferu a přehrává až desítky překrývajících se stereo zrn s řízením polohy (POSITION), délky (SIZE), výšky (PITCH s 1V/Oct), hustoty (DENSITY) a tvaru obálky / filtru (TEXTURE). Tlačítko či Gate FREEZE kdykoliv zamrazí zvukovou krajinu.",
        "BLEND METER & 4 REŽIMY KVALITY: Multifunkční sekce BLEND sdružuje míchání Wet/Dry, stereo panoramu (PAN), zpětnou vazbu (FB) a interní reverb (VERB) s přesným 4-LED ukazatelem a tlačítkem LOAD / SAVE pro ukládání zmrazených bufferů.",
        "MATTE BLACK PANEL & PCBA VÝROBA: 18 HP černý PCB panel s měděným reliéfem twin_peaks, jasně oddělenou patchovací sekcí ve spodní třetině a čistou 2vrstvou deskou (132 SMT + 37 THT součástek).",
      ],
      en: [
        "NEXT-GEN STM32H743 + PCM3060 PLATFORM: Upgraded from legacy F4/WM8731 hardware to an STM32H743VIT6 Cortex-M7 @ 480 MHz with 1 MB internal SRAM and a 24-bit TI PCM3060 codec paired with OPA1678IDR low-noise op-amps.",
        "REAL-TIME GRANULAR TEXTURES & FREEZE: Continuously captures stereo incoming audio and plays overlapping micro-sound grains with voltage control over buffer POSITION, grain SIZE, 1V/Oct PITCH, DENSITY, and grain envelope / filter TEXTURE. Hit or trigger FREEZE at any moment to lock textures.",
        "QUAD BLEND MATRIX & MEMORY SLOTS: Cycle seamlessly across Wet/Dry Mix, Random Stereo Pan, Feedback, and Reverb amount with dedicated LED metering plus buffer LOAD/SAVE memory slots and 16-bit quality/playback mode selection.",
        "DECØY 18 HP PANEL: Matte Black FR4 front panel with silver HASL copper relief and bottom-aligned jack bay keeping patch cables clear of all main performance knobs.",
      ],
    },
    useCases: [
      {
        t: { cs: "Okamžité ambientní plochy a granulární mraky", en: "Lush ambient clouds & frozen drones" },
        d: {
          cs: "Pošli krátký tón z Rings nebo OPL3 FM, zmraz buffer přes FREEZE a pomalu moduluj POSITION a TEXTURE.",
          en: "Send a single plucked note from Rings or OPL3 FM, hit FREEZE, and drift across the spectrum with Position & Texture CV.",
        },
      },
      {
        t: { cs: "Stereo pitch-shifter & reverb za bicími", en: "Stereo reverb & glitch delay on drums" },
        d: {
          cs: "Vysoký headroom kodeku PCM3060 a OPA1678 zvládne i horké bicí smyčky ze SMAŽÁKU nebo TWIN PEAKS bez zahlcení.",
          en: "High-headroom PCM3060 + OPA1678 analog I/O handles hot drum mixes from SMAŽÁK or TWIN PEAKS cleanly.",
        },
      },
    ],
    controls: {
      cs: [
        "POSITION, SIZE, PITCH, IN GAIN, DENSITY, TEXTURE, BLEND (Wet / Pan / Feedback / Reverb)",
        "Tlačítka FREEZE, MODE (výběr Blend parametru), LOAD/SAVE (kvalita & paměť bufferů)",
        "Vstupy: IN L / R, V/OCT, TRIG, FREEZE GATE, POS, DENS, TEXT, SIZE, BLEND CV",
        "Výstupy: OUT L / OUT R (stereo 24 bit audio)",
      ],
      en: [
        "POSITION, SIZE, PITCH, IN GAIN, DENSITY, TEXTURE, BLEND (Wet / Pan / Feedback / Reverb)",
        "Buttons: FREEZE, MODE (Blend selector), LOAD/SAVE (quality mode & buffer presets)",
        "Inputs: IN L / R, V/OCT, TRIG, FREEZE GATE, POS, DENS, TEXT, SIZE, BLEND CV",
        "Outputs: OUT L / OUT R (24-bit stereo audio)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "18 HP (91,30 × 128,50 mm) / 3U", "doc", true),
      S("Mikrokontrolér", "MCU", "STM32H743VIT6 (Cortex-M7 @ 480 MHz, 1 MB SRAM)", "doc", true),
      S("Audio kodek & analog", "Codec & analog", "TI PCM3060 (24 bit) + 2× TI OPA1678IDR", "doc", true),
      S("PCB & osazení", "PCB & assembly", "89,1 × 106,2 mm (2 vrstvy) · 132 SMT + 37 THT", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$71.32 USD (1 640 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/clouds/preview.png?v=20261130r21", cap: { cs: "Čelní panel 18 HP — CLOUDS-H7 (DECØY DEVICES AUDIO)", en: "18 HP Front Panel — CLOUDS-H7 (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/clouds/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu CLOUDS-H7", en: "CLOUDS-H7 3D Panel Render" } },
    ],
    related: ["rings", "elements-v04", "warps", "the-out"],
  },

  "rings": {
    division: "AUD",
    name: "RINGS",
    hp: "14 HP",
    serial: "DD-AU17 // RINGS-01",
    status: { cs: "Schéma + PCB + panel + firmware", en: "Schematic + PCB + panel + firmware" },
    image: "assets/products/rings/preview.png?v=20261130r21",
    tagline: {
      cs: "14 HP polyfonní fyzikálně-modelovací rezonátor (Modal, Sympathetic Strings, Karplus-Strong).",
      en: "14 HP polyphonic physical-modeling resonator (Modal, Sympathetic Strings & Modulated String).",
    },
    short: {
      cs: "Kultovní fyzikální rezonátor na STM32F405RGT6 + 24bit WM8731 kodeku s polyfonií 1/2/4 hlasy, třemi rezonančními modely, interním excitátorem i audio vstupem IN a oddělenými výstupy ODD / EVEN.",
      en: "Iconic 14 HP physical resonator built on STM32F405RGT6 + 24-bit WM8731 codec with 1/2/4-voice polyphony, three resonator models, internal strum exciter, external audio IN, and ODD/EVEN stereo outputs.",
    },
    long: {
      cs: [
        "TŘI FYZIKÁLNÍ REZONANČNÍ MODELY: Tlačítko MODEL přepíná mezi 1) Modal Resonator (64pásmová banka kmitů kovu, skla, dřeva i membrány), 2) Sympathetic Strings (svazek souznících vlnovodných strun s laděním akordů přes STRUCTURE) a 3) Modulated / Inharmonic String (Karplus-Strong struna s nelineární tuhostí).",
        "POLYFONIE A STEREOPATIE (ODD / EVEN): Volič POLY střídá 1, 2 nebo 4 nezávislé hlasy s přirozeným dozněním předchozích tónů při každém úderu STRUM. Výstupy ODD a EVEN rozdělují liché a sudé harmonické / polyfonní hlasy pro široké stereo nebo samostatné zpracování.",
        "INTERNÍ BUDIČ NEBO EXTERNÍ AUDIO VSTUP: Při odpojeném vstupu IN generuje modul vlastní interní úder (strum / noise burst / strike podle modelu). Po zapojení externího signálu z jiného modulu jej rozezvučí přímo skrz zvolené fyzikální těleso.",
        "DECØY 14 HP PROVEDENÍ: Přehledný černý FR4 čelní panel s atenuvertory pro všech 5 parametrů (FREQUENCY, STRUCTURE, BRIGHTNESS, DAMPING, POSITION), přesnou referencí LM4040B10 a kompaktní 2vrstvou PCB.",
      ],
      en: [
        "THREE PHYSICAL RESONATOR ENGINES: Step via MODEL between 1) Modal Resonator (bank of up to 64 harmonic/inharmonic bell, plate, and bar modes), 2) Sympathetic Strings (multi-string chord resonances tuned via STRUCTURE), and 3) Modulated / Inharmonic String.",
        "1 / 2 / 4-VOICE POLYPHONY & ODD/EVEN STEREO: Cycle POLY across 1, 2, or 4 voices so notes ring out naturally across triggers. Dual ODD / EVEN outputs split partials and alternating voices cleanly for wide stereo imaging.",
        "INTERNAL EXCITER OR EXTERNAL AUDIO IN: Unpatched IN engages the smart onboard exciter on each STRUM trigger or pitch change; patching audio or drums into IN uses external material to excite the resonator body.",
        "PRECISION CV & DECØY PANEL: Built on STM32F405RGT6 + WM8731 + LM4040B10 behind a 14 HP Matte Black DECØY panel with bipolar attenuverters for Frequency, Structure, Brightness, Damping, and Position.",
      ],
    },
    useCases: [
      {
        t: { cs: "Krystalické drnkání, zvony a marimby", en: "Crystalline plucks, bells & marimbas" },
        d: {
          cs: "Okamžitě hudební tóny s přirozenou dynamikou a harmonickou hloubkou přes 4hlasou polyfonii.",
          en: "Instant musical resonance with organic dynamics and rich overtones across 4-voice polyphony.",
        },
      },
      {
        t: { cs: "Fyzikální filtr pro externí signály", en: "Physical body processor for external audio" },
        d: {
          cs: "Zapoj šum, rytmus ze sekvenceru nebo oscilátor z Braids/Warps do vstupu IN pro unikátní rezonanční syntézu.",
          en: "Feed triggers, noise, or Braids oscillators into IN to turn any source into a resonant acoustic sculpture.",
        },
      },
    ],
    controls: {
      cs: [
        "FREQUENCY (+ Fine/V/Oct), STRUCTURE, BRIGHTNESS, DAMPING, POSITION + 4× atenuvertor CV",
        "Tlačítka POLY (1 / 2 / 4 hlasy s 2× dvoubarevnou LED) a MODEL (3 rezonanční modely)",
        "Vstupy: STRUM, V/OCT, IN (audio exciter), FREQ, STRUCT, BRIGHT, DAMP, POS CV",
        "Výstupy: ODD, EVEN (stereo / rozdělené harmonické složky)",
      ],
      en: [
        "FREQUENCY (+ 1V/Oct), STRUCTURE, BRIGHTNESS, DAMPING, POSITION + bipolar CV attenuverters",
        "Buttons: POLY (1 / 2 / 4 voices with LED indicator) and MODEL (Modal / Sympathetic / String)",
        "Inputs: STRUM, V/OCT, IN (external exciter), FREQ, STRUCT, BRIGHT, DAMP, POS CV",
        "Outputs: ODD, EVEN",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "14 HP (70,80 × 128,50 mm) / 3U", "doc", true),
      S("Mikrokontrolér", "MCU", "STM32F405RGT6 (Cortex-M4F @ 168 MHz)", "doc", true),
      S("Audio kodek & ref", "Codec & ref", "Wolfson WM8731 (24 bit / 48 kHz) + LM4040B10", "doc", true),
      S("PCB & osazení", "PCB & assembly", "69,4 × 106,9 mm (2 vrstvy) · 116 SMT + 38 THT", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$67.68 USD (1 557 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/rings/preview.png?v=20261130r21", cap: { cs: "Čelní panel 14 HP — RINGS (DECØY DEVICES AUDIO)", en: "14 HP Front Panel — RINGS (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/rings/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu RINGS", en: "RINGS 3D Panel Render" } },
    ],
    related: ["elements-v04", "clouds", "warps", "braids-v50"],
  },

  "warps": {
    division: "AUD",
    name: "WARPS",
    hp: "10 HP",
    serial: "DD-AU18 // WARPS-01",
    status: { cs: "Schéma + PCB + panel + firmware", en: "Schematic + PCB + panel + firmware" },
    image: "assets/products/warps/preview.png?v=20261130r21",
    tagline: {
      cs: "10 HP digitální meta-modulátor signálů (Crossfold, Ring Mod, XOR, 20-Band Vocoder + interní oscilátor).",
      en: "10 HP digital meta-modulator (Cross-folding, Ring Mod, XOR, 20-Band Vocoder + internal carrier oscillator).",
    },
    short: {
      cs: "Kompaktní 10 HP modul kombinující dvě audio/CV cesty přes STM32F405RGT6 + WM8731 (96 kHz): Crossfade, West-Coast wavefolding, analog/digital ring mod, bitwise XOR a 20pásmový vocoder s interním VCO.",
      en: "Compact 10 HP signal combinator powered by STM32F405RGT6 + WM8731 (96 kHz): smooth morphing across Crossfade, Cross-folding, Analog/Digital Ring Mod, Bitwise XOR, Comparator & 20-band Vocoder with internal carrier oscillator.",
    },
    long: {
      cs: [
        "MORFUJÍCÍ META-MODULÁTOR NA STM32F405 + WM8731: Velký hlavní knob ALGORITHM plynule prolíná mezi sedmi klasickými modulačními technikami — od čistého crossfadu, přes West-Coast cross-wavefolding a analogově modelovanou diodovou kruhovou modulaci až po tvrdé digitální XOR/AND bity a komparátor.",
        "INTERNÍ NOSNÝ OSCILÁTOR (INT.OSC): Tlačítko INT.OSC zapíná vestavěný sinusový/trojúhelníkový/pilovitý oscilátor přímo na vstup 1 (s hrubým/1V-Oct řízením přes LEVEL 1 / IN 1). Warps tak funguje i jako samostatný komplexní FM/wavefolding VCO pouze s jediným externím modulačním signálem.",
        "VESTAVĚNÝ 20PÁSMOVÝ VOCODER: Při maximálním nastavení ALGORITHM (nebo vyhrazeném rozsahu) pracuje modul jako 20pásmový analogově znějící vocoder s formantovým posunem a zmrazením spektra — modulovaný hlasem, bicími nebo šumem.",
        "SAMOSTATNÝ VÝSTUP AUX & 10 HP PANEL: Výstup OUT nese zpracovaný modulovaný signál a AUX poskytuje součtový nebo přímý pomocný kanál; vše osazeno na úzkém 10 HP Matte Black DECØY panelu s 98 SMT díly.",
      ],
      en: [
        "MORPHING META-MODULATOR ON STM32F405 + WM8731: The oversized ALGORITHM dial sweeps smoothly across Crossfade, Cross-folding, Diode Ring Modulation, Digital Ring Mod, Bitwise XOR, Track/Compare waveshaping, and Vocoder topologies.",
        "INTERNAL CARRIER OSCILLATOR (INT.OSC): Press INT.OSC to disconnect IN 1 and feed a built-in low-aliasing carrier oscillator straight into the modulator—allowing standalone West-Coast folding, ring-mod bells, or vocoding with just one patch cable.",
        "20-BAND VOCODER ENGINE: Morphing all the way clockwise turns Warps into a crisp 20-band digital vocoder with TIMBRE spectral tilt/shift and hold control.",
        "DUAL OUTPUTS & 10 HP DECØY HARDWARE: Dedicated OUT and AUX outputs on a compact 10 HP Matte Black FR4 front panel built around STM32F405RGT6, Wolfson WM8731, MCP6004 & TL072.",
      ],
    },
    useCases: [
      {
        t: { cs: "Agresivní West-Coast wavefolding a XOR", en: "West-Coast cross-folding & bitwise grit" },
        d: {
          cs: "Spoj dva surové oscilátory z Braids a OPL3 FM a plynule procházej mezi kruhovou modulací a wavefolderem.",
          en: "Patch raw waveforms from Braids and OPL3 FM and sweep between harmonic folds, ring-mod sidebands, and XOR grit.",
        },
      },
      {
        t: { cs: "20pásmový vocoder přímo v racku", en: "Rack-ready 20-band vocoder" },
        d: {
          cs: "Zapoj mikrofonní preamp z THE IN do modulátoru a interní oscilátor jako nosič pro okamžitý robotický vocoder.",
          en: "Send vocals or drums from THE IN into the modulator input with the internal oscillator active for instant vocoding.",
        },
      },
    ],
    controls: {
      cs: [
        "ALGORITHM (plynulý výběr efektu + LED barva stavu), TIMBRE, LVL 1 / PITCH, LVL 2, tlačítko INT.OSC",
        "Vstupy: IN 1, IN 2, ALGO CV, TIMB CV, LVL 1 CV, LVL 2 CV",
        "Výstupy: OUT (hlavní modulovaný výstup), AUX (pomocný výstup)",
      ],
      en: [
        "ALGORITHM (with color status LED), TIMBRE, LVL 1 / PITCH, LVL 2, INT.OSC toggle button",
        "Inputs: IN 1, IN 2, ALGO CV, TIMB CV, LVL 1 CV, LVL 2 CV",
        "Outputs: OUT (processed signal), AUX (raw carrier / sum output)",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "10 HP (50,60 × 128,50 mm) / 3U", "doc", true),
      S("Mikrokontrolér", "MCU", "STM32F405RGT6 (Cortex-M4F @ 168 MHz)", "doc", true),
      S("Audio kodek & I/O", "Codec & I/O", "Wolfson WM8731SEDS (96 kHz) + MCP6004 + TL072", "doc", true),
      S("PCB & osazení", "PCB & assembly", "48,9 × 106,7 mm (2 vrstvy) · 98 SMT + 23 THT", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$51.85 USD (1 192 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/warps/preview.png?v=20261130r21", cap: { cs: "Čelní panel 10 HP — WARPS (DECØY DEVICES AUDIO)", en: "10 HP Front Panel — WARPS (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/warps/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu WARPS", en: "WARPS 3D Panel Render" } },
    ],
    related: ["rings", "braids-v50", "the-in", "clouds"],
  },

  "trigger-sequencer": {
    division: "AUD",
    name: "NIGHT RIDER (TRIGGER SEQ)",
    hp: "18 HP",
    serial: "DD-NR01 // REV 1.0",
    status: { cs: "Schéma + dual PCB + panel + 3D render", en: "Schematic + dual PCB + panel + 3D render" },
    image: "assets/products/trigger-sequencer/preview.png?v=20261130r21",
    tagline: {
      cs: "18 HP čistě analogově-logický 3×8 / 2×8 / 1×16 krokový trigger & gate sekvencer bez mikrokontroléru.",
      en: "18 HP pure discrete/CMOS analog 3×8 / 2×8 / 1×16 step trigger & gate sequencer with zero MCU.",
    },
    short: {
      cs: "Hardwarový bicí krokový sekvencer (BD / SD / HH, kroky 1/9 až 8/16): žádný firmware ani latence — 299 SMT součástek diskrétní diodovo-tranzistorové a CMOS logiky, interní TEMPO oscilátor, CLOCK/RESET a CV Swapping mezi řádky.",
      en: "Tactile 3×8 / 1×16 trigger matrix (BD / SD / HH) built purely from CMOS & discrete diode-transistor logic (299 SMT + 62 THT parts, no MCU): onboard TEMPO clock, external CLOCK / RESET, and CV-controlled row SWAPPING.",
    },
    long: {
      cs: [
        "ČISTĚ HARDWAROVÝ RYTMIK BEZ SOFTWARU: NIGHT RIDER (DD-NR01) realizuje celý krokový sekvencer pouze pomocí rychlé CMOS a diskrétní diodovo-tranzistorové logiky (299 SMT součástek rozložených na dvoudeskový sendvič — Logická PCB 60,3 × 106,7 mm a Ovládací PCB 89,8 × 106,7 mm).",
        "REŽIMY 3×8 / 2×8 NEBO 1×16 KROKŮ (BD · SD · HH): Tři nezávislé 8krokové stopy označené 1/9 až 8/16 (BD, SD, HH) lze provozovat buď paralelně pro kompletní bicí groove (Bass Drum, Snare, Hi-Hat), nebo přepnout řetězení do dlouhé 16krokové sekvence s okamžitou mechanickou vazbou přepínačů a 30 LED indikátorů.",
        "INTERNÍ TEMPO + CLOCK / RESET & CV SWAPPING: Vestavěný hodinový generátor s potenciometrem TEMPO dovoluje okamžité hraní bez externího clocku. Vstupní sekce nabízí CLOCK, RESET a originální CV SWAPPING pro dynamické prohazování/řetězení banků řádků z externího CV nebo LFO.",
        "INDUSTRIAL DESIGN & PANEL: 18 HP Matte Black frontpanel nese kompletní grafickou mřížku kroků, přepínače kroků na horní a střední části a bezpečně oddělenou patchovací zónu CLOCK / RESET / SWAPPING / OUTPUT dole.",
      ],
      en: [
        "PURE HARDWARE LOGIC — ZERO LATENCY, ZERO MCU: NIGHT RIDER (DD-NR01) builds a rock-tight drum step sequencer entirely out of CMOS ICs and discrete diode-transistor switching (299 SMT components across stacked Logic & Control boards plus 62 THT switches/jacks).",
        "FLEXIBLE 3×8 / 2×8 / 1×16 STEP ROUTING: Three tracks labeled 1/9 through 8/16 (BD, SD, HH) run independently across 8 steps or chain into a 16-step pattern with dedicated toggle switches and 30 real-time step/output LEDs.",
        "INTERNAL TEMPO, CLOCK / RESET & CV SWAPPING: Run standalone from the onboard TEMPO knob or lock tightly to modular CLOCK and RESET pulses—plus patch external CV into the SWAPPING input for live rhythmic track swaps and fills.",
        "18 HP INDUSTRIAL LAYOUT: Matte Black FR4 front panel with backlit step indicators and cleanly separated bottom patch bay for clock, swapping CV, and trigger outputs.",
      ],
    },
    useCases: [
      {
        t: { cs: "Okamžitý bicí mozek pro SMAŽÁK, TWIN PEAKS & BRAIDS", en: "Tactile drum brain for SMAŽÁK, TWIN PEAKS & BRAIDS" },
        d: {
          cs: "Zapoj výstupy BD, SD a HH přímo do bicích modulů a tvoř groovy přepínači kroků bez jediného kliknutí myší.",
          en: "Patch BD, SD, and HH trigger outputs directly into your analog and FPU drum voices for immediate live pattern jamming.",
        },
      },
      {
        t: { cs: "CV-řízené variace a přechody (SWAPPING)", en: "CV-driven pattern fills via SWAPPING" },
        d: {
          cs: "Pošli pomalé LFO nebo hradlo z Cue_frames do vstupu SWAPPING a sekvencer bude automaticky střídat banky kroků.",
          en: "Send a slow LFO or gate into SWAPPING CV so patterns invert or swap rows automatically every few bars.",
        },
      },
    ],
    controls: {
      cs: [
        "3×8 (24×) páčkový/krokový přepínač kroků BD (1/9–8/16), SD (1/9–8/16), HH (1/9–8/16) + 30× LED",
        "Knob TEMPO + přepínače režimu (2×8 / 1×16 & aux směr) + SNARE // CH 2 přepínač",
        "Vstupy: CLOCK IN, RESET IN, SWAPPING CV",
        "Výstupy: BD OUT, SD OUT, HH OUT (samostatné trigger/gate výstupy)",
      ],
      en: [
        "3×8 (24×) step switches for BD (1/9–8/16), SD (1/9–8/16), HH (1/9–8/16) + 30× LEDs",
        "TEMPO rate dial + mode switches (1×16 chaining / CH 2 routing)",
        "Inputs: CLOCK IN, RESET IN, SWAPPING CV",
        "Outputs: BD OUT, SD OUT, HH OUT trigger/gate jacks",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "18 HP (91,20 × 128,60 mm) / 3U", "doc", true),
      S("Architektura", "Architecture", "Čistě hardwarová CMOS + diskrétní logika (bez MCU)", "doc", true),
      S("PCB & osazení", "PCB & assembly", "Logická (60,3×106,7 mm) + Ovládací (89,8×106,7 mm) · 299 SMT + 62 THT", "doc", true),
      S("Kroky / stopy", "Tracks & steps", "3×8 paralelní (BD/SD/HH) nebo 1×16 řetězeně", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$74.31 USD (1 709 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/trigger-sequencer/preview.png?v=20261130r21", cap: { cs: "Čelní panel 18 HP — NIGHT RIDER (DECØY DEVICES AUDIO)", en: "18 HP Front Panel — NIGHT RIDER (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/trigger-sequencer/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled přední strany panelu", en: "Front 3D Panel Render" } },
      { src: "assets/products/trigger-sequencer/panel_3d_back.png?v=20261130r21", cap: { cs: "3D náhled zadní strany se sítotiskem", en: "Back 3D Panel Render" } },
    ],
    related: ["bass-drum", "twin-peaks", "braids-v50", "cue-frames"],
  },

  "vca-1": {
    division: "AUD",
    name: "VCA-1 (LM13700)",
    hp: "12 HP",
    serial: "DD-AU13 // VCA-01",
    status: { cs: "Schéma + 4vrstvá PCB + SPICE + panel", en: "Schematic + 4-layer PCB + SPICE + panel" },
    image: "assets/products/vca-1/preview.png?v=20261130r21",
    tagline: {
      cs: "12 HP duální hi-fi audio VCA na LM13700 + OPA1656 s přepínáním křivek LIN / EXP.",
      en: "12 HP dual low-distortion audio VCA on LM13700 + OPA1656 with switchable LIN / EXP response.",
    },
    short: {
      cs: "Moderní přepracování klasického OTA VCA Thomase Henryho do Euroracku: plný duální kanál CH A & CH B (LM13700M + precizní op-ampy OPA1656 na 4vrstvé PCB), THD < 0,1 %, normalizace +5 V pro manuální zisk a spřažené stereo řízení CV A → CV B.",
      en: "Dual low-distortion LM13700M OTA VCA paired with TI OPA1656 precision op-amps on a 4-layer PCB (THD < 0.1% verified in ngspice): independent CH A/B with LIN/EXP curve switch, +5 V normalling & CV A → CV B stereo tracking.",
    },
    long: {
      cs: [
        "DUÁLNÍ OTA LM13700 + OPA1656 (THD < 0,1 %): VCA-1 využívá oba kanály obvodu LM13700M s aktivní diodovou linearizací (I_D = 1,0 mA), ultra-nízkošumovými FET operáky TI OPA1656 na vstupu i transimpedančním výstupu a kompletně oddělenou analogovou zemí na 4vrstvé PCB.",
        "PŘEPÍNATELNÁ KŘIVKA LINEAR / EXPONENTIAL: Každý z kanálů (CH A i CH B) má nezávislý přepínač CURVE (LIN / EXP). Lineární režim je ideální pro čisté CV modulace a tremolo, exponenciální poskytuje přirozenou hlasitostní odezvu pro obálky a audio.",
        "CHYTRÁ NORMALIZACE +5 V A STEREO SLEDOVÁNÍ: Při vytaženém CV kabelu je vstup automaticky předepjat přes přesnou +5V referenci, takže potenciometr GAIN funguje jako čistý manuální atenuátor. Vstup CV B je normován ze vstupu CV A — jediná obálka tak dokáže řídit oba stereo kanály najednou.",
        "SPICE OVĚŘENÍ & KOMPAKTNÍ 12 HP FORMÁT: Zkreslení, frekvenční odezva i citlivost tolerance součástek byly simulovány v ngspice a uloženy na čistém 12 HP DECØY panelu s měděným reliéfem.",
      ],
      en: [
        "DUAL LM13700 + OPA1656 HI-FI STAGE (THD < 0.1%): Uses both OTA cores inside LM13700M with linearized diode bias (I_D = 1.0 mA), ultra-low-noise TI OPA1656 op-amps for input scaling & I-to-V conversion, and a star-grounded 4-layer PCB.",
        "SWITCHABLE LIN / EXP RESPONSE: Independent CURVE toggle switches per channel allow either linear modulation (CV scaling / ring-style AM) or natural logarithmic/exponential audio loudness sweeps.",
        "NORMALLED +5 V & STEREO CV TRACKING: Unpatched CV A defaults to a regulated +5 V offset so GAIN acts as a smooth manual level knob; CV B normals to CV A so a single envelope shapes both channels in stereo.",
        "SPICE VERIFIED & DECØY 12 HP PANEL: Verified in ngspice for low distortion and headroom behind a 12 HP Matte Black FR4 front panel with silver HASL twin_peaks relief.",
      ],
    },
    useCases: [
      {
        t: { cs: "Čisté stereo VCA pro oscilátory a efekty", en: "Clean stereo VCA for oscillators & FX" },
        d: {
          cs: "Díky normalizaci CV A → CV B otevře jediná obálka z TWIN PEAKS oba kanály stereo syntezátoru najednou.",
          en: "Patch stereo L/R audio into CH A & CH B and modulate both symmetrically from one CV A envelope.",
        },
      },
      {
        t: { cs: "Lineární CV atenuátor & dynamický mix", en: "Linear CV depth control & tremolo" },
        d: {
          cs: "Přepni na LIN pro bezchybnou regulaci hloubky modulace LFO před posláním do FM nebo filtrů.",
          en: "Flip CURVE to LIN for rock-steady voltage control over LFO depth or fast audio-rate amplitude modulation.",
        },
      },
    ],
    controls: {
      cs: [
        "Kanál CH A & CH B: GAIN, CV AMT, přepínač CURVE (EXP / LIN)",
        "Vstupy: IN A, CV A (norm +5 V), IN B, CV B (norm CV A)",
        "Výstupy: OUT A, OUT B",
      ],
      en: [
        "CH A & CH B: GAIN, CV AMT, CURVE toggle switch (EXP / LIN)",
        "Inputs: IN A, CV A (normalled +5 V), IN B, CV B (normalled CV A)",
        "Outputs: OUT A, OUT B",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "12 HP (60,60 × 128,50 mm) / 3U", "doc", true),
      S("VCA jádro & op-ampy", "VCA core & op-amps", "LM13700M (dual OTA) + TI OPA1656", "doc", true),
      S("Zkreslení (ngspice)", "Distortion (ngspice)", "THD < 0,1 % (aktivní diodová linearizace I_D = 1,0 mA)", "doc", true),
      S("PCB & osazení", "PCB & assembly", "60,6 × 109,8 mm (4 vrstvy) · 124 SMT + 20 THT", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$77.10 USD (1 773 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/vca-1/preview.png?v=20261130r21", cap: { cs: "Čelní panel 12 HP — VCA-1 (DECØY DEVICES AUDIO)", en: "12 HP Front Panel — VCA-1 (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/vca-1/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu VCA-1", en: "VCA-1 3D Panel Render" } },
    ],
    related: ["twin-peaks", "braids-v50", "the-out", "ssg"],
  },

  "ssg": {
    division: "AUD",
    name: "SSG (SMOOTH & STEPPED)",
    hp: "12 HP",
    serial: "DD-AU07 // SSG-01",
    status: { cs: "Schéma + THT dual PCB + panel + BOM", en: "Schematic + THT dual PCB + panel + BOM" },
    image: "assets/products/ssg/preview.png?v=20261130r21",
    tagline: {
      cs: "12 HP analogový generátor Serge Smooth & Stepped (CGS92 // Norton LM3900 + LM13700) — 100% THT.",
      en: "12 HP analog Serge Smooth & Stepped Generator (CGS92 // Norton LM3900 + LM13700) — 100% THT build.",
    },
    short: {
      cs: "Legendární univerzální analogový modul z rodiny Serge / Ken Stone CGS92 upravený na ±12 V Eurorack (2× LM3900 + LM13700N + TL072): slew limiter, VC LFO/VCO, VC nízkofrekvenční filtr, Sample & Hold, schodový dělič i analogový coupler.",
      en: "Classic CGS92 Serge Smooth & Stepped Generator revised for ±12 V Eurorack (2× LM3900 Norton op-amps + LM13700N + TL072) on a 100% through-hole dual board: slew, VC-LFO/VCO, S&H, staircase divider, and analog coupler.",
    },
    long: {
      cs: [
        "KLASICKÝ PATCHOVACÍ ŠVÝCARSKÝ NŮŽ (SERGE / CGS92): Smooth & Stepped Generator je jedním z nejvšestrannějších analogových stavebních bloků moduláru. V horní sekci SMOOTH poskytuje napětím řízený slew limiter / portamento, nízkoprůchodový filtr, obálku nebo cyklický trojúhelníkový LFO/VCO (při zapojení Cycle do vstupu).",
        "KROKOVANÁ SEKCE STEPPED (S&H / TRACK & HOLD / STAIRCASE): Spodní polovina pracuje jako vzorkovací paměť Sample & Hold, Track & Hold, napětím řízený krokový generátor nebo subharmonický dělič kmitočtu a interní analogový komparátor Coupler hlásící překřížení obou větví.",
        "MODERNIZOVANÁ VERZE ±12 V NA LM13700N (100% THT): Původní vyřazené CA3080 byly nahrazeny běžně dostupným obvodem LM13700N s přizpůsobenými bias rezistory (150 kΩ) a S&H kondenzátorem 2n2, doplněny ochrannými Schottky diodami na ±12 V Eurorack liště a bipolárními LED drivery TL072.",
        "ČISTĚ THT KONSTRUKCE IDEÁLNÍ PRO DIY: Celý modul je postaven ze dvou prověřených THT desek (60,7 × 111,9 mm) s paticemi pro IO bez jediné SMD součástky a za mimořádně nízkou cenu stavby.",
      ],
      en: [
        "CLASSIC SERGE CGS92 ANALOG SWISS-ARMY KNIFE: Combining two complementary Norton-amplifier (LM3900) processors, the SMOOTH section delivers voltage-controlled slew/glide, envelope shaping, VCF filtering, or triangle/ramp VC-LFO/VCO oscillation.",
        "STEPPED SECTION & COUPLER LOGIC: The lower STEPPED core functions as a Sample & Hold, Track & Hold, staircase quantizer, or sub-harmonic frequency divider, linked via the internal COUPLER pulse comparator.",
        "UPDATED ±12 V EURORACK LM13700N REVISION: Replaces obsolete CA3080 chips with an accessible LM13700N (with recalibrated 150 kΩ −12 V bias and 2n2 hold capacitor), Eurorack 2×5 IDC power w/ Schottky reverse protection, and TL072 bipolar status LED drivers.",
        "100% THROUGH-HOLE BUILD: Dual 2-layer THT boards (60.7 × 111.9 mm) with zero SMD components, socketed ICs, and a 12 HP Matte Black DECØY panel.",
      ],
    },
    useCases: [
      {
        t: { cs: "Generativní melodie & Sample & Hold", en: "Generative melodies & stepped CV" },
        d: {
          cs: "Spoj cyklický výstup Smooth a šum / LFO pro neustále se vyvíjející stupňovité melodie do Rings nebo Braids.",
          en: "Patch Smooth cycling output with external LFO/noise to feed evolving stepped voltages into Rings or Braids.",
        },
      },
      {
        t: { cs: "Lineární / exponenciální glide & VC LFO", en: "Linear/exp portamento & tracking VC-LFO" },
        d: {
          cs: "Okamžitý portamento procesor před 1V/Oct vstupem nebo kmitočtově modulovaný trojúhelníkový LFO / audio VCO.",
          en: "Use as a CV-controllable slew limiter ahead of 1V/Oct inputs or self-patch into a wide-range VC LFO.",
        },
      },
    ],
    controls: {
      cs: [
        "SMOOTH sekce: RATE, LEVEL / CV ovladače, IN, RATE CV, HOLD/CYCLE patch body & výstupy",
        "STEPPED sekce: STEP RATE / HOLD, COUPLER výstup & komparátor pro cross-patching",
        "Bipolární stavové LED indikující polaritu napětí obou větví + trimr RV1 kalibrace maximální frekvence",
      ],
      en: [
        "SMOOTH section: RATE, LEVEL/CV pots, input, CV, CYCLE & OUT jacks",
        "STEPPED section: rate/hold control, S&H/T&H inputs, COUPLER & STEPPED OUT jacks",
        "Dual bipolar status LEDs + internal RV1 frequency calibration trimpot",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "12 HP (60,70 × 128,50 mm) / 3U", "doc", true),
      S("Aktivní obvody", "Active ICs", "2× LM3900 (Norton) + LM13700N + 2× TL072", "doc", true),
      S("Konstrukce PCB", "PCB construction", "100% THT dvoudesková (hlavní + ovládací 60,7 × 111,9 mm)", "doc", true),
      S("Napájení", "Power supply", "±12 V Eurorack (Schottky ochrana přepólování)", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$34.54 USD (794 Kč) / 1 ks (bez PCBA)", "doc"),
    ],
    gallery: [
      { src: "assets/products/ssg/preview.png?v=20261130r21", cap: { cs: "Čelní panel 12 HP — SSG (DECØY DEVICES AUDIO)", en: "12 HP Front Panel — SSG (DECØY DEVICES AUDIO)" } },
      { src: "assets/products/ssg/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu SSG", en: "SSG 3D Panel Render" } },
    ],
    related: ["vca-1", "rings", "cue-frames", "braids-v50"],
  },

  "deck-3000": {
    division: "AUD",
    name: "DECK 3000",
    hp: "34 HP",
    serial: "DD-AU19 // REV 2.0",
    status: { cs: "Schéma + 4L PCB (placement) + panel + simulace + firmware", en: "Schematic + 4L PCB (placement) + panel + simulations + C++17 FW" },
    image: "assets/products/deck-3000/preview.png?v=20261130r21",
    tagline: {
      cs: "34 HP symetrický CDJ-style DJ media přehrávač s USB/microSD, středovým 2,8\" IPS a Eurorack Sync I/O.",
      en: "34 HP symmetrical CDJ-style DJ media player with USB/microSD, centered 2.8\" IPS TFT & Eurorack Sync I/O.",
    },
    short: {
      cs: "Samostatný klubový přehrávač inspirovaný CDJ-2000/3000 (STM32H743ZIT6 @ 480 MHz + 32 MB SDRAM + PCM5102A + AS5600 Jog). Přehrává USB/SD disky z open-source workflow (Mixxx + decoy_prep.py) i Rekordboxu a posílá CLK OUT, BAR RST, PITCH CV, CUE TRG a CAN-FD Link z horní lišty.",
      en: "Standalone club media player inspired by CDJ-2000/3000 (STM32H743ZIT6 @ 480 MHz + 32 MB SDRAM + PCM5102A + AS5600 Jog). Plays Mixxx/open-source (.dcue/.dcan) & Pioneer Rekordbox (export.pdb/ANLZ) USB/microSD drives with top-bar CLK, BAR RST, PITCH CV, CUE TRG & CAN-FD Link.",
    },
    long: {
      cs: [
        "SYMETRICKÁ ERGONOMIE PRO LEVOU I PRAVOU STRANU: Veškeré audio a CV/Sync konektory (OUT L/R, CLK OUT, BAR RST, PITCH CV, CUE TRG, LINK) jsou soustředěny v horní liště a 2,8\" IPS displej s 38mm magnetickým jogem sedí přesně na ose modulu (CX = 86,26 mm). Modul tak funguje přirozeně po levé i pravé straně mixu.",
        "OPEN-SOURCE REKORDBOX WORKFLOW (MIXXX + DECOY_PREP.PY): Skript tools/decoy_prep.py analyzuje hudbu z databáze Mixxx SQLite nebo složky WAV souborů a na USB flash disk či microSD vyexportuje zároveň nativní formát /DECOY/ (library.dcue + .dcan) i kompatibilní strukturu /PIONEER/rekordbox/ (export.pdb + ANLZ0000.DAT/.EXT).",
        "HARDWAROVÁ ARCHITEKTURA & REZERVACE PAMĚTI: Jádro tvoří STM32H743ZIT6 s 32 MB 16-bit FMC SDRAM (W9825G6KH-6) pro přednačtení skladby do RAM, převodník PCM5102A + OPA2134 (±5 V, 48 kHz LPF), bezkontaktní snímač jozu AS5600 se 16× SK6812 LED prstencem a 45mm tempo fader Bourns PTA4543.",
        "OVĚŘENO SIMULACEMI A TESTOVÁNO: Zvlnění napájení TPS563201 (19,04 mVpp), kubický varispeed resampler (SFDR 87,3 dB) i C++17 firmware (5 testovacích skupin) prošly verifikací; 4vrstvá PCB (168,52 × 109 mm) má kompletní bezkolizní placement bez tras a panel v Rev 2.1 s Twin Peaks měděným reliéfem.",
      ],
      en: [
        "SYMMETRICAL LEFT/RIGHT RACK ERGONOMICS: All 7 CV/Audio/Sync jacks sit cleanly along the top bar while the 2.8\" IPS TFT and 38 mm magnetic jog wheel are dead-center (CX = 86.26 mm), making it equally natural to the left or right of MIX_900 or MIX_450.",
        "OPEN-SOURCE MEDIA PREP (MIXXX + DECOY_PREP.PY): Built-in Python media prep reads Mixxx SQLite or WAV folders, computes BPM/beatgrids/3-band color waveforms & cues, and writes dual /DECOY/ (.dcue/.dcan) + Pioneer /PIONEER/ (export.pdb + ANLZ0000.DAT/.EXT) formats.",
        "EMBEDDED CORE & AUDIO STAGE: STM32H743ZIT6 (480 MHz) + 32 MB W9825G6KH-6 SDRAM for zero-drop cue jumps, PCM5102A + OPA2134 ±5V output stage (fc=48 kHz LPF), AS5600 12-bit magnetic jog + 16× SK6812 ring, and Bourns PTA4543 45 mm tempo slider.",
        "SIMULATED, FIRMWARE-VERIFIED & PLACEMENT-READY: TPS563201 ripple (19.04 mVpp), cubic resampler (87.3 dB SFDR), and C++17 firmware tests all verified; 4-layer PCB (168.52 × 109 mm) delivers 0-collision component placement ready for custom routing.",
      ],
    },
    useCases: [
      {
        t: { cs: "Samostatný DJ deck v moduláru", en: "Standalone DJ deck inside modular" },
        d: {
          cs: "Vlož USB flash disk nebo microSD připravenou z Mixxx či Rekordboxu přímo zepředu panelu a hraj bez notebooku.",
          en: "Insert USB flash or microSD from the front panel and perform standalone using Mixxx or Rekordbox libraries.",
        },
      },
      {
        t: { cs: "Clock & Reset Master pro syntezátory", en: "Master Clock & Reset for Eurorack" },
        d: {
          cs: "24 PPQN CLK OUT, BAR RST, CUE TRG a CAN-FD LINK udržují bicí automaty, sekvencery i Beat FX v dokonalém fázovém zámku.",
          en: "24 PPQN CLK OUT, BAR RST, CUE TRG, and CAN-FD LINK lock external sequencers and mixer FX to the track grid.",
        },
      },
    ],
    controls: {
      cs: [
        "Horní I/O lišta: OUT L, OUT R, CLK OUT, BAR RST, PITCH CV, CUE TRG, LINK (CAN-FD)",
        "Střed: 2,8\" IPS TFT displej (Waveshare 2.8\" IPS / BuyDisplay ER-TFTM028-4) + 38mm Jog Wheel",
        "Levé křídlo: USB-A, microSD, Browse EC11, USB/SD/BACK/TAG, 8× Hot Cue (A–H), CUE, PLAY",
        "Pravé křídlo: LINK/SYNC/MASTER/QUANT, VINYL/SLIP/MT/RNG, Loop IN/OUT/RELP/4BT, 45mm TEMPO",
      ],
      en: [
        "Top I/O Bar: OUT L, OUT R, CLK OUT, BAR RST, PITCH CV, CUE TRG, LINK (CAN-FD)",
        "Center: 2.8\" IPS TFT (Waveshare 2.8\" IPS / BuyDisplay ER-TFTM028-4) + 38 mm Jog Wheel",
        "Left Wing: USB-A, microSD, Browse EC11, USB/SD/BACK/TAG, 8× Hot Cue pads (A–H), CUE, PLAY",
        "Right Wing: LINK/SYNC/MASTER/QUANT, VINYL/SLIP/MT/RNG, Loop IN/OUT/RELP/4BT, 45 mm TEMPO",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "34 HP (172,52 × 128,50 mm) / 3U", "doc", true),
      S("MCU & paměť", "MCU & SDRAM", "STM32H743ZIT6 (480 MHz) + 32 MB W9825G6KH-6", "doc", true),
      S("Použitý displej", "Display module", "2,8\" IPS 320×240 SPI (waveshare.com/2.8inch-capacitive-touch-lcd.htm / buydisplay.com/ER-TFTM028-4)", "doc", true),
      S("Audio výstup & resampler", "Audio DAC & resampler", "PCM5102A + OPA2134 (±5V) · Cubic SFDR 87,3 dB (sim)", "doc", true),
      S("PCB & osazení", "PCB & assembly", "168,52 × 109,00 mm (4L placement-only, 0 tras) · 128 součástek, 0 ERC/DRC kolizí", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$88.94 USD (2 046 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/deck-3000/preview.png?v=20261130r21", cap: { cs: "Čelní panel 34 HP — DECK 3000 (Rev 2.1, Twin Peaks reliéf)", en: "34 HP Front Panel — DECK 3000 (Rev 2.1, Twin Peaks relief)" } },
      { src: "assets/products/deck-3000/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu DECK 3000", en: "DECK 3000 3D Panel Render" } },
      { src: "assets/diagrams/deck_3000_sim_plots.svg", cap: { cs: "Simulace: TPS563201 zvlnění, LPF, SFDR a 24 PPQN jitter", en: "Simulations: TPS563201 ripple, LPF, SFDR & 24 PPQN jitter" } },
    ],
    related: ["mix-900", "mix-450", "the-out", "trigger-sequencer"],
  },

  "mix-900": {
    division: "AUD",
    name: "MIX 900",
    hp: "42 HP",
    serial: "DD-AU20 // REV 2.0",
    status: { cs: "Schéma + 4L PCB (placement) + panel + simulace + firmware", en: "Schematic + 4L PCB (placement) + panel + simulations + C++17 FW" },
    image: "assets/products/mix-900/preview.png?v=20261130r21",
    tagline: {
      cs: "42 HP symetrický 4kanálový klubový DJ mix (CH1+CH2 | STŘEDOVÝ OLED & FX | CH3+CH4) pro Eurorack.",
      en: "42 HP symmetrical 4-channel club DJ mixer (CH1+CH2 | CENTER OLED & FX | CH3+CH4) for Eurorack.",
    },
    short: {
      cs: "Čtyřkanálový klubový mixážní pult inspirovaný DJM-900NXS2 se středovým 1,54\" OLED (SSD1309) a horní řadou všech I/O jacků. 4× 3-band LR4 Isolator EQ (0,00000 dB plochý součet), Sound Color FX, Beat FX po CAN-FD Linku, sluchátkový TPA6120A2 a Crossfader s XF CV vstupem.",
      en: "Four-channel club DJ mixer inspired by DJM-900NXS2 with centered 1.54\" OLED (SSD1309) and top-row I/O jacks. Phase-matched LR4 3-band Isolator EQ, Sound Color FX, Beat FX locked via CAN-FD Link, TPA6120A2 headphones & XF CV modulated crossfader.",
    },
    long: {
      cs: [
        "SYMETRICKÁ KONSTRUKCE 2 + STŘED + 2: Kanály CH1–CH2 leží nalevo a CH3–CH4 napravo od centrální sekce se středovým 1,54\" OLED displejem, dual 7-LED Master VU metry a Crossfaderem. Všech 13 jacků sedí v horní liště mimo dosah faderů.",
        "8KANÁLOVÝ PŘEVOD & AUDIOFILNÍ ANALOGOVÁ CESTA: Čtveřice nízkošumových FET op-ampů OPA1656ID s normalizací R/M → L krmí dvojici 24-bit ADC PCM1864DBT (SAI1 TDM4). Výstup obstarává 8kanálový DAC PCM1690, THAT1646 a TPA6120A2 pro sluchátka s plynulým CUE/MIX.",
        "FÁZOVĚ SLADĚNÝ LR4 ISOLATOR & EFEKTY: C++17 DSP jádro na STM32H743VIT6 (480 MHz) počítá 4th-order Linkwitz-Riley crossovery (250 Hz / 2500 Hz) s ověřeným rovným součtem 0,00000 dB, 4× Sound Color FX (FLT/SPC/DUB/CRSH) a Beat FX zpoždění synchronizované s DECK_3000.",
        "COMPLETNÍ PODKLADY (PLACEMENT-ONLY): 6listové schéma (161 součástek, 0 ERC chyb), 4vrstvá deska 209,16 × 109,00 mm (0 tras, 0 kolizí) a Rev 2.1 panel s Twin Peaks reliéfem.",
      ],
      en: [
        "SYMMETRICAL 2 + CENTER + 2 ARCHITECTURE: Channels CH1–CH2 on the left and CH3–CH4 on the right flank a centered 1.54\" OLED, stereo 7-LED Master VU meters, FX controls, and crossfader, with all 13 audio/CV jacks along the top edge.",
        "HI-FI CONVERSION & HEADPHONE STAGE: Four OPA1656ID attenuator stages (R/M normalled to L for mono synth patches) feed dual PCM1864DBT ADCs (SAI1 TDM4), while PCM1690 DAC + THAT1646 balanced drivers + TPA6120A2 drive MST L/R and PHONES.",
        "PHASE-MATCHED LR4 ISOLATOR & FX: STM32H743VIT6 @ 480 MHz executes phase-compensated LR4 crossovers (250/2500 Hz, 0.00000 dB flat sum error), Sound Color FX, Smooth/Sharp crossfader curves + XF CV, and Beat FX synced over CAN-FD Link.",
        "PLACEMENT-ONLY PCB & REV 2.1 PANEL: 6-sheet schematic (161 parts, 0 ERC), 4-layer 209.16 × 109 mm PCB (0 tracks, 0 collisions), and 42 HP Twin Peaks copper-relief frontpanel.",
      ],
    },
    useCases: [
      {
        t: { cs: "2× DECK_3000 + 2× Eurorack hlasy", en: "2× DECK_3000 + 2× Eurorack voices" },
        d: {
          cs: "Symetrická klubová sestava: levý a pravý přehrávač hrají do CH1/CH4, syntezátory a bicí do normalizovaných mono/stereo vstupů CH2/CH3.",
          en: "Dual players flank the mixer cleanly while mono/stereo Eurorack voices patch straight into normalled CH2/CH3 strips.",
        },
      },
      {
        t: { cs: "CV modulace crossfaderu v racku", en: "CV-modulated club crossfading" },
        d: {
          cs: "Připoj LFO nebo sekvencer do horního vstupu XF CV a transformuj kanály A/B v rytmu nebo scratchových křivkách.",
          en: "Patch an LFO or envelope into XF CV to morph between deck A and B automatically in Smooth or Sharp curve mode.",
        },
      },
    ],
    controls: {
      cs: [
        "Horní I/O: 4× (CH L + normalled R/M), MST L, MST R, PHONES, XF CV, LINK (CAN-FD)",
        "Střed: 1,54\" OLED (BuyDisplay ER-OLEDM015-2W / Waveshare 1.54\" OLED, SSD1309 SPI)",
        "4× Channel Strip: TRIM, HI/MID/LOW Isolator, COLOR, 5-LED VU, CUE, A/T/B, 20mm fader",
        "Master & FX: FLT/SPC/DUB/CRSH, FX SEL EC11, BEAT-/+, DEPTH, FX ON, MST LVL, CUE/MIX, HP VOL, SHARP/SMOOTH, Crossfader",
      ],
      en: [
        "Top I/O: 4× (CH L + normalled R/M), MST L, MST R, PHONES, XF CV, LINK (CAN-FD)",
        "Center: 1.54\" OLED (BuyDisplay ER-OLEDM015-2W / Waveshare 1.54\" OLED, SSD1309 SPI)",
        "4× Channel Strips: TRIM, HI/MID/LOW Isolator, COLOR, 5-LED VU, CUE, A/T/B, 20 mm fader",
        "Master & FX: FLT/SPC/DUB/CRSH, FX SEL EC11, BEAT-/+, DEPTH, FX ON, MST LVL, CUE/MIX, HP VOL, SHARP/SMOOTH, Crossfader",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "42 HP (213,16 × 128,50 mm) / 3U", "doc", true),
      S("DSP & převodníky", "DSP & converters", "STM32H743VIT6 + 2× PCM1864DBT + PCM1690 + 5× OPA1656ID + TPA6120A2", "doc", true),
      S("Použitý displej", "Display module", "1,54\" OLED 128×64 SPI SSD1309 (buydisplay.com/ER-OLEDM015-2W / waveshare.com/wiki/1.54inch_OLED_Module)", "doc", true),
      S("LR4 Isolator & EQ", "LR4 Isolator EQ", "250 Hz / 2500 Hz · Plochý součet 0,00000 dB · Kill -30,9 dB @ 1 kHz / -56 dB @ 50 Hz (sim)", "doc", true),
      S("PCB & osazení", "PCB & assembly", "209,16 × 109,00 mm (4L placement-only, 0 tras) · 161 součástek, 0 ERC/DRC kolizí", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$122.21 USD (2 811 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/mix-900/preview.png?v=20261130r21", cap: { cs: "Čelní panel 42 HP — MIX 900 (Rev 2.1, Twin Peaks reliéf)", en: "42 HP Front Panel — MIX 900 (Rev 2.1, Twin Peaks relief)" } },
      { src: "assets/products/mix-900/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu MIX 900", en: "MIX 900 3D Panel Render" } },
      { src: "assets/diagrams/mix_900_sim_plots.svg", cap: { cs: "Simulace: LR4 Isolator Bode, headroom ±10Vpp, crossfader a napájení", en: "Simulations: LR4 Isolator Bode, headroom, crossfader & rail budget" } },
    ],
    related: ["deck-3000", "mix-450", "the-out", "the-in"],
  },

  "mix-450": {
    division: "AUD",
    name: "MIX 450",
    hp: "28 HP",
    serial: "DD-AU21 // REV 1.0",
    status: { cs: "Schéma + 4L PCB (placement) + panel + simulace + firmware", en: "Schematic + 4L PCB (placement) + panel + simulations + C++17 FW" },
    image: "assets/products/mix-450/preview.png?v=20261130r21",
    tagline: {
      cs: "28 HP kompaktní dvoukanálový symetrický DJ mix (CH1 | STŘEDOVÝ OLED & FX | CH2).",
      en: "28 HP compact 2-channel symmetrical club DJ mixer (CH1 | CENTER OLED & FX | CH2).",
    },
    short: {
      cs: "Štíhlá 28 HP verze klubového mixu pro menší Eurorack case: plné dva stereo kanály (CH1 vlevo, CH2 vpravo) okolo centrálního 1,54\" OLED displeje, veškeré jacky v horní liště, LR4 Isolator EQ, Sound Color FX, Beat FX, TPA6120A2 sluchátka a CV crossfader.",
      en: "Compact 28 HP battle/club mixer for portable Eurorack rigs: symmetric CH1 & CH2 strips framing a centered 1.54\" OLED, top-bar audio/CV jacks, phase-matched LR4 Isolator EQ, Sound Color FX, Beat FX, TPA6120A2 headphones & CV-controlled crossfader.",
    },
    long: {
      cs: [
        "1 + STŘED + 1 PRO KOMPAKTNÍ RACKY: Zachovává plnohodnotný klubový pracovní postup z MIX_900 na pouhých 28 HP (142,04 mm) — levý kanál CH1, centrální OLED s kompletní FX a master sekcí a zrcadlově pravý kanál CH2.",
        "OPTIMALIZOVANÝ HARDWARE BEZ KOMPROMISŮ: Jeden 4kanálový ADC PCM1864DBT + 3× OPA1656ID obsluhují oba stereo vstupy s normalizací R/M → L; výstupní stupeň sdílí špičkovou kombinaci PCM1690 DAC + 2× THAT1646 + TPA6120A2.",
        "STEJNÉ JÁDRO DSP A SYNCHRONIZACE: STM32H743VIT6 běží totožný fázově sladěný 24-bit/48 kHz LR4 engine (0,00000 dB plochý součet) s CAN-FD LINK synchronizací tempa z DECK_3000 a CV modulací crossfaderu.",
      ],
      en: [
        "1 + CENTER + 1 BATTLE ERGONOMICS: Delivers full MIX_900 channel-strip feel in 28 HP (142.04 mm) — CH1 on the left, centered 1.54\" OLED + FX + crossfader in the middle, and CH2 on the right.",
        "STREAMLINED ANALOG & CONVERSION: Single 4-ch PCM1864DBT ADC + 3× OPA1656ID handle both stereo normalled inputs while keeping the full PCM1690 + 2× THAT1646 + TPA6120A2 studio output stage.",
        "IDENTICAL LR4 DSP & LINK SYNC: Powered by STM32H743VIT6 @ 480 MHz with 0.00000 dB flat-sum LR4 Isolator crossovers, Color FX, Beat FX, Smooth/Sharp curves & XF CV.",
      ],
    },
    useCases: [
      {
        t: { cs: "Přenosný 84–104 HP DJ Battle Skiff", en: "Portable 84–104 HP DJ Battle Skiff" },
        d: {
          cs: "2× DECK_3000 (68 HP) + MIX_450 (28 HP) = 96 HP kompletní klubová sestava do jednoho 104 HP kufru s rezervou 8 HP.",
          en: "Pair two DECK_3000 (68 HP) with MIX_450 (28 HP) for a self-contained 96 HP battle rig inside a single 104 HP case.",
        },
      },
    ],
    controls: {
      cs: [
        "Horní I/O: CH1 L/R, MST L, MST R, PHONES, XF CV, LINK (CAN-FD), CH2 L/R",
        "Střed: 1,54\" OLED (BuyDisplay ER-OLEDM015-2W / Waveshare 1.54\" OLED), 2× 7-LED Master VU",
        "2× Channel Strip: TRIM, HI/MID/LOW Isolator, COLOR, 5-LED VU, CUE, A/T/B, 20mm fader",
        "Master & FX: FLT/SPC/DUB/CRSH, FX SEL, BEAT-/+, DEPTH, FX ON, MST LVL, CUE/MIX, HP VOL, SHARP/SMOOTH, Crossfader",
      ],
      en: [
        "Top I/O: CH1 L/R, MST L, MST R, PHONES, XF CV, LINK (CAN-FD), CH2 L/R",
        "Center: 1.54\" OLED (BuyDisplay ER-OLEDM015-2W / Waveshare 1.54\" OLED), dual 7-LED Master VU",
        "2× Channel Strips: TRIM, HI/MID/LOW Isolator, COLOR, 5-LED VU, CUE, A/T/B, 20 mm fader",
        "Master & FX: FLT/SPC/DUB/CRSH, FX SEL, BEAT-/+, DEPTH, FX ON, MST LVL, CUE/MIX, HP VOL, SHARP/SMOOTH, Crossfader",
      ],
    },
    specs: [
      S("Šířka / výška", "Width / height", "28 HP (142,04 × 128,50 mm) / 3U", "doc", true),
      S("DSP & převodníky", "DSP & converters", "STM32H743VIT6 + PCM1864DBT + PCM1690 + 3× OPA1656ID + TPA6120A2", "doc", true),
      S("Použitý displej", "Display module", "1,54\" OLED 128×64 SPI SSD1309 (buydisplay.com/ER-OLEDM015-2W / waveshare.com/wiki/1.54inch_OLED_Module)", "doc", true),
      S("LR4 Isolator & EQ", "LR4 Isolator EQ", "250 Hz / 2500 Hz · Plochý součet 0,00000 dB · Kill -30,9 dB @ 1 kHz (sim)", "doc", true),
      S("PCB & osazení", "PCB & assembly", "138,04 × 109,00 mm (4L placement-only, 0 tras) · 123 součástek, 0 ERC/DRC kolizí", "doc", true),
      S("Odhadovaná cena stavby", "Est. BOM @ 5 pcs", "~$93.94 USD (2 161 Kč) / 1 ks při 5ks sérii", "doc"),
    ],
    gallery: [
      { src: "assets/products/mix-450/preview.png?v=20261130r21", cap: { cs: "Čelní panel 28 HP — MIX 450 (Rev 2.1, Twin Peaks reliéf)", en: "28 HP Front Panel — MIX 450 (Rev 2.1, Twin Peaks relief)" } },
      { src: "assets/products/mix-450/panel_3d.png?v=20261130r21", cap: { cs: "3D náhled panelu MIX 450", en: "MIX 450 3D Panel Render" } },
      { src: "assets/diagrams/mix_450_sim_plots.svg", cap: { cs: "Simulace MIX 450: LR4 EQ & 2-ch výkonový rozpočet", en: "MIX 450 Simulations: LR4 EQ & 2-ch power rail budget" } },
    ],
    related: ["deck-3000", "mix-900", "the-out", "vca-1"],
  },
};

const TEATRO_DATA = {
  code: "T\\\\\\S — PRODUCTION · DESIGN · RENTAL · CUSTOM TECH",
  title: TS,
  lead: {
    cs: "Produkce akcí, stage design, sound design a light design. Vlastní technický rentál, zakázková výroba světel i scénických prvků a tým nejzkušenějších techniků v oboru — v přímém propojení s vývojem DECØY DEVICES.",
    en: "Live event production, stage design, sound design, and light design. In-house technical rental, custom lighting and hardware fabrication, and top-tier field technicians — backed directly by DECØY DEVICES R&D.",
  },
  pillars: [
    {
      num: "01 // STAGE DESIGN",
      title: { cs: "STAGE DESIGN", en: "STAGE DESIGN" },
      tag: { cs: "SCÉNOGRAFIE & PROSTOR", en: "SCENOGRAPHY & SPACE" },
      desc: {
        cs: "Architektura scény pro festivaly, klubové noci, koncerty i divadelní inscenace. Konstrukce, světelné rámy, CRT a video objekty i prostorové řešení na míru konkrétnímu místu.",
        en: "Stage architecture for festivals, club nights, concerts, and theatrical productions. Truss structures, custom frames, CRT & video objects, and site-specific spatial concepts.",
      },
    },
    {
      num: "02 // LIGHT DESIGN",
      title: { cs: "LIGHT DESIGN", en: "LIGHT DESIGN" },
      tag: { cs: "SVĚTELNÁ REŽIE", en: "LIGHTING DIRECTION" },
      desc: {
        cs: "Světlo jako rovnocenný hudební a dramatický nástroj. Živé svícení, timecode show i přímé analogové a DMX propojení s modulárními syntezátory bez zpoždění.",
        en: "Light treated as a live musical and dramatic instrument. Live busking, timecode shows, and direct analog-to-DMX integration with modular synthesizers at zero latency.",
      },
    },
    {
      num: "03 // SOUND DESIGN",
      title: { cs: "SOUND DESIGN", en: "SOUND DESIGN" },
      tag: { cs: "ZVUK & AKUSTIKA", en: "SOUND & ACOUSTICS" },
      desc: {
        cs: "Kompletní zvukový design pro inscenace, kluby a audiovizuální performance. Systémové ladění PA, prostorový zvuk i živá elektroakustika a FOH mix.",
        en: "End-to-end sound design for stage productions, clubs, and audiovisual performances. PA system engineering, spatial audio, live electroacoustics, and FOH mixing.",
      },
    },
  ],
  rental: [
    {
      code: "RENT // 01",
      name: { cs: "SVĚTELNÝ PARK & DMX", en: "LIGHTING RIG & DMX" },
      tag: { cs: "HLAVY · STROBO · BARS", en: "MOVERS · STROBES · BARS" },
      desc: {
        cs: "Otočné hlavy, wash i spot reflektory, výkonné stroboskopy, LED lišty a konvenční divadelní svítidla včetně DMX rozbočovačů a řízení.",
        en: "Moving heads, wash & spot fixtures, high-output strobes, LED bars, and theatrical conventionals with isolated DMX splitting and control.",
      },
    },
    {
      code: "RENT // 02",
      name: { cs: "ZVUKOVÉ SYSTÉMY & PA", en: "SOUND SYSTEMS & PA" },
      tag: { cs: "PA · SUB · MONITORY", en: "PA · SUBS · MONITORS" },
      desc: {
        cs: "Klubové i koncertní PA sestavy, odposlechové monitory, digitální i analogové pulty, mikrofony a kompletní pódiová konektivita.",
        en: "Club and concert PA rigs, stage monitors, digital & analog consoles, microphones, and complete stage cabling.",
      },
    },
    {
      code: "RENT // 03",
      name: { cs: "VIDEO, PROJEKCE & CRT", en: "VIDEO, PROJECTION & CRT" },
      tag: { cs: "PROJEKTORY · CRT · VIZUÁL", en: "PROJECTORS · CRT · VISUALS" },
      desc: {
        cs: "Videoprojektory, sbírka historických i broadcast CRT monitorů na scénu, analogové video mixery a hardware konzole pro Resolume.",
        en: "Stage projectors, curated vintage and broadcast CRT television rigs, analog video mixers, and hardware Resolume controllers.",
      },
    },
    {
      code: "RENT // 04",
      name: { cs: "KONSTRUKCE, DISTRIBUCE & RIG", en: "TRUSS, POWER & RIGGING" },
      tag: { cs: "ALUTRUSS · SILOVKA · KABELÁŽ", en: "TRUSS · POWER · CABLING" },
      desc: {
        cs: "Hliníkové konstrukce, stativy, silové rozvody, stíněné datové a DMX rozvody připravené pro rychlou stavbu v klubech i na site-specific lokacích.",
        en: "Aluminum trussing, lifts, power distribution, and shielded data/DMX looms built for fast rigging in clubs and site-specific venues.",
      },
    },
  ],
  custom: [
    {
      code: "FAB // 01",
      name: { cs: "ZAKÁZKOVÁ SVÍTIDLA & LED OBJEKTY", en: "CUSTOM FIXTURES & LED OBJECTS" },
      tag: { cs: "VLASTNÍ VÝROBA", en: "IN-HOUSE BUILD" },
      desc: {
        cs: "Navrhujeme a stavíme atypická světla, adresovatelné LED matice, světelné trubice a scénické světelné sochy přímo podle návrhu scény nebo tour.",
        en: "We design and build bespoke fixtures, addressable LED matrices, light tubes, and scenic light sculptures tailored to a specific show or tour.",
      },
    },
    {
      code: "FAB // 02",
      name: { cs: "ATYPICKÉ OVLADAČE & ROZHRANÍ", en: "BESPOKE CONTROLLERS & INTERFACES" },
      tag: { cs: "HARDWARE NA MÍRU", en: "CUSTOM HARDWARE" },
      desc: {
        cs: "Ve spolupráci s vývojovou dílnou DECØY DEVICES vyrábíme specializované pulty, DMX/CV převodníky, senzory pro interaktivní scény a zakázkovou elektroniku.",
        en: "Together with the DECØY DEVICES engineering lab, we fabricate custom control desks, DMX/CV interfaces, stage sensors, and one-off electronics.",
      },
    },
    {
      code: "FAB // 03",
      name: { cs: "SCÉNICKÉ PRVKY & EFEKTY", en: "SCENIC ELEMENTS & FX" },
      tag: { cs: "MECHANIKA & ATMOSFÉRA", en: "MECHANICS & ATMOSPHERE" },
      desc: {
        cs: "Zakázkové držáky, pohyblivé prvky, hazer/atmosférická integrace a technické adaptace pro divadelní inscenace, kluby i výstavy.",
        en: "Custom mounts, kinetic scenic elements, hazer/atmosphere integration, and technical adaptations for theatre productions, clubs, and exhibitions.",
      },
    },
  ],
  crewSummary: {
    cs: "Za každým projektem stojí špičkoví technici v oboru — světelní designéři, zvukaři, video operátoři a stage riggeři s dlouholetou praxí z festivalů, klubů i divadelních scén.",
    en: "Every production is backed by top technicians in the field — lighting designers, sound engineers, video operators, and stage riggers with deep festival, club, and theatre experience.",
  },
  specialties: [
    { cs: "LIGHT DESIGN & DMX PROGRAMMING", en: "LIGHT DESIGN & DMX PROGRAMMING" },
    { cs: "FOH / MONITOR SOUND ENGINEERING", en: "FOH / MONITOR SOUND ENGINEERING" },
    { cs: "STAGE RIGGING & SILOVÉ ROZVODY", en: "STAGE RIGGING & POWER DISTRIBUTION" },
    { cs: "VJING, VIDEO SYNCHRONIZACE & CRT", en: "VJING, VIDEO SYNC & CRT" },
    { cs: "PROTOTYPOVÁNÍ & ZAKÁZKOVÁ ELEKTRONIKA", en: "PROTOTYPING & CUSTOM ELECTRONICS" },
  ],
  events: [
    {
      code: "LIVE // 01",
      name: { cs: "DHOGH // ŽIŽKÁRNA", en: "DHOGH // ŽIŽKÁRNA" },
      desc: {
        cs: "Elektronická klubová série a festival v českobudějovické Žižkárně (od 2019). Kompletní světelný a prostorový koncept, produkce i ostré nasazení techniky.",
        en: "Electronic club series and festival at Žižkárna in České Budějovice (since 2019). Full lighting and spatial design, production, and live field operation.",
      },
      links: [
        { label: "DHOGH.COM", url: "https://dhogh.com/" },
        { label: "@DHOGHTEAM", url: "https://www.instagram.com/dhoghteam/" },
      ],
    },
    {
      code: "LIVE // 02",
      name: { cs: "SYNTHETIC SEX DRIVE", en: "SYNTHETIC SEX DRIVE" },
      desc: {
        cs: "Živá elektronika a modulární sety propojené přímo se světelným parkem a vizuální projekcí v reálném čase.",
        en: "Live electronics and modular performances wired straight into stage lighting and real-time visuals.",
      },
      links: [{ label: "@SYNTHETICSEXDRIVE", url: "https://www.instagram.com/syntheticsexdrive/" }],
    },
    {
      code: "LIVE // 03",
      name: { cs: "INSCENACE & SITE-SPECIFIC AKCE", en: "STAGE SHOWS & SITE-SPECIFIC" },
      desc: {
        cs: "Kompletní technická a vizuální realizace koncertů, klubových nocí, divadelních premiér a industriálních instalací na klíč.",
        en: "Turnkey technical and visual delivery for concerts, club nights, theatre premieres, and industrial installations.",
      },
      links: [{ label: "@TEATRO_SVJOTLO", url: "https://www.instagram.com/teatro_svjotlo/" }],
    },
  ],
};

const PEOPLE = [
  {
    name: "Vojtěch Divoký",
    role: {
      cs: "Spoluzakladatel DECØY DEVICES · zvukař",
      en: "Co-founder, DECØY DEVICES · sound engineer",
    },
    handle: "@divokyvojta",
    url: "https://www.instagram.com/divokyvojta/",
  },
  {
    name: "Ladislav Mareš",
    role: {
      cs: "Spoluzakladatel DECØY DEVICES · hardware & vývoj · Synthetic Sex Drive",
      en: "Co-founder, DECØY DEVICES · hardware & dev · Synthetic Sex Drive",
    },
    handle: "@syntheticsexdrive",
    url: "https://www.instagram.com/syntheticsexdrive/",
  },
  {
    name: "Adam Veit",
    role: {
      cs: `Zakladatel ${TS} & DHOGH · osvětlovač`,
      en: `Founder, ${TS} & DHOGH · lighting designer`,
    },
    handle: "@adam_veit",
    url: "https://www.instagram.com/adam_veit/",
  },
];

let _cachedLang = null;

function getLang() {
  if (_cachedLang) return _cachedLang;
  try {
    return localStorage.getItem("decoy_lang") || "cs";
  } catch {
    return "cs";
  }
}

function setLang(lang) {
  _cachedLang = lang;
  try {
    localStorage.setItem("decoy_lang", lang);
  } catch {
    /* ignore storage errors */
  }
}

function srcLabel(s, lang) {
  const d = I18N[lang];
  return s === "ds" ? d.src_ds : s === "tbd" ? d.src_tbd : d.src_doc;
}

function getSectionProductNav(id, divKey) {
  const p = PRODUCTS[id];
  if (!p) return null;
  const activeDiv = divKey || p.division;
  const sameDiv = Object.keys(PRODUCTS).filter((k) => {
    const prod = PRODUCTS[k];
    return prod.divisions ? prod.divisions.includes(activeDiv) : prod.division === activeDiv;
  });
  const list = sameDiv.length > 1 ? sameDiv : Object.keys(PRODUCTS);
  const index = list.indexOf(id);
  const safeIndex = index >= 0 ? index : 0;
  const prevId = list[(safeIndex - 1 + list.length) % list.length];
  const nextId = list[(safeIndex + 1) % list.length];
  return {
    list,
    index: safeIndex,
    total: list.length,
    prevId,
    nextId,
    prev: PRODUCTS[prevId],
    next: PRODUCTS[nextId],
  };
}

/* =========================================================
   KATALOGOVÁ TAXONOMIE, ZNAČKY, NOVINKY A OBCHODNÍ ROZHRANÍ
   ========================================================= */
const CATEGORIES = [
  {
    id: "audio",
    divKey: "AUD",
    code: "AUD // 01",
    name: { cs: "AUDIO", en: "AUDIO" },
    short: {
      cs: "Eurorack moduly, syntezátory, pedály, rozhraní a studiové nástroje.",
      en: "Eurorack modules, synthesizers, effects, audio interfaces, and studio tools.",
    },
    subcategories: [
      { id: "eurorack", name: { cs: "Eurorack", en: "Eurorack" } },
      { id: "synthesizers", name: { cs: "Syntezátory", en: "Synthesizers" } },
      { id: "effects-pedals", name: { cs: "Efekty & Pedály", en: "Effects & Pedals" } },
      { id: "midi-controllers", name: { cs: "MIDI kontroléry", en: "MIDI Controllers" } },
      { id: "samplers-sequencers", name: { cs: "Samplery & Sekvencery", en: "Samplers & Sequencers" } },
      { id: "audio-interfaces", name: { cs: "Audio rozhraní", en: "Audio Interfaces" } },
      { id: "studio-equipment", name: { cs: "Studiové vybavení", en: "Studio Equipment" } },
    ],
  },
  {
    id: "light",
    divKey: "LUX",
    code: "LUX // 02",
    name: { cs: "LIGHT", en: "LIGHT" },
    short: {
      cs: "Světelné kontroléry, DMX převodníky, LED technologie a příslušenství.",
      en: "Lighting controllers, DMX equipment, LED technology, stage lighting, and accessories.",
    },
    subcategories: [
      { id: "lighting-controllers", name: { cs: "Světelné kontroléry", en: "Lighting Controllers" } },
      { id: "dmx-equipment", name: { cs: "DMX technika", en: "DMX Equipment" } },
      { id: "led-technology", name: { cs: "LED technologie", en: "LED Technology" } },
      { id: "stage-lighting", name: { cs: "Pódiové osvětlení", en: "Stage Lighting" } },
      { id: "lighting-accessories", name: { cs: "Světelné příslušenství", en: "Lighting Accessories" } },
    ],
  },
  {
    id: "video",
    divKey: "VID",
    code: "VID // 03",
    name: { cs: "VIDEO", en: "VIDEO" },
    short: {
      cs: "Video syntezátory, FPGA systémy, zpracování obrazu a vizuální konzole.",
      en: "Video synthesizers, FPGA systems, video processing, and visual instruments.",
    },
    subcategories: [
      { id: "video-synthesizers", name: { cs: "Video syntezátory", en: "Video Synthesizers" } },
      { id: "video-processing", name: { cs: "Zpracování videa", en: "Video Processing" } },
      { id: "fpga-systems", name: { cs: "FPGA systémy", en: "FPGA Systems" } },
      { id: "video-equipment", name: { cs: "Video technika", en: "Video Equipment" } },
      { id: "visual-instruments", name: { cs: "Vizuální nástroje", en: "Visual Instruments" } },
    ],
  },
  {
    id: "electronics",
    divKey: "ELC",
    code: "ELC // 04",
    name: { cs: "ELECTRONICS / DIY", en: "ELECTRONICS / DIY" },
    short: {
      cs: "Vývojové desky, FPGA & embedded systémy, součástky, DIY stavebnice a nástroje.",
      en: "Development boards, FPGA & embedded, electronic components, DIY kits, and tools.",
    },
    subcategories: [
      { id: "development-boards", name: { cs: "Vývojové desky", en: "Development Boards" } },
      { id: "fpga-embedded", name: { cs: "FPGA & Embedded", en: "FPGA & Embedded" } },
      { id: "electronic-components", name: { cs: "Elektronické součástky", en: "Electronic Components" } },
      { id: "diy-kits", name: { cs: "DIY stavebnice", en: "DIY Kits" } },
      { id: "tools-accessories", name: { cs: "Nářadí & Příslušenství", en: "Tools & Accessories" } },
    ],
  },
  {
    id: "merch",
    divKey: "MRC",
    code: "MRC // 05",
    name: { cs: "MERCH", en: "MERCH" },
    short: {
      cs: "Oblečení, tašky a značkové objekty DECØY DEVICES & TEATRO\\\\\\SVJÖTLO.",
      en: "Clothing, accessories, and branded DECØY DEVICES & TEATRO\\\\\\SVJÖTLO merchandise.",
    },
    subcategories: [
      { id: "clothing", name: { cs: "Oblečení", en: "Clothing" } },
      { id: "accessories", name: { cs: "Doplňky", en: "Accessories" } },
      { id: "branded-merchandise", name: { cs: "Značkový merch", en: "Branded Merchandise" } },
    ],
  },
];

const BRANDS = [
  {
    id: "decoy-devices",
    name: "DECØY DEVICES",
    isOriginal: true,
    origin: { cs: "Česká republika · Vlastní vývoj & výroba", en: "Czech Republic · In-house R&D & manufacturing" },
    focus: {
      cs: "Modulární audio/CV/DMX nástroje, video syntezátory, zakázkový hardware a merch.",
      en: "Modular audio/CV/DMX instruments, video synthesizers, custom hardware, and merch.",
    },
  },
];

const MERCH_ITEMS = [
  {
    id: "dd-tee-01",
    code: "DD-TEE-01",
    subcategory: "clothing",
    subcategories: ["clothing", "branded-merchandise"],
    name: { cs: "TRIČKO DECØY // Ø", en: "DECØY // Ø TEE" },
    priceValue: 790,
    price: "790 Kč",
    desc: {
      cs: "Těžká černá bavlna (240 g/m²), bílý sítotisk s emblémem Ø na hrudi a servisním kódem na zádech.",
      en: "Heavyweight black cotton (240 gsm), white screenprint with the Ø emblem and service code on the back.",
    },
    svg: `<svg viewBox="0 0 120 120" width="110" height="110"><path d="M35 24 L48 20 Q60 28 72 20 L85 24 L104 42 L92 56 L82 48 L82 100 L38 100 L38 48 L28 56 L16 42 Z" fill="#0c0c0e" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="54" r="10" fill="none" stroke="#eaeae4" stroke-width="2"/><line x1="51" y1="63" x2="69" y2="45" stroke="#eaeae4" stroke-width="2"/></svg>`,
  },
  {
    id: "ts-hood-02",
    code: "TS-HOOD-02",
    subcategory: "clothing",
    subcategories: ["clothing", "branded-merchandise"],
    name: { cs: `MIKINA ${TS}`, en: `${TS} HOODIE` },
    priceValue: 1690,
    price: "1 690 Kč",
    desc: {
      cs: "Volnější střih, hazard pruhy na rukávu a reflexní stříbrný potisk na zádech.",
      en: "Relaxed fit, hazard stripes on the sleeve, and reflective silver print on the back.",
    },
    svg: `<svg viewBox="0 0 120 120" width="110" height="110"><path d="M40 22 Q60 12 80 22 L102 44 L90 58 L82 50 L82 102 L38 102 L38 50 L30 58 L18 44 Z" fill="#18181c" stroke="currentColor" stroke-width="2"/><text x="60" y="64" text-anchor="middle" fill="#eaeae4" font-family="sans-serif" font-size="11" font-weight="700" letter-spacing="2">T\\\\\\S</text></svg>`,
  },
  {
    id: "dd-tote-03",
    code: "DD-TOTE-03",
    subcategory: "accessories",
    subcategories: ["accessories", "branded-merchandise"],
    name: { cs: "PLÁTĚNKA HAZARD // PATCH", en: "HAZARD TOTE // PATCH" },
    priceValue: 420,
    price: "420 Kč",
    desc: {
      cs: "Pevná taška na kabely a moduly s 45° hazard motivem a nášivkou DECØY DEVICES.",
      en: "Sturdy bag for patch cables and modules with 45° hazard motif and DECØY DEVICES woven patch.",
    },
    svg: `<svg viewBox="0 0 120 120" width="110" height="110"><path d="M44 38 V24 Q60 14 76 24 V38" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="30" y="38" width="60" height="62" fill="#0c0c0e" stroke="currentColor" stroke-width="2"/><line x1="36" y1="86" x2="84" y2="86" stroke="#b9bec7" stroke-width="4" stroke-dasharray="6 4"/></svg>`,
  },
];

const PEDAL_CONCEPTS = [
  {
    id: "fuzz-01",
    code: "DD-PD01 // CONCEPT",
    name: "DECØY // FUZZ-01",
    tag: { cs: "ANALOGOVÝ PEDÁL", en: "ANALOG STOMPBOX" },
    desc: {
      cs: "Surové zkreslení a feedback smyčka v hliníkovém šasi s PCB předním panelem ve stylu DECØY AUDIO.",
      en: "Raw saturation and feedback loop in an aluminum enclosure with a DECØY AUDIO PCB faceplate.",
    },
  },
  {
    id: "tape-glitch",
    code: "DD-PD02 // CONCEPT",
    name: "DECØY // TAPE-GLITCH",
    tag: { cs: "GRANULÁRNÍ DELAY", en: "GRANULAR DELAY" },
    desc: {
      cs: "Pódiový pedál pro zmrazování zvuku, krátké smyčky a CV/Expression modulaci.",
      en: "Stage stompbox for sound freeze, micro-loops, and CV/Expression modulation.",
    },
  },
];

const DEFAULT_NEWS_POSTS = [
  {
    id: "retro-2026",
    division: "AUD",
    date: "2026-11-23",
    title: {
      cs: "RETRO EDICE: OPL3 FM, TRIPLE PSG, PSU 48W & DMX_PROCESSOR",
      en: "RETRO EDITION: OPL3 FM, TRIPLE PSG, PSU 48W & DMX_PROCESSOR",
    },
    body: {
      cs: "Na web přibyly čtyři nové hardwarové projekty: retro zvukové moduly OPL3 FM (Yamaha YMF262-M) a TRIPLE PSG (AY-3-8910 / YM2149F) v novém smaragdově-zlatém RETRO PCB standardu, 48W spínaný zdroj PSU EURORACK v2.0 a 20HP DMX_PROCESSOR s Ethernet LINK a USB Hostem pro FVCK_BOY.",
      en: "Four new hardware projects are live: retro sound-chip modules OPL3 FM (Yamaha YMF262-M) and TRIPLE PSG (AY-3-8910 / YM2149F) in our new emerald-and-gold RETRO PCB standard, the 48 W PSU EURORACK v2.0 supply, and the 20 HP DMX_PROCESSOR with Ethernet LINK and FVCK_BOY USB Host.",
    },
  },
  {
    id: "dhogh-1",
    division: "LUX",
    date: "2026-11-15",
    title: {
      cs: "DHOGH // SVĚTLO, ZVUK & ŽIŽKÁRNA",
      en: "DHOGH // LIGHT, SOUND & ŽIŽKÁRNA",
    },
    body: {
      cs: `Projekt DHOGH — elektronická klubová série a festival v českobudějovické Žižkárně (od roku 2019), kde se potkává současná klubová scéna s prostorovým designem, scénickým svícením a audiovizuálními zážitky. Na akcích DHOGH a ve spolupráci s ${TS} testujeme hardware DECØY DEVICES v ostrém provozu.`,
      en: `DHOGH — an electronic club series and festival at Žižkárna in České Budějovice (since 2019), bringing together contemporary club music, spatial design, stage lighting, and audiovisual experiences. At DHOGH events and with ${TS}, we field-test DECØY DEVICES hardware live.`,
    },
    links: [
      { label: "DHOGH.COM", url: "https://dhogh.com/" },
      { label: "@DHOGHTEAM", url: "https://www.instagram.com/dhoghteam/" },
      { label: "@ADAM_VEIT", url: "https://www.instagram.com/adam_veit/" },
    ],
  },
  {
    id: "ssd-1",
    division: "AUD",
    date: "2026-11-14",
    title: {
      cs: "SYNTHETIC SEX DRIVE // ŽIVÁ ELEKTRONIKA",
      en: "SYNTHETIC SEX DRIVE // LIVE ELECTRONICS",
    },
    body: {
      cs: "Projekt Synthetic Sex Drive (Ladislav Mareš) — živá elektronika, modulární syntezátory a přímé napojení na světelný a vizuální rig.",
      en: "Synthetic Sex Drive (Ladislav Mareš) — live electronics and modular synthesizers wired directly into the stage lighting and visual rig.",
    },
    links: [{ label: "@SYNTHETICSEXDRIVE", url: "https://www.instagram.com/syntheticsexdrive/" }],
  },
  {
    id: "lux-1",
    division: "LUX",
    date: "2026-11-12",
    title: {
      cs: "Propojení Patchbay a DMX_out jedním kabelem",
      en: "Linking Patchbay and DMX_out with a single cable",
    },
    body: {
      cs: "Světla na rampě reagují na LFO a CUE_FRAMES z moduláru okamžitě. Žádné zamotané svazky kabelů, jen jeden stíněný RJ45 z Patchbay do hlavního DMX_out.",
      en: "Truss fixtures react to LFOs and CUE_FRAMES from the modular immediately. No tangled cable looms—just one shielded RJ45 from Patchbay into the main DMX_out.",
    },
  },
  {
    id: "aud-1",
    division: "AUD",
    date: "2026-11-10",
    title: {
      cs: "Testování THE IN a THE OUT na zkoušce",
      en: "Testing THE IN and THE OUT in rehearsal",
    },
    body: {
      cs: "První ostrý test kompletní audio cesty z mikrofonu přímo do moduláru a zpět do PA přes symetrické XLR. Interní klik v THE OUT drží tempo bez jediného výpadku.",
      en: "First live test of the full audio path from mic into the modular and back to the PA over balanced XLR. The internal click in THE OUT holds tempo without a hitch.",
    },
  },
];

const PRODUCT_CATALOG_META = {
  "the-in": {
    category: "audio",
    categories: ["audio"],
    subcategory: "audio-interfaces",
    subcategories: ["eurorack", "audio-interfaces"],
    availability: "prototype",
    featured: true,
    isNew: false,
  },
  "the-out": {
    category: "audio",
    categories: ["audio"],
    subcategory: "audio-interfaces",
    subcategories: ["eurorack", "audio-interfaces", "studio-equipment"],
    availability: "prototype",
    featured: true,
    isNew: false,
  },
  "elements-v04": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "dmx-out": {
    category: "light",
    categories: ["light"],
    subcategory: "dmx-equipment",
    subcategories: ["dmx-equipment", "lighting-controllers", "stage-lighting"],
    availability: "prototype",
    featured: true,
    isNew: false,
  },
  "patchbay-8ch": {
    category: "light",
    categories: ["light"],
    subcategory: "lighting-accessories",
    subcategories: ["lighting-accessories", "dmx-equipment"],
    availability: "prototype",
    featured: false,
    isNew: false,
  },
  "patchbay-16ch": {
    category: "light",
    categories: ["light"],
    subcategory: "lighting-accessories",
    subcategories: ["lighting-accessories", "dmx-equipment"],
    availability: "in_development",
    featured: false,
    isNew: true,
  },
  "lux-core": {
    category: "light",
    categories: ["light"],
    subcategory: "lighting-controllers",
    subcategories: ["lighting-controllers", "dmx-equipment", "stage-lighting"],
    availability: "concept",
    featured: false,
    isNew: false,
  },
  "cue-frames": {
    category: "light",
    categories: ["light", "audio"],
    subcategory: "lighting-controllers",
    subcategories: ["lighting-controllers", "samplers-sequencers", "eurorack"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "cube-seq": {
    category: "audio",
    categories: ["audio"],
    subcategory: "samplers-sequencers",
    subcategories: ["eurorack", "samplers-sequencers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  monobox: {
    category: "audio",
    categories: ["audio"],
    subcategory: "studio-equipment",
    subcategories: ["eurorack", "studio-equipment"],
    availability: "in_development",
    featured: false,
    isNew: true,
  },
  "fvck-girl": {
    category: "video",
    categories: ["video", "electronics"],
    subcategory: "video-synthesizers",
    subcategories: ["video-synthesizers", "fpga-systems", "visual-instruments", "fpga-embedded"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "fvck-boy": {
    category: "video",
    categories: ["video", "audio", "light"],
    subcategory: "visual-instruments",
    subcategories: ["visual-instruments", "video-processing", "midi-controllers", "lighting-controllers", "samplers-sequencers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "decoy-grid": {
    category: "video",
    categories: ["video", "audio", "light"],
    subcategory: "midi-controllers",
    subcategories: ["midi-controllers", "visual-instruments", "lighting-controllers", "desktop"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "opl3-fm": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "triple-psg": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers", "midi-controllers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "dmx-processor": {
    category: "light",
    categories: ["light"],
    subcategory: "lighting-controllers",
    subcategories: ["lighting-controllers", "dmx-equipment", "stage-lighting"],
    availability: "in_development",
    featured: true,
    isNew: true,
  },
  "twin-peaks": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "braids-v50": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "bass-drum": {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  clouds: {
    category: "audio",
    categories: ["audio"],
    subcategory: "effects-pedals",
    subcategories: ["eurorack", "effects-pedals"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  rings: {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  warps: {
    category: "audio",
    categories: ["audio"],
    subcategory: "effects-pedals",
    subcategories: ["eurorack", "effects-pedals"],
    availability: "prototype",
    featured: false,
    isNew: true,
  },
  "trigger-sequencer": {
    category: "audio",
    categories: ["audio"],
    subcategory: "samplers-sequencers",
    subcategories: ["eurorack", "samplers-sequencers"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "vca-1": {
    category: "audio",
    categories: ["audio"],
    subcategory: "studio-equipment",
    subcategories: ["eurorack", "studio-equipment"],
    availability: "prototype",
    featured: false,
    isNew: true,
  },
  ssg: {
    category: "audio",
    categories: ["audio"],
    subcategory: "synthesizers",
    subcategories: ["eurorack", "synthesizers"],
    availability: "prototype",
    featured: false,
    isNew: true,
  },
  "deck-3000": {
    category: "audio",
    categories: ["audio"],
    subcategory: "samplers-sequencers",
    subcategories: ["eurorack", "samplers-sequencers", "studio-equipment"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "mix-900": {
    category: "audio",
    categories: ["audio"],
    subcategory: "studio-equipment",
    subcategories: ["eurorack", "studio-equipment", "audio-interfaces"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
  "mix-450": {
    category: "audio",
    categories: ["audio"],
    subcategory: "studio-equipment",
    subcategories: ["eurorack", "studio-equipment", "audio-interfaces"],
    availability: "prototype",
    featured: true,
    isNew: true,
  },
};

function extractDiagrams(prod) {
  const list = [];
  const seen = new Set();
  const pushItem = (src, cap) => {
    if (!src || seen.has(src)) return;
    if (src.includes("diagrams/") || src.endsWith(".svg")) {
      seen.add(src);
      list.push({ src, cap });
    }
  };
  (prod.gallery || []).forEach((g) => pushItem(g.src, g.cap));
  if (prod.galleryByDiv) {
    Object.values(prod.galleryByDiv).forEach((arr) => arr.forEach((g) => pushItem(g.src, g.cap)));
  }
  if (prod.longMedia) {
    Object.values(prod.longMedia).forEach((m) => {
      if (m.src) pushItem(m.src, m.cap);
      if (m.srcByDiv) Object.values(m.srcByDiv).forEach((s) => pushItem(s, m.cap));
    });
  }
  return list;
}

const CATALOG_ITEMS = (() => {
  const items = [];
  Object.entries(PRODUCTS).forEach(([id, p], idx) => {
    const meta = PRODUCT_CATALOG_META[id] || {};
    p.id = id;
    p.kind = "hardware";
    p.brand = p.brand || "DECØY DEVICES";
    p.brandId = p.brandId || "decoy-devices";
    p.isOriginal = p.isOriginal !== undefined ? p.isOriginal : true;
    p.sku = p.sku || p.serial;
    p.price = p.price !== undefined ? p.price : null;
    p.currency = p.currency || "CZK";
    p.category = meta.category || (p.division === "LUX" ? "light" : p.division === "VID" ? "video" : "audio");
    p.categories = meta.categories || [p.category];
    p.subcategory = meta.subcategory || "eurorack";
    p.subcategories = meta.subcategories || [p.subcategory];
    p.availability = meta.availability || "prototype";
    p.warranty = p.warranty || null;
    p.manuals = extractDiagrams(p);
    p.featured = Boolean(meta.featured);
    p.isNew = Boolean(meta.isNew);
    p.sortOrder = idx;
    items.push(p);
  });

  PEDAL_CONCEPTS.forEach((pc, idx) => {
    items.push({
      id: pc.id,
      kind: "concept",
      division: "AUD",
      category: "audio",
      categories: ["audio"],
      subcategory: "effects-pedals",
      subcategories: ["effects-pedals"],
      name: pc.name,
      hp: "STOMPBOX",
      serial: pc.code,
      sku: pc.code,
      brand: "DECØY DEVICES",
      brandId: "decoy-devices",
      isOriginal: true,
      price: null,
      currency: "CZK",
      availability: "concept",
      status: pc.tag,
      tagline: pc.tag,
      short: pc.desc,
      long: { cs: [pc.desc.cs], en: [pc.desc.en] },
      useCases: [],
      controls: { cs: [], en: [] },
      specs: [],
      gallery: [],
      manuals: [],
      warranty: null,
      related: ["the-in", "the-out"],
      featured: false,
      isNew: false,
      sortOrder: 100 + idx,
    });
  });

  MERCH_ITEMS.forEach((m, idx) => {
    items.push({
      id: m.id,
      kind: "merch",
      division: "MRC",
      category: "merch",
      categories: ["merch"],
      subcategory: m.subcategory,
      subcategories: m.subcategories,
      name: m.name,
      hp: "MERCH",
      serial: m.code,
      sku: m.code,
      brand: "DECØY DEVICES",
      brandId: "decoy-devices",
      isOriginal: true,
      price: m.priceValue,
      priceFormatted: m.price,
      currency: "CZK",
      availability: "on_order",
      status: { cs: "Merch / Zakázkový tisk", en: "Merch / Batch production" },
      tagline: { cs: "Oficiální merch DECØY DEVICES & TEATRO\\\\\\SVJÖTLO", en: "Official DECØY DEVICES & TEATRO\\\\\\SVJÖTLO merch" },
      short: m.desc,
      long: { cs: [m.desc.cs], en: [m.desc.en] },
      useCases: [],
      controls: { cs: [], en: [] },
      specs: [
        S("Kód položky", "Item SKU", m.code, "doc", true),
        S("Cena", "Price", m.price, "doc", true),
      ],
      svg: m.svg,
      gallery: [],
      manuals: [],
      warranty: null,
      related: [],
      featured: false,
      isNew: false,
      sortOrder: 200 + idx,
    });
  });

  return items;
})();

const TEATRO_HARDWARE = {
  "3d-cube": {
    id: "3d-cube",
    kind: "hardware",
    brandScope: "teatro",
    brand: TS,
    brandId: "teatro-svjotlo",
    isOriginal: true,
    division: "LUX",
    tab: "hardware",
    name: "3D CUBE",
    hp: "266 × 98 mm PCB",
    serial: "TS-LX01 // 8CH.WS2812B.DMX",
    sku: "TS-LX01",
    price: null,
    currency: "CZK",
    availability: "prototype",
    status: { cs: "Schéma + PCB + BOM + výroba", en: "Schematic + PCB + BOM + fabrication" },
    image: "assets/products/3d-cube/preview.png?v=20261130r21",
    tagline: {
      cs: "8kanálový DMX / Art-Net / sACN řadič digitálních LED na W6100-EVB-Pico2.",
      en: "8-channel DMX / Art-Net / sACN addressable LED controller on W6100-EVB-Pico2.",
    },
    short: {
      cs: "8kanálový řadič adresovatelných LED pásků (WS2812B / WS2815) s oddělenými 5V budiči 74AHCT125, jištěnými XLR3 výstupy (MINI pojistky) a pocínovatelnou silovou sběrnicí 5 V / 12 V.",
      en: "8-channel addressable LED strip controller (WS2812B / WS2815) with isolated 5 V 74AHCT125 line drivers, MINI-fused XLR3 outputs, and tinnable 5 V / 12 V power busbars.",
    },
    long: {
      cs: [
        "3D CUBE je 8kanálový DMX / Art-Net / sACN řadič digitálních LED pásků (WS2812B / WS2815) navržený přímo pro scénické světelné instalace a prostorové LED objekty divize TEATRO\\\\\\SVJÖTLO. Srdcem desky je modul WIZnet W6100-EVB-Pico2 (RP2350 + W6100 Ethernet, USB-C), který přes GPIO2–GPIO9 budí osm samostatných datových větví.",
        "Každý kanál je oddělen 5V logickým budičem SN74AHCT125D, sériovým tlumicím odporem 100 Ω a ESD ochranou PESD5V0S1BB před úhlovým konektorem Neutrik NC3FAAH (XLR3). Kladná větev V_LED (5 V nebo 12 V přes XT60PW-M či kabelová oka M5) je na každém kanálu samostatně jištěna automobilovou nožovou pojistkou typu MINI v držáku Keystone 3568 a chráněna TVS diodou SMBJ15CA.",
        "Logika běží vždy na 5 V díky voliči JP1 (1–2 přímý bypass při 5 V; 2–3 přes LDO AMS1117-5.0 při 12 V) a Schottky diodě SS34 do VSYS. Dvouvrstvé 1oz PCB (266 × 98 mm) má na spodní straně souvisle odkryté silnoproudé sběrnice V_LED a GND připravené pro domácí pocínování nebo připájení měděného drátu 1,5–2,5 mm² při proudech nad 20–30 A.",
      ],
      en: [
        "3D CUBE is an 8-channel DMX / Art-Net / sACN controller for addressable LED strips (WS2812B / WS2815) engineered for TEATRO\\\\\\SVJÖTLO stage lighting and 3D pixel installations. Powered by a WIZnet W6100-EVB-Pico2 (RP2350 + W6100 Ethernet, USB-C), GPIO2–GPIO9 drive eight independent output channels.",
        "Each channel passes through a 5 V SN74AHCT125D buffer, a 100 Ω series damping resistor, and a PESD5V0S1BB ESD clamp into a horizontal Neutrik NC3FAAH XLR3 connector. The V_LED rail (5 V or 12 V via XT60PW-M or M5 ring lugs, SMBJ15CA TVS-protected) is individually fused per channel with a MINI blade fuse in a Keystone 3568 holder.",
        "Logic always runs at 5 V via jumper JP1 (1–2 direct bypass for 5 V strips; 2–3 through the AMS1117-5.0 LDO for 12 V strips) and an SS34 Schottky diode into Pico VSYS. The 2-layer 1 oz PCB (266 × 98 mm) exposes continuous bottom-side V_LED and GND busbars for heavy solder tinning or copper wire reinforcement above 20–30 A.",
      ],
    },
    useCases: [
      {
        t: { cs: "3D LED kostky a scénické objekty", en: "3D LED cubes & scenic objects" },
        d: {
          cs: "Osm samostatně jištěných XLR3 větví dovoluje čisté hvězdicové rozvedení dat i napájení po celé prostorové konstrukci.",
          en: "Eight individually fused XLR3 outputs allow clean star wiring of both data and power across volumetric stage structures.",
        },
      },
      {
        t: { cs: "Art-Net / sACN pixel mapping", en: "Art-Net / sACN pixel mapping" },
        d: {
          cs: "Hardwarový Ethernet W6100 na RP2350 přijímá DMX přes síť z Resolume, TouchDesigneru či světelného pultu s nízkou latencí.",
          en: "W6100 hardware Ethernet on RP2350 receives DMX over Ethernet from Resolume, TouchDesigner, or lighting consoles at low latency.",
        },
      },
      {
        t: { cs: "5 V i 12 V LED instalace", en: "5 V and 12 V LED installations" },
        d: {
          cs: "Jumper JP1 přepíná mezi přímým 5V bypassem a LDO AMS1117-5.0 pro 12V pásky (WS2815), bez potřeby externího USB zdroje.",
          en: "Jumper JP1 switches between direct 5 V bypass and the AMS1117-5.0 LDO for 12 V strips (WS2815) with no external USB supply needed.",
        },
      },
      {
        t: { cs: "Koncertní a klubové nasazení", en: "Touring & club reliability" },
        d: {
          cs: "Značkové XLR3 Neutrik, dostupné autopojistky MINI, 7× 470 µF elektrolyty mezi kanály a XT60 + M5 silové svorky.",
          en: "Rugged Neutrik XLR3 jacks, automotive MINI blade fuses, 7× 470 µF inter-channel bulk caps, and XT60 + M5 power lugs.",
        },
      },
    ],
    controls: {
      cs: [
        "J1–J8 — 8× XLR3 výstup (Pin 1: GND, Pin 2: jištěné V_LED, Pin 3: 5V DATA)",
        "F1–F8 — 8× držák pojistky MINI (Keystone 3568, standardně 5 A, až 10–15 A)",
        "J11 — XT60PW-M úhlový silový vstup (V_LED 5 V / 12 V, max. 15 V)",
        "J9 / J10 — silová kabelová oka M5 (V_LED + / GND)",
        "JP1 — 3pinový volič napájení logiky (1–2: 5 V bypass | 2–3: 12 V přes AMS1117-5.0)",
        "A1 — modul WIZnet W6100-EVB-Pico2 (RJ45 Ethernet + USB-C pro firmware)",
        "D11 — zelená LED indikace přítomnosti napětí +5 V",
      ],
      en: [
        "J1–J8 — 8× XLR3 outputs (Pin 1: GND, Pin 2: fused V_LED, Pin 3: 5 V DATA)",
        "F1–F8 — 8× MINI blade fuse holders (Keystone 3568, 5 A default, up to 10–15 A)",
        "J11 — XT60PW-M horizontal power input (V_LED 5 V / 12 V, 15 V max)",
        "J9 / J10 — M5 power lug pads (V_LED + / GND)",
        "JP1 — 3-pin logic power selector (1–2: 5 V bypass | 2–3: 12 V via AMS1117-5.0)",
        "A1 — WIZnet W6100-EVB-Pico2 module (RJ45 Ethernet + USB-C firmware port)",
        "D11 — green +5 V power indicator LED",
      ],
    },
    specs: [
      S("Rozměry a vrstvy PCB", "PCB size & stackup", { cs: "266 × 98 mm, 2 vrstvy (F.Cu / B.Cu), 1 oz (35 µm)", en: "266 × 98 mm, 2-layer (F.Cu / B.Cu), 1 oz (35 µm)" }, "doc", true),
      S("Řídicí modul (A1)", "Controller module (A1)", "WIZnet W6100-EVB-Pico2 (RP2350 + W6100 Ethernet, USB-C)", "doc", true),
      S("Počet kanálů", "Output channels", { cs: "8× WS2812B / WS2815 (GPIO2–GPIO9)", en: "8× WS2812B / WS2815 (GPIO2–GPIO9)" }, "doc", true),
      S("Výstupní konektory", "Output connectors", "8× Neutrik NC3FAAH (XLR3, Pin 1 GND / Pin 2 V_LED / Pin 3 DATA)", "doc", true),
      S("Budiče dat & ochrana", "Line drivers & ESD", "2× SN74AHCT125D (5 V), 8× 100 Ω, 8× PESD5V0S1BB", "doc", true),
      S("Napájení LED (V_LED)", "LED supply (V_LED)", { cs: "5 V nebo 12 V (max. 15 V, TVS SMBJ15CA)", en: "5 V or 12 V (15 V max, TVS SMBJ15CA)" }, "doc", true),
      S("Silový vstup", "Power input", { cs: "XT60PW-M (J11) nebo M5 kabelová oka (J9 +, J10 GND)", en: "XT60PW-M (J11) or M5 ring lugs (J9 +, J10 GND)" }, "doc"),
      S("Jištění kanálů", "Per-channel fusing", { cs: "8× pojistka MINI 5 A (Keystone 3568, až 10–15 A)", en: "8× 5 A MINI blade fuse (Keystone 3568, up to 10–15 A)" }, "doc", true),
      S("Napájení logiky", "Logic power", { cs: "JP1 (1–2: 5 V bypass / 2–3: 12 V → AMS1117-5.0) + SS34", en: "JP1 (1–2: 5 V bypass / 2–3: 12 V → AMS1117-5.0) + SS34" }, "doc"),
      S("Filtrace sběrnice", "Bus filtering", "7× 470 µF / 25 V Low-ESR + 10 µF / 22 µF / 100 nF SMD", "doc"),
      S("Uchycení", "Mounting", "4× M3 (H1–H4, Ø 3,2 mm)", "doc"),
      S("Odhad ceny BOM + PCB", "Est. BOM + PCB cost", { cs: "1 145 Kč / ks (5 ks) · 782 Kč / ks (50 ks) bez DPH", en: "1,145 CZK / pc (5 pcs) · 782 CZK / pc (50 pcs) excl. VAT" }, "doc"),
    ],
    gallery: [
      { src: "assets/products/3d-cube/preview.png?v=20261130r21", cap: { cs: "3D perspektivní render osazeného PCB", en: "3D perspective render of assembled PCB" } },
      { src: "assets/products/3d-cube/pcb_3d_top.png?v=20261130r21", cap: { cs: "3D pohled shora — rozložení kanálů J1–J8", en: "3D top view — J1–J8 channel layout" } },
      { src: "assets/products/3d-cube/pcb_3d_front.png?v=20261130r21", cap: { cs: "3D čelní pohled na pojistky, kondenzátory a Pico2", en: "3D front angle — fuseholders, bulk caps & Pico2" } },
      { src: "assets/products/3d-cube/pcb_3d_back.png?v=20261130r21", cap: { cs: "3D spodní strana — odkryté sběrnice V_LED a GND pro pocínování", en: "3D bottom view — exposed V_LED & GND tinning busbars" } },
      { src: "assets/products/3d-cube/pcb_layout_top.svg", cap: { cs: "2D layout PCB — horní strana (F.Cu / F.Silkscreen)", en: "2D PCB layout — top side (F.Cu / F.Silkscreen)" } },
      { src: "assets/products/3d-cube/pcb_layout_bottom.svg", cap: { cs: "2D layout PCB — spodní strana (B.Cu / B.Silkscreen)", en: "2D PCB layout — bottom side (B.Cu / B.Silkscreen)" } },
    ],
    related: [],
    warranty: {
      cs: "Zakázkový hardware divize TEATRO\\\\\\SVJÖTLO. Technická podpora, úpravy firmware pro RP2350/W6100 a kusová výroba probíhají přímo přes tým TEATRO\\\\\\SVJÖTLO.",
      en: "Custom hardware by TEATRO\\\\\\SVJÖTLO. Technical support, RP2350/W6100 firmware customization, and small-batch builds are handled directly by the TEATRO\\\\\\SVJÖTLO team.",
    },
    readme: "# Teatro Svjotlo — 3D Cube (8× WS2812B LED Controller)\n\n8kanálový DMX/Art-Net/sACN řadič digitálních LED pásků (`WS2812B` / `WS2815`) postavený na **WIZnet W6100-EVB-Pico2** s oddělenými budiči 5 V (`74AHCT125`), jištěnými XLR3 výstupy a 2vrstvým 1oz PCB navrženým pro domácí pocínování silnoproudých sběrnic.\n\n---\n\n## 1. Základní parametry desky\n- **Rozměry PCB**: `266 × 98 mm`, 2 vrstvy (`F.Cu` / `B.Cu`), standardní `1 oz` měď (`35 µm`).\n- **Uchycení**: 4× montážní otvor `M3` (`H1`–`H4`, `3,2 mm`).\n- **Řídicí modul (`A1`)**: **WIZnet W6100-EVB-Pico2** (`RP2350` + `W6100` Ethernet, `80 × 21 mm`, USB-C).\n- **Napájení LED (`V_LED`)**: `5 V` nebo `12 V` (max. `15 V` podle TVS `SMBJ15CA`) přes konektor `XT60PW-M` (`J11`) nebo kabelová oka `M5` (`J9` `+`, `J10` `GND`).\n\n---\n\n## 2. Pojistky a použitá pouzdra (držáky pojistek)\n\nNa každém z 8 výstupních kanálů (`F1`–`F8`) je samostatná **automobilová nožová pojistka typu MINI (ATM / APM)**:\n\n- **KiCad footprint**: `Fuse:Fuseholder_Blade_Mini_Keystone_3568`\n- **Doporučený držák**: **Keystone 3568** (PCB THT klips / držák pro MINI autopojistky)\n- **Rozměry footprintu**: 4 pájecí otvory ve 2 řadách, rozteč pinů `9,92 × 3,40 mm`, vrtání otvorů `Ø 1,78 mm`\n- **Hodnota pojistky**: `5 A` (standardní **MINI / ATM** autopojistka; lze osadit i nižší nebo vyšší hodnotu do `10–15 A` podle kabeláže a XLR konektorů)\n- **Zapojení**: jištěna je vždy kladná větev `V_LED` směřující na pin 2 příslušného XLR3 konektoru (`J1`–`J8`).\n\n---\n\n## 3. Volič napájení logiky (`JP1`) a LDO `AMS1117-5.0`\n\nLogická část desky (`74AHCT125` + `VSYS` modulu `W6100-EVB-Pico2`) běží vždy na `5 V`. O napájení Pica se stará hlavní deska přes Schottky diodu `D1` (`SS34`) na pin 39 (`VSYS`), takže po připojení hlavního zdroje není potřeba USB napájení a zároveň je Pico chráněno při současném zapojení USB-C kabelu.\n\n| Poloha jumperu `JP1` | Zdroj napájení (`V_LED`) | Způsob napájení `5V` sběrnice |\n| :--- | :--- | :--- |\n| **Propojka `1–2`** | **`5 V`** LED pásky / světla | Přímý bypass z `V_LED` bez úbytku napětí na LDO |\n| **Propojka `2–3`** | **`12 V`** LED pásky / světla | Přes lineární LDO regulátor `U3` (**`AMS1117-5.0`** v `SOT-223`) |\n\n> [!CAUTION]\n> Při napájení z **`12 V`** musí být jumper **`JP1` v poloze `2–3`**. Osazení propojky na `1–2` při 12V vstupu pustí `12 V` přímo do obvodů `74AHCT125` a `VSYS` Pica!\n\nPro lepší odvod tepla z `AMS1117-5.0` (`U3`) je k prostřednímu vývodu / chladicí plošce (`Tab`, pin 2) připojena samostatná měděná chladicí plocha na horní vrstvě (`F.Cu`).\n\n---\n\n## 4. Mapování GPIO a výstupů XLR3\n\n### W6100-EVB-Pico2 (`A1`)\n- **Interně obsazeno W6100 Ethernetem**: `GPIO16` (MISO), `GPIO17` (CSn), `GPIO18` (SCLK), `GPIO19` (MOSI), `GPIO20` (RSTn), `GPIO21` (INTn) — na PCB ponechány nezapojené (`NC`).\n- **8× WS2812B výstup**:\n  - `CH1` → `GPIO2` (`A1` pin 4) → `U1` (`74AHCT125`) → `R1` (`100R`) → `J1`\n  - `CH2` → `GPIO3` (`A1` pin 5) → `U1` (`74AHCT125`) → `R2` (`100R`) → `J2`\n  - `CH3` → `GPIO4` (`A1` pin 6) → `U1` (`74AHCT125`) → `R3` (`100R`) → `J3`\n  - `CH4` → `GPIO5` (`A1` pin 7) → `U1` (`74AHCT125`) → `R4` (`100R`) → `J4`\n  - `CH5` → `GPIO6` (`A1` pin 9) → `U2` (`74AHCT125`) → `R5` (`100R`) → `J5`\n  - `CH6` → `GPIO7` (`A1` pin 10) → `U2` (`74AHCT125`) → `R6` (`100R`) → `J6`\n  - `CH7` → `GPIO8` (`A1` pin 11) → `U2` (`74AHCT125`) → `R7` (`100R`) → `J7`\n  - `CH8` → `GPIO9` (`A1` pin 12) → `U2` (`74AHCT125`) → `R8` (`100R`) → `J8`\n\n### Zapojení konektorů XLR3 (`J1`–`J8`)\n- **Pin 1**: `GND`\n- **Pin 2**: `V_LED` (jištěno přes `F1`–`F8`)\n- **Pin 3**: `DATA` (5V úroveň z `74AHCT125` přes `100R` odpor + ESD ochrana `PESD5V0S1BB`)\n\n---\n\n## 5. Domácí pocínování silnoproudých cest\n\nAby deska zvládla vysoké proudy i na levné 2vrstvé `1 oz` výrobě:\n- **`V_LED` sběrnice** je na spodní straně (`B.Mask`, vpravo i `F.Mask`) souvisle odkrytá od `XT60` (`J11` pin 2) přes `M5` oko (`J9`), po pravém okraji nahoru za řadu konektorů `XLR3` (`J1`–`J8`) a odbočkami přímo až na piny pojistek `F1`–`F8` a dále na piny 2 XLR konektorů.\n- **`GND` sběrnice** je souvisle odkrytá (`B.Mask`) od `XT60` (`J11` pin 1) přes `M5` oko (`J10`) vodorovně pod pojistkami napříč všemi 8 kanály. Signálové spoje pod ní mají souvislou zemní plochu (`GND`), kterou napájení nikde nepřetíná.\n- **Tip pro osazení**: Odkryté cesty pocínuj hrubší vrstvou pájky, případně při proudech nad `20–30 A` podél odkryté mědi připájej odizolovaný měděný drát (`1,5–2,5 mm²`).\n\n---\n\n## 6. Přehled součástek (BOM a KiCad pouzdra)\n\n| Ref. | Počet | Hodnota / Popis | KiCad Footprint / Pouzdro |\n| :--- | :---: | :--- | :--- |\n| `A1` | 1 | `W6100-EVB-Pico2` | `Module:RaspberryPi_Pico_Common_THT` |\n| `U1`, `U2` | 2 | `SN74AHCT125D` (4kanálový 5V buffer) | `Package_SO:SOIC-14_3.9x8.7mm_P1.27mm` |\n| `U3` | 1 | `AMS1117-5.0` (5V LDO regulátor) | `Package_TO_SOT_SMD:SOT-223-3_TabPin2` |\n| `J1`–`J8` | 8 | `XLR3` (úhlový PCB konektor) | `Connector_Audio:Jack_XLR_Neutrik_NC3FAAH_Horizontal` |\n| `J9`, `J10` | 2 | `V_LED` / `GND` silové oko `M5` | `MountingHole:MountingHole_5.3mm_M5_Pad_Via` |\n| `J11` | 1 | `XT60PW-M` (úhlový silový vstup) | `Connector_AMASS:AMASS_XT60PW-M_1x02_P7.20mm_Horizontal` |\n| `JP1` | 1 | `PWR_SEL_5V_12V` (pinová lišta 1×3) | `Connector_PinHeader_2.54mm:PinHeader_1x03_P2.54mm_Vertical` |\n| `F1`–`F8` | 8 | Držák pojistky `5A MINI` (Keystone 3568) | `Fuse:Fuseholder_Blade_Mini_Keystone_3568` |\n| `D1` | 1 | `SS34` (Schottky dioda pro `VSYS`) | `Diode_SMD:D_SMA` |\n| `D2`–`D9` | 8 | `PESD5V0S1BB` (ESD ochrana dat) | `Diode_SMD:D_SOD-323` |\n| `D10` | 1 | `SMBJ15CA` (TVS přepěťová ochrana `V_LED`) | `Diode_SMD:D_SMB` |\n| `D11` | 1 | `PWR_5V_GRN` (zelená LED indikace `+5V`) | `LED_SMD:LED_0805_2012Metric` |\n| `R1`–`R8` | 8 | `100R` (sériový odpor na datech) | `Resistor_SMD:R_0805_2012Metric` |\n| `R9` | 1 | `1k` (předřadný odpor pro LED `D11`) | `Resistor_SMD:R_0805_2012Metric` |\n| `C1`, `C2`, `C16` | 3 | `100nF 16V` (blokování IC a `VSYS`) | `Capacitor_SMD:C_0805_2012Metric` |\n| `C3`–`C9` | 7 | `470uF 25V` (elektrolyt mezi kanály) | `Capacitor_THT:CP_Radial_D8.0mm_P3.50mm` |\n| `C10`, `C11` | 2 | `10uF 35V` (filtrace `V_LED` / vstup LDO) | `Capacitor_SMD:C_0805_2012Metric` |\n| `C12` | 1 | `22uF 16V` (výstupní kondenzátor pro stabilitu `AMS1117`) | `Capacitor_SMD:C_0805_2012Metric` |\n| `C13`, `C15` | 2 | `10uF 16V` (filtrace `+5V` a `PICO_VSYS`) | `Capacitor_SMD:C_0805_2012Metric` |\n| `H1`–`H4` | 4 | Montážní otvory `M3` | `MountingHole:MountingHole_3.2mm_M3_ISO7380` |\n\n---\n\n## 7. Odhad výrobní ceny za 1 ks (5 ks vs. 50 ks)\n\nOrientační ceny v **Kč bez DPH** (přepočet ~23 Kč/USD, ~25 Kč/EUR) při kombinaci výroby holého 2vrstvého 1oz PCB (`266 × 98 mm`) u **JLCPCB** a nákupu značkových komponent (`Neutrik`, `Keystone`, `TI`, `Panasonic`) přes **WIZnet EU / RPishop / Mouser / TME**. Nezahrnuje vlastní práci / osazení (PCBA), krabičku a hlavní napájecí zdroj.\n\n| Položka | Počet / deska | Cena / ks při **5 ks** | Cena / ks při **50 ks** |\n| :--- | :---: | :---: | :---: |\n| Holé 2vrstvé PCB 1oz (`266 × 98 mm`, JLCPCB) | 1 ks | 101 Kč | 44 Kč |\n| `A1` – `W6100-EVB-Pico2` | 1 ks | 272 Kč | 245 Kč |\n| `J1`–`J8` – `Neutrik NC3FAAH` (`XLR3`) | 8 ks | 280 Kč *(35 Kč/ks)* | 224 Kč *(28 Kč/ks)* |\n| `F1`–`F8` – Držák pojistky `Keystone 3568` (`MINI`) | 8 ks | 168 Kč *(21 Kč/ks)* | 132 Kč *(16,5 Kč/ks)* |\n| Pojistky `5A MINI` (ATM autopojistka) | 8 ks | 32 Kč *(4 Kč/ks)* | 16 Kč *(2 Kč/ks)* |\n| `C3`–`C9` – `470 µF / 25 V` Low-ESR (`Ø 8 mm`) | 7 ks | 63 Kč *(9 Kč/ks)* | 35 Kč *(5 Kč/ks)* |\n| `J11` – `AMASS XT60PW-M` | 1 ks | 16 Kč | 12 Kč |\n| `U1`, `U2` – `SN74AHCT125D` (`SOIC-14`) | 2 ks | 24 Kč *(12 Kč/ks)* | 14 Kč *(7 Kč/ks)* |\n| `U3` – `AMS1117-5.0` (`SOT-223`) | 1 ks | 6 Kč | 3 Kč |\n| Diody (`D1` `SS34`, `D10` `SMBJ15CA`, `D2`–`D9` ESD, `D11` LED) | 11 ks | 38 Kč | 19 Kč |\n| Ostatní pasiva & lišty (`R1`–`R9`, SMD `C`, `JP1`, 2×20p lišta) | sada | 35 Kč | 16 Kč |\n| **Mezisoučet materiál + PCB (bez DPH)** | | **1 035 Kč** | **760 Kč** |\n| Doprava (JLCPCB + distributoři, rozpočítáno na 1 ks) | | 110 Kč | 22 Kč |\n| **Celkem za 1 ks (bez DPH)** | | **1 145 Kč** *(~46 €)* | **782 Kč** *(~31 €)* |\n| **Celkem za 1 ks (vč. 21 % DPH)** | | **1 385 Kč** | **946 Kč** |\n| **Celková investice za sérii (bez DPH / s DPH)** | | **5 725 Kč / 6 927 Kč** | **39 100 Kč / 47 311 Kč** |\n\n- **Kde vzniká největší část ceny**: naprostou většinu ceny desky tvoří samotné konektory **`8× XLR3 (Neutrik NC3FAAH)`** a řídicí modul **`W6100-EVB-Pico2`** (dohromady přes ~55–60 % ceny materiálu při 5–50 ks). Držáky pojistek `Keystone 3568` jsou oproti tomu levnou položkou (navíc s levnými alternativami z LCSC), stejně jako zbývající logika a pasiva.\n- **Možná úspora u větší série**: u XLR konektorů se vyplatí zůstat u `Neutriku` kvůli mechanické výdrži; případná úspora u 50 ks je spíše v neznačkových pojistkových klipech či elektrolytech z LCSC (~100–150 Kč/ks navíc).\n",
  },
};
Object.values(TEATRO_HARDWARE).forEach((item) => {
  item.manuals = extractDiagrams(item);
});

const CATALOG_MAP = new Map();

function rebuildCatalogIndex() {
  CATALOG_MAP.clear();
  for (const item of CATALOG_ITEMS) {
    CATALOG_MAP.set(item.id, item);
  }
}

rebuildCatalogIndex();

function getCatalogItem(id) {
  return CATALOG_MAP.get(id) || TEATRO_HARDWARE[id] || null;
}

function itemDisplayName(item, lang = getLang()) {
  if (!item) return "";
  return typeof item.name === "string" ? item.name : item.name[lang] || item.name.cs;
}

const DECOY_STORE = (() => {
  const STORAGE_KEY = "decoy_store_cart_v1";

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore storage errors */
    }
  }

  function getItems() {
    return loadCart()
      .map((entry) => {
        const product = getCatalogItem(entry.id);
        return product ? { ...entry, product } : null;
      })
      .filter(Boolean);
  }

  function addItem(id, qty = 1) {
    if (!getCatalogItem(id)) return getItems();
    const cart = loadCart();
    const existing = cart.find((c) => c.id === id);
    if (existing) {
      existing.qty = Math.max(1, (existing.qty || 1) + qty);
    } else {
      cart.push({ id, qty: Math.max(1, qty), addedAt: new Date().toISOString() });
    }
    saveCart(cart);
    return getItems();
  }

  function updateQty(id, delta) {
    const cart = loadCart();
    const idx = cart.findIndex((c) => c.id === id);
    if (idx < 0) return getItems();
    const nextQty = (cart[idx].qty || 1) + delta;
    if (nextQty <= 0) cart.splice(idx, 1);
    else cart[idx].qty = nextQty;
    saveCart(cart);
    return getItems();
  }

  function removeItem(id) {
    saveCart(loadCart().filter((c) => c.id !== id));
    return getItems();
  }

  function clear() {
    saveCart([]);
    return [];
  }

  function getCount() {
    return loadCart().reduce((sum, entry) => sum + (entry.qty || 1), 0);
  }

  function formatPrice(item, lang = getLang()) {
    const dict = I18N[lang];
    if (!item || item.price === null || item.price === undefined) return dict.price_tbd;
    return item.priceFormatted || `${item.price.toLocaleString(lang === "cs" ? "cs-CZ" : "en-US")} Kč`;
  }

  function availabilityLabel(item, lang = getLang()) {
    const dict = I18N[lang];
    const map = {
      in_stock: dict.avail_in_stock,
      on_order: dict.avail_on_order,
      prototype: dict.avail_prototype,
      in_development: dict.avail_in_development,
      concept: dict.avail_concept,
    };
    return (item && map[item.availability]) || dict.avail_tbd;
  }

  function getSummary() {
    const entries = getItems();
    let count = 0;
    let pricedTotal = 0;
    let hasUnpriced = false;
    entries.forEach(({ product, qty }) => {
      const n = qty || 1;
      count += n;
      if (typeof product.price === "number") pricedTotal += product.price * n;
      else hasUnpriced = true;
    });
    return { entries, count, pricedTotal, hasUnpriced };
  }

  function queryProducts({
    q = "",
    category = "all",
    subcategory = "all",
    brand = "all",
    originalOnly = false,
    availability = "all",
    sort = "featured",
    lang = getLang(),
  } = {}) {
    const needle = q.trim().toLowerCase();
    let list = CATALOG_ITEMS.filter((item) => {
      if (category !== "all" && !(item.categories || [item.category]).includes(category)) return false;
      if (subcategory !== "all" && !(item.subcategories || [item.subcategory]).includes(subcategory)) return false;
      if (brand !== "all" && item.brandId !== brand) return false;
      if (originalOnly && !item.isOriginal) return false;
      if (availability !== "all" && item.availability !== availability) return false;
      if (needle) {
        const hay = [
          itemDisplayName(item, lang),
          item.brand,
          item.serial,
          item.sku,
          item.tagline?.[lang] || "",
          item.short?.[lang] || "",
          item.category,
          ...(item.subcategories || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    if (sort === "name") {
      list = [...list].sort((a, b) => itemDisplayName(a, lang).localeCompare(itemDisplayName(b, lang)));
    } else if (sort === "price_asc") {
      list = [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sort === "newest") {
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.sortOrder - b.sortOrder);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);
    }
    return list;
  }

  return {
    checkoutReady: false,
    getItems,
    addItem,
    updateQty,
    removeItem,
    clear,
    getCount,
    getSummary,
    formatPrice,
    availabilityLabel,
    queryProducts,
  };
})();

if (typeof window !== "undefined") {
  window.DECOY_STORE = DECOY_STORE;
}

function renderCartDrawerHTML(lang = getLang(), productsHref = "#AUD/catalog", closeNavAttr = "data-close-cart-nav") {
  const dict = I18N[lang];
  const summary = DECOY_STORE.getSummary();
  if (!summary.entries.length) {
    return `
      <div class="cart-notice">${dict.cart_notice}</div>
      <p class="cart-empty-msg">${dict.cart_empty}</p>
      <a href="${productsHref}" class="btn-outline btn-solid" ${closeNavAttr}>${dict.home_cta_products} →</a>
      <div id="cartCopyFeedback" class="brief-feedback" style="margin-top:12px;" aria-live="polite"></div>
    `;
  }
  return `
    <div class="cart-notice">${dict.cart_notice}</div>
    <ul class="cart-list">
      ${summary.entries
        .map(
          ({ product, qty }) => `
        <li class="cart-item">
          <div class="cart-item-info">
            <strong><a href="product.html?id=${encodeURIComponent(product.id)}${product.division && product.division !== "MRC" ? `&div=${encodeURIComponent(product.division)}` : ""}">${escapeHtml(itemDisplayName(product, lang))}</a></strong>
            <small>${escapeHtml(product.brand)} · ${escapeHtml(product.serial)} · ${escapeHtml(DECOY_STORE.formatPrice(product, lang))}</small>
          </div>
          <div class="cart-qty-ctrl">
            <button type="button" class="pager-arrow" data-cart-dec="${escapeHtml(product.id)}" aria-label="−">−</button>
            <span>${qty}</span>
            <button type="button" class="pager-arrow" data-cart-inc="${escapeHtml(product.id)}" aria-label="+">+</button>
            <button type="button" class="pager-arrow" data-cart-rm="${escapeHtml(product.id)}" aria-label="✕">✕</button>
          </div>
        </li>`
        )
        .join("")}
    </ul>
    <div class="cart-summary">
      <div>${dict.cart_total_known}: <strong>${summary.pricedTotal.toLocaleString(lang === "cs" ? "cs-CZ" : "en-US")} Kč</strong></div>
      ${summary.hasUnpriced ? `<small>${dict.cart_tbd_note}</small>` : ""}
    </div>
    <div class="link-row" style="margin-top:16px;">
      <button type="button" id="copyCartBtn" class="btn-outline btn-solid">${dict.cart_copy}</button>
      <button type="button" id="clearCartBtn" class="btn-outline">${dict.cart_clear}</button>
    </div>
    <div style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
      <input id="cartContactInput" class="blog-input" type="text" placeholder="${dict.cart_contact_ph}" />
      <button type="button" id="submitCartInquiryBtn" class="btn-outline">${dict.cart_submit}</button>
    </div>
    <div id="cartCopyFeedback" class="brief-feedback" aria-live="polite"></div>
  `;
}

function setCartDrawerOpen(open, { toggleId, lang = getLang(), productsHref = "#AUD/catalog", closeNavAttr = "data-close-cart-nav" } = {}) {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  if (open) {
    const body = document.getElementById("cartDrawerBody");
    if (body) body.innerHTML = renderCartDrawerHTML(lang, productsHref, closeNavAttr);
  }
  drawer.hidden = !open;
  if (toggleId) document.getElementById(toggleId)?.setAttribute("aria-expanded", String(Boolean(open)));
}

function handleCartDrawerClick(e, { getLangFn = getLang, getDivisionFn = () => "AUD", onUpdate, onBrowseCatalog } = {}) {
  const incBtn = e.target.closest("[data-cart-inc]");
  if (incBtn) {
    DECOY_STORE.updateQty(incBtn.getAttribute("data-cart-inc"), 1);
    onUpdate?.({ pulse: true, refreshPage: false });
    return true;
  }
  const decBtn = e.target.closest("[data-cart-dec]");
  if (decBtn) {
    DECOY_STORE.updateQty(decBtn.getAttribute("data-cart-dec"), -1);
    onUpdate?.({ pulse: false, refreshPage: true });
    return true;
  }
  const rmBtn = e.target.closest("[data-cart-rm]");
  if (rmBtn) {
    DECOY_STORE.removeItem(rmBtn.getAttribute("data-cart-rm"));
    onUpdate?.({ pulse: false, refreshPage: true });
    return true;
  }
  if (e.target.id === "clearCartBtn") {
    DECOY_STORE.clear();
    onUpdate?.({ pulse: false, refreshPage: true });
    return true;
  }
  if (e.target.id === "copyCartBtn") {
    const lang = getLangFn();
    const summary = DECOY_STORE.getSummary();
    const lines = summary.entries.map(
      ({ product, qty }) => `- ${qty}× ${itemDisplayName(product, lang)} (${product.serial}) — ${DECOY_STORE.formatPrice(product, lang)}`
    );
    navigator.clipboard?.writeText(`DECØY ORDER / INQUIRY LIST\n${lines.join("\n")}`).catch(() => {});
    const fb = document.getElementById("cartCopyFeedback");
    if (fb) fb.textContent = I18N[lang].cart_copied;
    return true;
  }
  if (e.target.id === "submitCartInquiryBtn") {
    const lang = getLangFn();
    const summary = DECOY_STORE.getSummary();
    if (!summary.entries.length) return true;
    const contact = document.getElementById("cartContactInput")?.value.trim() || "—";
    const lines = summary.entries.map(
      ({ product, qty }) => `- ${qty}× ${itemDisplayName(product, lang)} (${product.serial}) — ${DECOY_STORE.formatPrice(product, lang)}`
    );
    const items = summary.entries.map(({ product, qty }) => ({
      id: product.id,
      name: itemDisplayName(product, lang),
      qty,
    }));
    const fb = document.getElementById("cartCopyFeedback");
    if (typeof submitPublicInquiry === "function") {
      submitPublicInquiry({
        type: "decoy_order",
        division: getDivisionFn() || "AUD",
        contact,
        summary: `${summary.count} ks (${summary.pricedTotal} Kč)`,
        notes: lines.join("\n"),
        items,
      }).then((res) => {
        if (res.ok) {
          DECOY_STORE.clear();
          onUpdate?.({ pulse: false, refreshPage: true });
          const fb2 = document.getElementById("cartCopyFeedback");
          if (fb2) fb2.textContent = `${I18N[lang].cart_sent} (${res.inquiry.id})`;
        } else {
          navigator.clipboard?.writeText(`DECØY ORDER\n${lines.join("\n")}`).catch(() => {});
          if (fb) fb.textContent = I18N[lang].cart_copied;
        }
      });
    }
    return true;
  }
  if (onBrowseCatalog && e.target.closest("[data-close-cart-nav]")) {
    onBrowseCatalog();
    return true;
  }
  return false;
}

let SERVER_BLOG_POSTS = [];
const BASE_CATALOG_SNAPSHOT = CATALOG_ITEMS.map((item) => ({
  id: item.id,
  price: item.price,
  priceFormatted: item.priceFormatted,
  availability: item.availability,
  short: item.short,
  brand: item.brand,
}));

function applyPublicServerState(state) {
  if (!state || typeof state !== "object") return false;
  const overrides = state.productOverrides && typeof state.productOverrides === "object" ? state.productOverrides : {};

  // Odstranit předchozí admin produkty a obnovit výchozí hodnoty před aplikací aktuálních úprav
  for (let i = CATALOG_ITEMS.length - 1; i >= 0; i--) {
    if (CATALOG_ITEMS[i].fromAdmin) CATALOG_ITEMS.splice(i, 1);
  }
  for (const snap of BASE_CATALOG_SNAPSHOT) {
    const target = CATALOG_ITEMS.find((p) => p.id === snap.id);
    if (!target) continue;
    target.price = snap.price;
    target.priceFormatted = snap.priceFormatted;
    target.availability = snap.availability;
    target.short = snap.short;
    target.brand = snap.brand;
  }

  for (const [id, ov] of Object.entries(overrides)) {
    const target = CATALOG_ITEMS.find((p) => p.id === id);
    if (!target || !ov || typeof ov !== "object") continue;
    if (ov.price !== undefined) {
      target.price = ov.price;
      target.priceFormatted = ov.price === null ? undefined : `${Number(ov.price).toLocaleString("cs-CZ")} Kč`;
    }
    if (ov.availability) target.availability = ov.availability;
    if (ov.brand) target.brand = ov.brand;
    if (ov.shortCs || ov.shortEn) {
      target.short = {
        cs: ov.shortCs || (typeof target.short === "string" ? target.short : target.short?.cs || ""),
        en: ov.shortEn || ov.shortCs || (typeof target.short === "string" ? target.short : target.short?.en || ""),
      };
    }
  }

  if (Array.isArray(state.customProducts)) {
    for (const cp of state.customProducts) {
      if (cp && cp.id && !CATALOG_ITEMS.some((p) => p.id === cp.id)) {
        CATALOG_ITEMS.push({ ...cp, fromAdmin: true });
      }
    }
  }

  if (state.softwareItems && typeof SOFTWARE_CATALOG !== "undefined") {
    for (const brand of ["decoy", "teatro"]) {
      for (const div of ["AUD", "LUX", "VID"]) {
        const list = state.softwareItems[brand]?.[div];
        if (Array.isArray(list)) {
          SOFTWARE_CATALOG[brand][div] = list;
        }
      }
    }
  }

  if (Array.isArray(state.blogPosts)) {
    SERVER_BLOG_POSTS = state.blogPosts;
  }
  rebuildCatalogIndex();
  return true;
}

async function syncPublicServerState() {
  if (typeof fetch !== "function" || typeof window === "undefined" || window.location.protocol === "file:") {
    return false;
  }
  const ctrl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 1200) : null;
  try {
    const res = await fetch("/api/public-state", { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || !data.ok) return false;
    return applyPublicServerState(data);
  } catch {
    return false;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function submitPublicInquiry(payload) {
  if (typeof fetch !== "function" || typeof window === "undefined" || window.location.protocol === "file:") {
    return { ok: false, offline: true };
  }
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Requested-With": "decoy-admin" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false, offline: res.status === 404 };
    const data = await res.json();
    return data && data.ok ? { ok: true, inquiry: data.inquiry } : { ok: false };
  } catch {
    return { ok: false, offline: true };
  }
}

/* =========================================================
   PATIČKA VOLNĚ INSPIROVANÁ SPODKEM MODULU (DECØY DEVICES)
   ========================================================= */
const { MF_BARCODE_RECTS, MF_BARCODE_WIDTH } = (() => {
  const weights = [3, 1.5, 5, 1.5, 2, 4, 1.5, 3, 5, 1.5, 3, 2, 4, 1.5, 3];
  let bx = 0;
  const rects = weights
    .map((w) => {
      const r = `<rect x="${bx.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="10" fill="currentColor"/>`;
      bx += w + 2.8;
      return r;
    })
    .join("");
  return { MF_BARCODE_RECTS: rects, MF_BARCODE_WIDTH: bx.toFixed(1) };
})();

function renderModuleFooterHTML(divKey = "AUD", serialLeft = "AUD // 01", serialRight = TS, brandText = "DECØY DEVICES") {
  const motifClass = divKey === "LUX" ? "mf-motif-lux" : divKey === "VID" ? "mf-motif-vid" : "mf-motif-aud";

  return `
    <div class="mod-footer">
      <div class="mf-accent-strip ${motifClass}" aria-hidden="true">
        <span class="mf-accent-line"></span>
        <span class="mf-accent-core"></span>
        <span class="mf-accent-line"></span>
      </div>

      <div class="mf-meta-row">
        <div class="mf-left-group">
          <span class="mf-reg">+</span>
          <span class="mf-serial-left">${serialLeft}</span>
          <a class="mf-admin-link" href="admin.html">ADMIN</a>
        </div>

        <div class="mf-brand-group">
          <span class="mf-brand-text">${brandText}</span>
        </div>

        <div class="mf-right-group">
          <svg class="mf-barcode-svg" viewBox="0 0 ${MF_BARCODE_WIDTH} 10" height="10" aria-hidden="true">
            ${MF_BARCODE_RECTS}
          </svg>
          <span class="mf-serial-right">${serialRight}</span>
          <span class="mf-reg">+</span>
        </div>
      </div>
    </div>
  `;
}


/* =========================================================
   SDÍLENÁ KONFIGURACE ZNAČEK (DECØY / TEATRO)
   ---------------------------------------------------------
   Obě značky sdílejí stejné tři hlavní oblasti (AUD // 01 ZVUK, LUX // 02 SVĚTLO,
   VID // 03 VIDEO), stejné komponenty, routování i animační systém.
   Odděleně jsou definovány: navigační podsekce (BRAND_CONFIG), obsah oblastí
   TEATRO (TEATRO_AREAS) a obsah sekce SOFTWARE (SOFTWARE_CATALOG).
   Barevné profily jsou definovány v CSS proměnných (styles.css, [data-brand]).
   ========================================================= */

/* Navigační podsekce definované odděleně pro každou značku.
   - labelKey / label / labelByDiv: popisek (i18n klíč, pevný text, nebo text podle oblasti)
   - onlyDivisions: položka se zobrazí jen ve vybraných oblastech
   - contentKey (TEATRO): položka se zobrazí jen pokud má oblast v TEATRO_AREAS příslušný obsah */
const BRAND_CONFIG = {
  decoy: {
    id: "decoy",
    name: "DECØY DEVICES",
    nav: [
      { id: "eurorack", label: { cs: "EURORACK", en: "EURORACK" } },
      { id: "desktop", labelKey: "sec_desktop" },
      { id: "pedals", labelKey: "sec_pedals", onlyDivisions: ["AUD"] },
      { id: "diy", labelKey: "sec_diy" },
      { id: "software", labelKey: "sec_software" },
      { id: "catalog", labelKey: "sec_catalog" },
      { id: "blog", labelKey: "sec_blog" },
      { id: "merch", labelKey: "sec_merch" },
    ],
  },
  teatro: {
    id: "teatro",
    name: TS,
    nav: [
      {
        id: "design",
        contentKey: "pillarIdx",
        labelByDiv: {
          AUD: { cs: "SOUND DESIGN", en: "SOUND DESIGN" },
          LUX: { cs: "STAGE & LIGHT DESIGN", en: "STAGE & LIGHT DESIGN" },
          VID: { cs: "STAGE DESIGN", en: "STAGE DESIGN" },
        },
      },
      { id: "rental", contentKey: "rentalCodes", labelKey: "ts_tab_rental" },
      { id: "custom", contentKey: "customCodes", labelKey: "ts_tab_custom" },
      { id: "hardware", contentKey: "hardwareIds", labelKey: "ts_tab_hardware" },
      { id: "events", contentKey: "eventCodes", labelKey: "ts_tab_events" },
      { id: "software", labelKey: "sec_software" },
      { id: "inquiry", labelKey: "service_inquiry_btn" },
    ],
  },
};

/* Obsah TEATRO rozdělený do oblastí ZVUK / SVĚTLO / VIDEO.
   Odkazuje pouze na existující záznamy v TEATRO_DATA, PEOPLE a TEATRO_HARDWARE. */
const TEATRO_AREAS = {
  AUD: {
    code: `${TS} // AUD // 01 — SOUND DESIGN & PA`,
    serialLeft: `${TS_SHORT} · AUD // 01`,
    heading: { cs: "TEATRO AUDIO", en: "TEATRO AUDIO" },
    lead: {
      cs: "Kompletní sound design, FOH a monitorová režie, pronájem klubových i koncertních PA sestav, živá elektroakustika a zakázková audio rozhraní v přímém propojení s DECØY DEVICES.",
      en: "End-to-end sound design, FOH and monitor engineering, club and concert PA rental, live electroacoustics, and custom stage audio interfaces backed by DECØY DEVICES.",
    },
    pillarIdx: [2],
    rentalCodes: ["RENT // 02", "RENT // 04"],
    customCodes: ["FAB // 02"],
    hardwareIds: [],
    eventCodes: ["LIVE // 02", "LIVE // 03"],
    peopleNames: ["Vojtěch Divoký", "Ladislav Mareš"],
    specialtyIdx: [1, 4],
    defaultScopes: ["Sound Design", "Rental"],
  },
  LUX: {
    code: `${TS} // LUX // 02 — LIGHT DESIGN & STAGE`,
    serialLeft: `${TS_SHORT} · LUX // 02`,
    heading: { cs: "TEATRO LIGHT", en: "TEATRO LIGHT" },
    lead: {
      cs: "Stage design a světelná režie pro koncerty, festivaly, kluby i divadlo. Vlastní světelný rentál, DMX/CV integrace, konstrukce a zakázková výroba atypických svítidel a LED objektů.",
      en: "Stage design and lighting direction for concerts, festivals, clubs, and theatre. In-house lighting rental, DMX/CV integration, trussing, and bespoke LED fixture fabrication.",
    },
    pillarIdx: [0, 1],
    rentalCodes: ["RENT // 01", "RENT // 04"],
    customCodes: ["FAB // 01", "FAB // 03"],
    hardwareIds: ["3d-cube"],
    eventCodes: ["LIVE // 01", "LIVE // 03"],
    peopleNames: ["Adam Veit"],
    specialtyIdx: [0, 2],
    defaultScopes: ["Stage Design", "Light Design"],
  },
  VID: {
    code: `${TS} // VID // 03 — VIDEO, CRT & VISUALS`,
    serialLeft: `${TS_SHORT} · VID // 03`,
    heading: { cs: "TEATRO VIDEO", en: "TEATRO VIDEO" },
    lead: {
      cs: "Scénické video, projekce, broadcast a historické CRT stěny, hardwarové konzole pro Resolume Arena a živá audiovizuální synchronizace obrazu se zvukem a světelným parkem.",
      en: "Stage video, projection, broadcast and vintage CRT walls, hardware Resolume Arena consoles, and live audiovisual synchronization with sound and stage lighting.",
    },
    pillarIdx: [0],
    rentalCodes: ["RENT // 03", "RENT // 04"],
    customCodes: ["FAB // 02", "FAB // 03"],
    hardwareIds: [],
    eventCodes: ["LIVE // 02", "LIVE // 03"],
    peopleNames: [],
    specialtyIdx: [3, 4],
    defaultScopes: ["Stage Design", "Custom Production"],
  },
};

/* SOFTWARE — oddělený obsah pro každou značku a oblast.
   Položka: { id, name: {cs,en}, short: {cs,en}, status: {cs,en}, url }.
   Zatím nejsou k dispozici žádná data, proto jsou seznamy prázdné (zobrazí se prázdný stav). */
const SOFTWARE_CATALOG = {
  decoy: {
    AUD: [
      {
        id: "decoy-prep",
        name: { cs: "decoy_prep.py — Open-Source Mixxx & Rekordbox USB/SD Exporter", en: "decoy_prep.py — Open-Source Mixxx & Rekordbox USB/SD Exporter" },
        short: {
          cs: "Python CLI nástroj pro analýzu WAV / Mixxx SQLite databází (BPM, beatgrid, Hot Cues A–H, třípásmový waveform) a duální export do formátů /DECOY/ (.dcue/.dcan) i Pioneer /PIONEER/rekordbox/ pro modul DECK_3000.",
          en: "Python CLI tool analyzing WAV folders and Mixxx SQLite libraries (BPM, beatgrid, Hot Cues A–H, 3-band color waveform) with dual export to /DECOY/ (.dcue/.dcan) and Pioneer /PIONEER/rekordbox/ for DECK_3000.",
        },
        status: { cs: "Verze 1.0 (ověřeno unit testy)", en: "v1.0 (Unit-tested)" },
        url: "../AUDIO_eurorack/DECK_3000/tools/README.md",
      },
    ],
    LUX: [],
    VID: [],
  },
  teatro: { AUD: [], LUX: [], VID: [] },
};

function normalizeBrand(brand) {
  return String(brand || "").trim().toLowerCase() === "teatro" ? "teatro" : "decoy";
}

function getBrandNav(brand, divKey) {
  const cfg = BRAND_CONFIG[normalizeBrand(brand)];
  const area = TEATRO_AREAS[divKey];
  return cfg.nav.filter((item) => {
    if (item.onlyDivisions && !item.onlyDivisions.includes(divKey)) return false;
    if (item.contentKey && cfg.id === "teatro") {
      return Boolean(area && area[item.contentKey] && area[item.contentKey].length);
    }
    return true;
  });
}

function navLabel(item, divKey, lang = getLang()) {
  if (item.labelByDiv && item.labelByDiv[divKey]) {
    return item.labelByDiv[divKey][lang] || item.labelByDiv[divKey].cs;
  }
  if (item.label) return item.label[lang] || item.label.cs;
  const dict = I18N[lang] || I18N.cs;
  return dict[item.labelKey] || I18N.cs[item.labelKey] || item.id.toUpperCase();
}

/* Preferuje plynulé rolování jen pokud uživatel nemá zapnuto omezení pohybu */
function motionBehavior() {
  try {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  } catch {
    return "smooth";
  }
}
