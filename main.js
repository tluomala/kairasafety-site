/**
 * Kaira Safety landing page
 * - Trilingual UI (FI / SV / EN)
 * - Waitlist/contact form -> opens a pre-filled mailto (no backend/storage)
 *
 * CONFIGURE: set CONTACT_EMAIL to your real inbox.
 */
const CONTACT_EMAIL = "toni@kairasafety.com";

const I18N = {
  en: {
    meta_title: "Kaira Safety — AI-assisted safety compliance for autonomous machines",
    meta_desc: "Kaira Safety helps teams building autonomous work machines and drones produce safety compliance evidence faster. Join the waitlist or get in touch.",
    nav_contact: "Contact",
    hero_eyebrow: "For autonomous work machines & drones",
    hero_title_a: "Safety compliance,",
    hero_title_b: "without the bottleneck.",
    hero_lead: "Kaira Safety is an AI-assisted copilot for safety engineers — helping teams produce the evidence required by ISO 25119 and related standards, so autonomous machines can operate legally, faster and with confidence.",
    hero_cta_primary: "Join the waitlist",
    hero_cta_secondary: "See how it helps",
    trust_1: "Built for ISO 25119 & IEC 61508 workflows",
    trust_2: "EU Machinery Regulation 2027 readiness",
    trust_3: "EASA SORA evidence support",

    problem_eyebrow: "The problem",
    problem_title: "The paperwork is what slows safe machines down",
    problem_lead: "Building the machine is hard. Proving it is safe is often what delays the launch. Compliance work is manual, fragmented and expensive — and the deadlines are getting closer.",
    p1_title: "Months of manual work",
    p1_text: "A single ISO 25119 safety case can take 12–24 months and tie up senior engineers in FMEDAs, FTAs and documentation.",
    p2_title: "Traceability burden",
    p2_text: "Requirements, analyses, tests and evidence must stay consistent. Keeping traceability intact across changes is error-prone.",
    p3_title: "Regulation is catching up",
    p3_text: "The EU Machinery Regulation applies from January 2027, and EASA SORA demands solid operational safety evidence. The window to prepare is now.",

    sol_eyebrow: "The solution",
    sol_title: "A copilot for the safety engineer",
    sol_lead: "Kaira Safety helps your experts do the work they already do — faster. It drafts, structures and cross-checks safety artifacts, while your engineers stay in control of every decision.",
    f1_title: "FMEDA & FTA / FMEA assistance",
    f1_text: " — generate structured first drafts and failure-analysis scaffolding from your system context.",
    f2_title: "Safety case & SORA evidence drafting",
    f2_text: " — assemble arguments and evidence packages ready for expert review.",
    f3_title: "Traceability & gap detection",
    f3_text: " — keep requirements, analyses and tests linked, and spot missing evidence early.",
    sol_note: "Engineers review and approve. Kaira Safety accelerates the documentation and verification work — it doesn't replace your safety judgement.",

    mock_title: "Compliance workspace",
    mock_1: "FMEDA draft",
    mock_1s: "ready for review",
    mock_2: "FTA / FMEA analysis",
    mock_2s: "generated",
    mock_3: "SORA evidence package",
    mock_3s: "in progress",
    mock_4: "Traceability matrix",
    mock_4s: "2 gaps found",
    mock_foot: "Goal",
    mock_foot_text: "Certification-ready evidence, faster.",

    who_eyebrow: "Who it's for",
    who_title: "Built for teams bringing autonomous systems to regulated markets",
    w1_tag: "Work machines",
    w1_title: "Mobile & autonomous machine OEMs",
    w1_text: "Manufacturers of autonomous or automated work machines preparing for ISO 25119, the EU Machinery Regulation and functional safety requirements.",
    w2_tag: "Drones",
    w2_title: "Drone operators & manufacturers",
    w2_text: "Teams that need solid SORA-based operational safety evidence to fly beyond visual line of sight and scale operations.",
    w3_tag: "Suppliers",
    w3_title: "Tier 1/2 system suppliers",
    w3_text: "Suppliers delivering safety-critical components and subsystems who need to provide clear, traceable safety documentation to OEMs.",
    standards_label: "Focused on",
    std_machinery: "EU Machinery Regulation",

    why_eyebrow: "Why now",
    why_title: "The deadline is real",
    why_lead: "New regulation makes functional safety documentation mandatory for a wider set of machines. Teams that prepare now avoid a costly rush later.",
    t1_title: "Prepare now",
    t1_text: "Build your safety case, processes and evidence while there is time to do it properly.",
    t2_title: "EU Machinery Regulation applies",
    t2_text: "Updated requirements for machinery safety come into effect in January 2027, raising the bar for autonomous and connected machines.",

    contact_eyebrow: "Early access",
    contact_title: "Building a safety case? Let's talk.",
    contact_lead: "We're looking for design partners and early customers working on autonomous machines or drone operations. Join the waitlist and tell us about your compliance challenge — we'll get back to you personally.",
    cp1: "No commitment — just a conversation",
    cp2: "Ideal for OEMs, operators & suppliers",
    cp3: "Reply in Finnish, Swedish or English",
    direct_mail: "Or email us directly:",

    f_name: "Name *",
    f_email: "Work email *",
    f_company: "Company / organization",
    f_role: "Your role",
    f_standard: "Targeted standard / regulation",
    f_interest: "I'm interested in",
    f_message: "Tell us about your product / project",
    f_consent: "I agree that Kaira Safety may contact me about this inquiry. No spam, no mailing lists. *",
    f_submit: "Join the waitlist",
    f_note: "This opens your email app with the message pre-filled — no data is stored on this website.",

    opt_select: "Select one (optional)",
    opt_multi: "Multiple / other",
    opt_waitlist: "Joining the waitlist",
    opt_partner: "Becoming a design partner",
    opt_demo: "Seeing a demo",
    opt_general: "General contact",

    ph_name: "Your name",
    ph_email: "you@company.com",
    ph_company: "Company name",
    ph_role: "e.g. Safety engineer, CTO",
    ph_message: "What are you building, and where are you in the safety/compliance process?",

    err_name: "Please enter your name.",
    err_email: "Please enter a valid email address.",
    err_consent: "Please accept being contacted about this inquiry.",

    success_title: "Your email app should be open",
    success_text: "The message was pre-filled. Just hit send. If nothing opened, email us directly at",
    success_back: "Edit message",

    mail_subject: "Kaira Safety waitlist",
    mail_intro: "Hello Kaira Safety,",
    mail_interest: "I'm interested in Kaira Safety and would like to get in touch.",
    mail_footer: "Sent via kairasafety.com",

    footer_tag: "AI-assisted safety compliance for autonomous machines.",
    footer_location: "Oulu, Finland",
    footer_rights: "All rights reserved."
  },
  fi: {
    meta_title: "Kaira Safety — Tekoälyavusteinen turvallisuusvaatimustenmukaisuus autonomisille koneille",
    meta_desc: "Kaira Safety auttaa autonomisia työkoneita ja droneja kehittäviä tiimejä tuottamaan turvallisuusnäytön nopeammin. Liity jonotuslistalle tai ota yhteyttä.",
    nav_contact: "Ota yhteyttä",
    hero_eyebrow: "Autonomisille työkoneille ja droneille",
    hero_title_a: "Turvallisuusvaatimustenmukaisuus,",
    hero_title_b: "ilman pullonkaulaa.",
    hero_lead: "Kaira Safety on tekoälyavusteinen copilot turvallisuusinsinööreille — se auttaa tiimejä tuottamaan ISO 25119:n ja muiden standardien edellyttämän näytön, jotta autonomiset koneet saavat toimia laillisesti, nopeammin ja luottavaisin mielin.",
    hero_cta_primary: "Liity jonotuslistalle",
    hero_cta_secondary: "Katso miten se auttaa",
    trust_1: "Rakennettu ISO 25119- ja IEC 61508 -työnkulkuihin",
    trust_2: "Valmiutta EU:n konedirektiiviin 2027",
    trust_3: "Tuki EASA SORA -näyttöön",

    problem_eyebrow: "Ongelma",
    problem_title: "Paperityö hidastaa turvallisten koneiden markkinoille pääsyä",
    problem_lead: "Koneen rakentaminen on vaikeaa. Usein juuri turvallisuuden osoittaminen viivästyttää lanseerausta. Vaatimustenmukaisuustyö on manuaalista, pirstaleista ja kallista — ja määräajat lähestyvät.",
    p1_title: "Kuukausia manuaalista työtä",
    p1_text: "Yksi ISO 25119 -safety case voi viedä 12–24 kuukautta ja sitoa kokeneita insinöörejä FMEDA-, FTA- ja dokumentaatiotyöhön.",
    p2_title: "Jäljitettävyyden taakka",
    p2_text: "Vaatimusten, analyysien, testien ja todisteiden on pysyttävä linjassa. Jäljitettävyyden ylläpito muutosten yli on virhealtista.",
    p3_title: "Sääntely kirii kiinni",
    p3_text: "EU:n konedirektiiviä aletaan soveltaa tammikuussa 2027, ja EASA SORA edellyttää vahvaa operatiivista turvallisuusnäyttöä. Valmistautumisen aika on nyt.",

    sol_eyebrow: "Ratkaisu",
    sol_title: "Copilot turvallisuusinsinöörille",
    sol_lead: "Kaira Safety auttaa asiantuntijoitasi tekemään työn, jota he jo tekevät — nopeammin. Se luonnostelee, jäsentää ja ristiintarkistaa turvallisuusartefaktit, samalla kun insinöörisi pitävät päätöksenteon itsellään.",
    f1_title: "FMEDA- ja FTA/FMEA-tuki",
    f1_text: " — luo jäsenneltyjä ensimmäisiä versioita ja vikaanalyysin runkoja järjestelmäsi kontekstista.",
    f2_title: "Safety case- ja SORA-näytön luonnostelu",
    f2_text: " — kokoa argumentit ja todistusaineistot asiantuntijan tarkistettaviksi.",
    f3_title: "Jäljitettävyys ja puutteiden havaitseminen",
    f3_text: " — pidä vaatimukset, analyysit ja testit kytkettyinä ja löydä puuttuvat todisteet ajoissa.",
    sol_note: "Insinöörit tarkistavat ja hyväksyvät. Kaira Safety nopeuttaa dokumentointi- ja varmennustyötä — se ei korvaa turvallisuusosaamistasi.",

    mock_title: "Vaatimustenmukaisuuden työtila",
    mock_1: "FMEDA-luonnos",
    mock_1s: "valmis tarkistettavaksi",
    mock_2: "FTA/FMEA-analyysi",
    mock_2s: "luotu",
    mock_3: "SORA-todistusaineisto",
    mock_3s: "kesken",
    mock_4: "Jäljitettävyysmatriisi",
    mock_4s: "2 puutetta löytyi",
    mock_foot: "Tavoite",
    mock_foot_text: "Sertifiointivalmis näyttö, nopeammin.",

    who_eyebrow: "Kenelle",
    who_title: "Rakennettu tiimeille, jotka vievät autonomisia järjestelmiä säännellyille markkinoille",
    w1_tag: "Työkoneet",
    w1_title: "Liikkuvien ja autonomisten työkoneiden valmistajat",
    w1_text: "Autonomisia tai automatisoituja työkoneita valmistavat yritykset, jotka valmistautuvat ISO 25119:ään, EU:n konedirektiiviin ja toiminnallisen turvallisuuden vaatimuksiin.",
    w2_tag: "Dronet",
    w2_title: "Drone-operaattorit ja -valmistajat",
    w2_text: "Tiimit, jotka tarvitsevat vahvan SORA-pohjaisen operatiivisen turvallisuusnäytön lentääkseen näkösäteen ulkopuolella ja skaalatakseen toimintaansa.",
    w3_tag: "Toimittajat",
    w3_title: "Tier 1/2 -järjestelmätoimittajat",
    w3_text: "Turvallisuuskriittisiä komponentteja ja osajärjestelmiä toimittavat yritykset, joiden pitää tuottaa OEM-asiakkaille selkeä ja jäljitettävä turvallisuusdokumentaatio.",
    standards_label: "Keskittymä",
    std_machinery: "EU:n konedirektiivi",

    why_eyebrow: "Miksi nyt",
    why_title: "Määräaika on todellinen",
    why_lead: "Uusi sääntely tekee toiminnallisen turvallisuuden dokumentoinnista pakollista yhä useammille koneille. Nyt valmistautuvat tiimit välttävät kalliin viime hetken ryntäyksen.",
    t1_title: "Valmistaudu nyt",
    t1_text: "Rakenna safety case, prosessit ja näyttö kun aikaa on tehdä se kunnolla.",
    t2_title: "EU:n konedirektiivi tulee voimaan",
    t2_text: "Päivitetyt koneturvallisuusvaatimukset tulevat voimaan tammikuussa 2027 ja nostavat rimaa autonomisille ja kytketyille koneille.",

    contact_eyebrow: "Early access",
    contact_title: "Rakennatko safety casea? Jutellaan.",
    contact_lead: "Etsimme design partner -kumppaneita ja early access -asiakkaita, jotka työskentelevät autonomisten koneiden tai drone-operaatioiden parissa. Liity jonotuslistalle ja kerro haasteestasi — palaamme asiaan henkilökohtaisesti.",
    cp1: "Ei sitoumusta — vain keskustelu",
    cp2: "Sopii erityisesti OEM:ille, operaattoreille ja toimittajille",
    cp3: "Vastaamme suomeksi, ruotsiksi tai englanniksi",
    direct_mail: "Tai lähetä meille sähköpostia:",

    f_name: "Nimi *",
    f_email: "Työsähköposti *",
    f_company: "Yritys / organisaatio",
    f_role: "Roolisi",
    f_standard: "Tavoiteltu standardi / säädös",
    f_interest: "Olen kiinnostunut",
    f_message: "Kerro tuotteestasi / projektistasi",
    f_consent: "Hyväksyn, että Kaira Safety voi olla minuun yhteydessä tähän liittyen. Ei roskapostia, ei postituslistoja. *",
    f_submit: "Liity jonotuslistalle",
    f_note: "Tämä avaa sähköpostiohjelmasi esitäytetyllä viestillä — mitään tietoja ei tallenneta tälle sivustolle.",

    opt_select: "Valitse (valinnainen)",
    opt_multi: "Useita / muu",
    opt_waitlist: "Jonotuslistalle liittyminen",
    opt_partner: "Design partner -yhteistyö",
    opt_demo: "Demon näkeminen",
    opt_general: "Yleinen yhteydenotto",

    ph_name: "Nimesi",
    ph_email: "sinä@yritys.fi",
    ph_company: "Yrityksen nimi",
    ph_role: "esim. Safety engineer, CTO",
    ph_message: "Mitä rakennatte, ja missä vaiheessa turvallisuus-/vaatimustenmukaisuusprosessi on?",

    err_name: "Kirjoita nimesi.",
    err_email: "Kirjoita toimiva sähköpostiosoite.",
    err_consent: "Hyväksy, että voimme olla sinuun yhteydessä tästä aiheesta.",

    success_title: "Sähköpostiohjelmasi pitäisi aueta",
    success_text: "Viesti täytettiin valmiiksi. Paina vain lähetä. Jos mitään ei avautunut, lähetä meille sähköpostia osoitteeseen",
    success_back: "Muokkaa viestiä",

    mail_subject: "Kaira Safety jonotuslista",
    mail_intro: "Hei Kaira Safety,",
    mail_interest: "Olen kiinnostunut Kaira Safetysta ja haluaisin olla yhteydessä.",
    mail_footer: "Lähetetty sivulta kairasafety.com",

    footer_tag: "Tekoälyavusteinen turvallisuusvaatimustenmukaisuus autonomisille koneille.",
    footer_location: "Oulu, Suomi",
    footer_rights: "Kaikki oikeudet pidätetään."
  },
  sv: {
    meta_title: "Kaira Safety — AI-assisterad säkerhetsefterlevnad för autonoma maskiner",
    meta_desc: "Kaira Safety hjälper team som bygger autonoma arbetsmaskiner och drönare att ta fram säkerhetsunderlag snabbare. Gå med på väntelistan eller kontakta oss.",
    nav_contact: "Kontakta oss",
    hero_eyebrow: "För autonoma arbetsmaskiner och drönare",
    hero_title_a: "Säkerhetsefterlevnad,",
    hero_title_b: "utan flaskhals.",
    hero_lead: "Kaira Safety är en AI-assisterad copilot för säkerhetsingenjörer — som hjälper team att ta fram underlaget som krävs av ISO 25119 och relaterade standarder, så att autonoma maskiner kan verka lagligt, snabbare och med större trygghet.",
    hero_cta_primary: "Gå med på väntelistan",
    hero_cta_secondary: "Se hur det hjälper",
    trust_1: "Byggt för ISO 25119- och IEC 61508-arbetsflöden",
    trust_2: "Redo för EU:s maskinförordning 2027",
    trust_3: "Stöd för EASA SORA-underlag",

    problem_eyebrow: "Problemet",
    problem_title: "Pappersarbetet är det som bromsar säkra maskiner",
    problem_lead: "Att bygga maskinen är svårt. Att bevisa att den är säker är ofta det som försenar lanseringen. Efterlevnadsarbetet är manuellt, splittrat och dyrt — och deadlines närmar sig.",
    p1_title: "Månader av manuellt arbete",
    p1_text: "Ett enda ISO 25119-safety case kan ta 12–24 månader och binda erfarna ingenjörer i FMEDA-, FTA- och dokumentationsarbete.",
    p2_title: "Bördan av spårbarhet",
    p2_text: "Krav, analyser, tester och bevis måste hållas samstämmiga. Att bevara spårbarheten genom ändringar är felbenäget.",
    p3_title: "Regelverken hinner ikapp",
    p3_text: "EU:s maskinförordning börjar tillämpas i januari 2027, och EASA SORA kräver gediget operativt säkerhetsunderlag. Tiden att förbereda sig är nu.",

    sol_eyebrow: "Lösningen",
    sol_title: "En copilot för säkerhetsingenjören",
    sol_lead: "Kaira Safety hjälper era experter att göra det arbete de redan gör — snabbare. Verktyget utkastar, strukturerar och dubbelkontrollerar säkerhetsartefakter, medan era ingenjörer behåller kontrollen över varje beslut.",
    f1_title: "Hjälp med FMEDA och FTA/FMEA",
    f1_text: " — skapa strukturerade första utkast och underlag för felanalys utifrån ert system.",
    f2_title: "Utkast för safety case och SORA-underlag",
    f2_text: " — sammanställ argument och evidenspaket som är redo för expertgranskning.",
    f3_title: "Spårbarhet och gapanalys",
    f3_text: " — håll krav, analyser och tester kopplade och upptäck saknade bevis tidigt.",
    sol_note: "Ingenjörerna granskar och godkänner. Kaira Safety påskyndar dokumentations- och verifieringsarbetet — det ersätter inte er säkerhetsbedömning.",

    mock_title: "Arbetsyta för efterlevnad",
    mock_1: "FMEDA-utkast",
    mock_1s: "redo för granskning",
    mock_2: "FTA/FMEA-analys",
    mock_2s: "skapad",
    mock_3: "SORA-evidenspaket",
    mock_3s: "pågår",
    mock_4: "Spårbarhetsmatris",
    mock_4s: "2 luckor hittades",
    mock_foot: "Mål",
    mock_foot_text: "Certifieringsklart underlag, snabbare.",

    who_eyebrow: "För vem",
    who_title: "Byggt för team som tar autonoma system till reglerade marknader",
    w1_tag: "Arbetsmaskiner",
    w1_title: "Tillverkare av mobila och autonoma maskiner",
    w1_text: "Tillverkare av autonoma eller automatiserade arbetsmaskiner som förbereder sig för ISO 25119, EU:s maskinförordning och krav på funktionell säkerhet.",
    w2_tag: "Drönare",
    w2_title: "Drönaroperatörer och tillverkare",
    w2_text: "Team som behöver gediget SORA-baserat operativt säkerhetsunderlag för att flyga utom synhåll och skala sin verksamhet.",
    w3_tag: "Leverantörer",
    w3_title: "Systemleverantörer (Tier 1/2)",
    w3_text: "Leverantörer av säkerhetskritiska komponenter och delsystem som behöver ge OEM-kunder tydlig och spårbar säkerhetsdokumentation.",
    standards_label: "Fokus på",
    std_machinery: "EU:s maskinförordning",

    why_eyebrow: "Varför nu",
    why_title: "Deadline är verklig",
    why_lead: "Nya regler gör dokumentation av funktionell säkerhet obligatorisk för fler typer av maskiner. Team som förbereder sig nu slipper en dyr slutspurt senare.",
    t1_title: "Förbered er nu",
    t1_text: "Bygg upp ert safety case, era processer och ert underlag medan det finns tid att göra det ordentligt.",
    t2_title: "EU:s maskinförordning börjar gälla",
    t2_text: "Uppdaterade krav på maskinsäkerhet träder i kraft i januari 2027 och höjer ribban för autonoma och uppkopplade maskiner.",

    contact_eyebrow: "Tidig tillgång",
    contact_title: "Bygger ni ett safety case? Låt oss prata.",
    contact_lead: "Vi söker designpartners och tidiga kunder som arbetar med autonoma maskiner eller drönarverksamhet. Gå med på väntelistan och berätta om er utmaning — vi återkommer personligen.",
    cp1: "Ingen förpliktelse — bara ett samtal",
    cp2: "Passar OEM:er, operatörer och leverantörer",
    cp3: "Vi svarar på finska, svenska eller engelska",
    direct_mail: "Eller mejla oss direkt:",

    f_name: "Namn *",
    f_email: "Jobbmejl *",
    f_company: "Företag / organisation",
    f_role: "Din roll",
    f_standard: "Målstandard / regelverk",
    f_interest: "Jag är intresserad av",
    f_message: "Berätta om er produkt / ert projekt",
    f_consent: "Jag godkänner att Kaira Safety kontaktar mig om denna förfrågan. Ingen skräppost, inga utskickslistor. *",
    f_submit: "Gå med på väntelistan",
    f_note: "Detta öppnar ditt e-postprogram med ett förifyllt meddelande — ingen data lagras på denna webbplats.",

    opt_select: "Välj (valfritt)",
    opt_multi: "Flera / annat",
    opt_waitlist: "Att gå med på väntelistan",
    opt_partner: "Att bli designpartner",
    opt_demo: "Att se en demo",
    opt_general: "Allmän kontakt",

    ph_name: "Ditt namn",
    ph_email: "du@foretag.se",
    ph_company: "Företagsnamn",
    ph_role: "t.ex. säkerhetsingenjör, CTO",
    ph_message: "Vad bygger ni, och var befinner ni er i arbetet med säkerhet/efterlevnad?",

    err_name: "Ange ditt namn.",
    err_email: "Ange en giltig e-postadress.",
    err_consent: "Godkänn att vi får kontakta dig om denna förfrågan.",

    success_title: "Ditt e-postprogram borde ha öppnats",
    success_text: "Meddelandet är förifyllt. Tryck bara på skicka. Om inget öppnades, mejla oss direkt på",
    success_back: "Redigera meddelandet",

    mail_subject: "Kaira Safety väntelista",
    mail_intro: "Hej Kaira Safety,",
    mail_interest: "Jag är intresserad av Kaira Safety och vill komma i kontakt.",
    mail_footer: "Skickat via kairasafety.com",

    footer_tag: "AI-assisterad säkerhetsefterlevnad för autonoma maskiner.",
    footer_location: "Uleåborg, Finland",
    footer_rights: "Alla rättigheter förbehållna."
  }
};

const SUPPORTED = ["fi", "sv", "en"];

function detectLang() {
  const params = new URLSearchParams(window.location.search);
  const q = (params.get("lang") || "").toLowerCase();
  if (SUPPORTED.includes(q)) return q;
  const stored = (localStorage.getItem("ks_lang") || "").toLowerCase();
  if (SUPPORTED.includes(stored)) return stored;
  const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
  for (const p of prefs) {
    const code = String(p).toLowerCase().slice(0, 2);
    if (SUPPORTED.includes(code)) return code;
  }
  return "en";
}

function t(lang, key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || "";
}

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;

  // Text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = dict[key];
    if (typeof val !== "string") return;
    // Preserve inline elements (e.g. the email link inside success_text)
    if (el.children.length > 0 && !el.hasAttribute("data-i18n-html")) {
      // Replace only the first text node
      const textNode = Array.from(el.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
      if (textNode) {
        textNode.textContent = val + (key === "success_text" ? " " : "");
        return;
      }
    }
    el.textContent = val;
  });

  // Placeholders
  const phMap = {
    name: "ph_name",
    email: "ph_email",
    company: "ph_company",
    role: "ph_role",
    message: "ph_message"
  };
  Object.entries(phMap).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el && dict[key]) el.placeholder = dict[key];
  });

  // Meta
  document.title = dict.meta_title || document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.meta_desc) metaDesc.setAttribute("content", dict.meta_desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle && dict.meta_title) ogTitle.setAttribute("content", dict.meta_title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && dict.meta_desc) ogDesc.setAttribute("content", dict.meta_desc);

  // Toggle buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.getAttribute("data-lang") === lang;
    btn.setAttribute("aria-pressed", String(active));
  });

  // Update URL without reload
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url);
  } catch (_) { /* ignore */ }

  localStorage.setItem("ks_lang", lang);
}

function getCurrentLang() {
  return document.documentElement.lang || "en";
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function showError(msg) {
  const el = document.getElementById("form-error");
  if (el) el.textContent = msg || "";
}

function clearFieldErrors() {
  document.querySelectorAll(".field.has-error").forEach((el) => el.classList.remove("has-error"));
}

function markError(fieldId) {
  const input = document.getElementById(fieldId);
  if (input && input.closest(".field")) input.closest(".field").classList.add("has-error");
}

function buildMailto(lang, data) {
  const subject = t(lang, "mail_subject");
  const lines = [
    t(lang, "mail_intro"),
    "",
    t(lang, "mail_interest"),
    "",
    "----",
    (lang === "fi" ? "Nimi" : lang === "sv" ? "Namn" : "Name") + ": " + data.name,
    "Email: " + data.email,
    (lang === "fi" ? "Yritys" : lang === "sv" ? "Företag" : "Company") + ": " + (data.company || "-"),
    (lang === "fi" ? "Rooli" : lang === "sv" ? "Roll" : "Role") + ": " + (data.role || "-"),
    (lang === "fi" ? "Tavoiteltu standardi" : lang === "sv" ? "Målstandard" : "Targeted standard") + ": " + (data.standard || "-"),
    (lang === "fi" ? "Kiinnostus" : lang === "sv" ? "Intresse" : "Interest") + ": " + (data.interest || "-"),
    (lang === "fi" ? "Kieli" : lang === "sv" ? "Språk" : "Language") + ": " + lang.toUpperCase(),
    "",
    (lang === "fi" ? "Tuote / projekti" : lang === "sv" ? "Produkt / projekt" : "Product / project") + ":",
    data.message || "-",
    "----",
    "",
    t(lang, "mail_footer")
  ];
  const body = lines.join("\n");
  return "mailto:" + encodeURIComponent(CONTACT_EMAIL)
    + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);
}

function handleSubmit(e) {
  e.preventDefault();
  clearFieldErrors();
  showError("");

  const lang = getCurrentLang();
  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    company: document.getElementById("company").value.trim(),
    role: document.getElementById("role").value.trim(),
    standard: document.getElementById("standard").value,
    interest: document.getElementById("interest").value,
    message: document.getElementById("message").value.trim(),
    consent: document.getElementById("consent").checked
  };

  if (!data.name) { markError("name"); showError(t(lang, "err_name")); document.getElementById("name").focus(); return; }
  if (!data.email || !validEmail(data.email)) { markError("email"); showError(t(lang, "err_email")); document.getElementById("email").focus(); return; }
  if (!data.consent) { showError(t(lang, "err_consent")); document.getElementById("consent").focus(); return; }

  const mailto = buildMailto(lang, data);

  // Show success state, then trigger mail client
  const form = document.getElementById("interest-form");
  const success = document.getElementById("form-success");
  form.hidden = true;
  success.hidden = false;

  // Small delay so the UI updates before the mail client takes focus
  setTimeout(() => { window.location.href = mailto; }, 60);
}

function resetForm() {
  const form = document.getElementById("interest-form");
  const success = document.getElementById("form-success");
  success.hidden = true;
  form.hidden = false;
  clearFieldErrors();
  showError("");
}

function init() {
  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Set direct mail links
  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.href = "mailto:" + CONTACT_EMAIL;
    if (a.id === "direct-email" || a.classList.contains("inline-mail")) a.textContent = CONTACT_EMAIL;
  });

  // Language
  const initial = detectLang();
  applyLang(initial);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (SUPPORTED.includes(lang)) applyLang(lang);
    });
  });

  // Form
  const form = document.getElementById("interest-form");
  if (form) form.addEventListener("submit", handleSubmit);

  const resetBtn = document.getElementById("reset-form");
  if (resetBtn) resetBtn.addEventListener("click", resetForm);

  // Clear error on input
  ["name", "email", "consent"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", () => { clearFieldErrors(); showError(""); });
    el.addEventListener("change", () => { clearFieldErrors(); showError(""); });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
