export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image?: string;
  imageAlt?: string;
  blueprintVariant?: 'maintenance' | 'tires';
  /** Vidinis žymeklis savininkui: patvirtinti paslaugos apimtis prieš publikuojant */
  ownerVerificationPending: boolean;
  symptoms: string[];
  examplesOfWork: string[];
  processSummary: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
  source?: 'Google';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const BUSINESS_INFO = {
  name: 'Juliaus autodirbtuvės',
  legalName: 'UAB „Juliaus autodirbtuvės“',
  city: 'Vilnius, Lietuva',
  address: 'Savanorių pr. 174A-2, Vilnius',
  phoneDisplay: '+370 670 31877',
  phoneHref: 'tel:+37067031877',
  smsHref: 'sms:+37067031877',
  googleMapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Juliaus+autodirbtuv%C4%97s+Savanori%C5%B3+pr.+174A-2+Vilnius',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Savanori%C5%B3+pr.+174A-2,+Vilnius',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Savanori%C5%B3%20pr.%20174A-2,%20Vilnius&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

/**
 * Paruošta būsimai registracijos formos integracijai su serveriu.
 * Kol endpointUrl yra null, forma paruošia užklausą kopijavimui arba SMS žinutei
 * ir aiškiai informuoja klientą, kad vizitą patvirtina autoservisas.
 */
export const BOOKING_CONFIG = {
  endpointUrl: null as string | null,
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_workshop_1798269595804.jpg',
  alt: 'Modernus automobilis ant keltuvo švariose ir profesionaliose autoserviso dirbtuvėse Vilniuje',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_workshop_1798269595433.jpg',
  alt: 'Tvarkinga autoserviso darbo zona su įrankiais ir meistru, apžiūrinčiu automobilį',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Apie mus', href: '#apie-mus' },
  { label: 'DUK', href: '#duk' },
  { label: 'Kontaktai', href: '#kontaktai' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostika',
    number: '01',
    title: 'Automobilių diagnostika',
    shortDescription:
      'Elektroninių sistemų klaidų nuskaitymas, parametrų analizė ir tiksli gedimo priežasčių paieška prieš pradedant remontą.',
    image: '/src/assets/images/service_diagnostics_1798269599767.jpg',
    imageAlt: 'Specialistas atlieka kompiuterinę automobilio diagnostiką su planšetiniu skaitytuvu',
    ownerVerificationPending: true,
    symptoms: [
      'Prietaisų skydelyje užsidegė įspėjamoji lemputė (pvz., „Check Engine“, ABS ar kitos)',
      'Netolygus variklio darbas, padidėjusios degalų sąnaudos arba sumažėjusi trauka',
      'Periodiškai pasikartojantys elektronikos ar komforto sistemų sutrikimai',
    ],
    examplesOfWork: [
      'Kompiuterinė valdymo blokų patikra ir klaidų kodų analizė',
      'Gyvųjų parametrų stebėjimas ir jutiklių veikimo įvertinimas',
      'Pirminė gedimo priežasties išvada bei tolesnių darbų aptarimas',
    ],
    processSummary:
      'Atvykus sutartu laiku pirmiausia nuskaitomi sistemų duomenys ir įvertinami realūs automobilio parodymai. Po patikros aiškiai paaiškiname rastus sutrikimus ir suderiname galimus sprendimo variantus.',
  },
  {
    id: 'variklio-remontas',
    number: '02',
    title: 'Variklio remontas',
    shortDescription:
      'Variklio mazgų patikra, mechaninių gedimų šalinimas ir susidėvėjusių komponentų keitimas pagal gamintojo reikalavimus.',
    image: '/src/assets/images/service_engine_1798269598184.jpg',
    imageAlt: 'Švarus modernaus automobilio variklis ir metaliniai komponentai dirbtuvėse',
    ownerVerificationPending: true,
    symptoms: [
      'Pašaliniai garsai, vibracija ar metalinis skambesys variklio skyriuje',
      'Alyvos, aušinimo skysčio nuotėkis arba netipinis dūmingumas',
      'Sunkesnis užvedimas, nestabilios apsukos ar galios praradimas',
    ],
    examplesOfWork: [
      'Variklio būklės įvertinimas ir sandarumo patikra',
      'Paskirstymo mechanizmų, tarpinių ir susidėvėjusių dalių keitimas',
      'Aušinimo ir tepimo sistemų gedimų šalinimas',
    ],
    processSummary:
      'Prieš pradedant darbus nustatome gedimo šaltinį ir įvertiname būtinų detalių poreikį. Remonto eiga ir apimtys visuomet suderinamos su automobilio savininku.',
  },
  {
    id: 'kebulo-remontas',
    number: '03',
    title: 'Kėbulo remontas',
    shortDescription:
      'Kėbulo pažeidimų įvertinimas, deformacijų tvarkymas ir detalių keitimas siekiant atkurti automobilio išvaizdą bei sandarumą.',
    image: '/src/assets/images/service_bodywork_1798269597433.jpg',
    imageAlt: 'Tamsus automobilio kėbulas po ryškiomis dirbtuvių patikros šviesomis',
    ownerVerificationPending: true,
    symptoms: [
      'Įlenkimai, įbrėžimai ar pažeistos kėbulo detalės po eismo įvykio',
      'Netikslūs tarpai tarp durelių, sparnų, variklio dangčio ar bagažinės',
      'Korozijos židiniai arba pažeistos apsauginės dangos',
    ],
    examplesOfWork: [
      'Pažeistų kėbulo elementų būklės apžiūra ir remonto apimties sudarymas',
      'Išorės detalių keitimas, montavimas ir reguliavimas',
      'Paruošimas dažymui arba lokalus paviršių atstatymas',
    ],
    processSummary:
      'Įvertiname pažeistas vietas bei nematomus tvirtinimo elementus. Aptarus darbų apimtį, suderiname remonto eigą ir terminus. Tiksli darbų apimtis patvirtinama po apžiūros gyvai.',
  },
  {
    id: 'autoelektrika',
    number: '04',
    title: 'Autoelektrikos darbai',
    shortDescription:
      'Automobilio elektros grandinių, įkrovimo sistemos, apšvietimo ir valdymo modulių gedimų paieška bei šalinimas.',
    image: '/src/assets/images/service_electrical_1798269598138.jpg',
    imageAlt: 'Autoelektrikas tikrina modernaus automobilio žibinto ir laidų jungtis multimetru',
    ownerVerificationPending: true,
    symptoms: [
      'Greitai išsikraunantis akumuliatorius arba užvedimo problemos',
      'Neveikiantys žibintai, langų kėlikliai, salono šildymas ar jutikliai',
      'Trumpo jungimo požymiai, perdegantys saugikliai ar laidyno pažeidimai',
    ],
    examplesOfWork: [
      'Akumuliatoriaus, generatoriaus ir starterio grandinių patikra',
      'Elektros laidyno, jungčių ir apšvietimo elementų remontas',
      'Komforto ir saugos sistemų elektros sutrikimų diagnostika',
    ],
    processSummary:
      'Nuosekliai patikriname susijusias grandines, jungtis ir maitinimo šaltinius matavimo įranga. Radus tikslią priežastį, aptariame remonto sprendimą ir atliekame darbus.',
  },
  {
    id: 'technine-prieziura',
    number: '05',
    title: 'Techninė priežiūra',
    shortDescription:
      'Reguliari automobilio sistemų patikra, alyvos bei filtrų keitimas ir paruošimas sezonui ar techninei apžiūrai.',
    blueprintVariant: 'maintenance',
    ownerVerificationPending: true,
    symptoms: [
      'Artėja gamintojo rekomenduojamas alyvos ar filtrų keitimo intervalas',
      'Pasikeitė stabdymo pojūtis arba atsirado pašalinių garsų važiuoklėje',
      'Planuojama ilgesnė kelionė arba privalomoji techninė apžiūra',
    ],
    examplesOfWork: [
      'Variklio alyvos, oro, salono ir degalų filtrų keitimas',
      'Stabdžių sistemos, pakabos ir techninių skysčių būklės patikra',
      'Profilaktinė automobilio apžiūra prieš šaltąjį ar šiltąjį sezoną',
    ],
    processSummary:
      'Patikriname pagrindinius automobilio mazgus, kad galimus nusidėvėjimus pastebėtumėte laiku. Apie rastus trūkumus informuojame aiškiai ir rekomenduojame darbų prioritetus.',
  },
  {
    id: 'padangu-prieziura',
    number: '06',
    title: 'Padangų priežiūra',
    shortDescription:
      'Sezoninis padangų keitimas, ratų balansavimas ir protektoriaus bei slėgio patikra patogiam ir saugiam važiavimui.',
    blueprintVariant: 'tires',
    ownerVerificationPending: true,
    symptoms: [
      'Laikas keisti vasarines arba žiemines padangas pagal sezoną',
      'Važiuojant didesniu greičiu jaučiama vairo vibracija',
      'Pastebėtas netolygus padangų nusidėvėjimas arba nuolatinis slėgio kritimas',
    ],
    examplesOfWork: [
      'Sezoninis ratų ir padangų montavimas bei keitimas',
      'Ratų balansavimas ir slėgio patikra',
      'Protektoriaus gylio ir vizualinė padangų būklės apžiūra',
    ],
    processSummary:
      'Prieš sezoninį montavimą patikriname padangų būklę ir ratlankius. Tikslias atliekamas padangų priežiūros paslaugas patvirtiname registruojantis vizitui.',
  },
];

export const WORKSHOP_PRINCIPLES = [
  {
    title: 'Aiškus gedimo paaiškinimas',
    description:
      'Po apžiūros paprastai ir suprantamai paaiškiname, kas sugedo, kodėl tai įvyko ir kokie yra galimi sprendimai.',
  },
  {
    title: 'Darbų derinimas su klientu',
    description:
      'Prieš atliekant remontą ar keičiant detales, apimtys ir tolesni žingsniai visuomet aptariami su automobilio savininku.',
  },
  {
    title: 'Dėmesys automobilio būklei',
    description:
      'Remonto metu vertiname ne tik konkrečią problemą, bet ir bendrą susijusių mazgų būklę, kad pastebėtumėte galimus nusidėvėjimus laiku.',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    id: 'poziuris',
    icon: 'wrench' as const,
    title: 'Profesionalus požiūris',
    description:
      'Kiekvieną automobilį apžiūrime nuosekliai ir orientuojamės į tikslią gedimo priežastį, o ne tik į paviršinius simptomus.',
  },
  {
    id: 'komunikacija',
    icon: 'message' as const,
    title: 'Aiški komunikacija',
    description:
      'Informuojame apie rastus sutrikimus, reikalingus darbus ir vizito eigą be sudėtingo techninio žargono.',
  },
  {
    id: 'susisiekimas',
    icon: 'map' as const,
    title: 'Patogus susisiekimas',
    description:
      'Autoservisas įsikūręs Vilniuje, Savanorių prospekte – patogioje vietoje atvykstant iš įvairių miesto rajonų.',
  },
  {
    id: 'paslaugos',
    icon: 'layers' as const,
    title: 'Įvairios remonto paslaugos',
    description:
      'Nuo kompiuterinės diagnostikos ir elektros darbų iki mechaninio remonto, kėbulo darbų bei techninės priežiūros.',
  },
] as const;

export const REPAIR_PROCESS = [
  {
    step: '01',
    title: 'Susisiekite',
    description:
      'Paskambinkite telefonu arba paruoškite užklausą svetainėje, trumpai aprašydami automobilį ir pastebėtus simptomus.',
  },
  {
    step: '02',
    title: 'Suderinkite vizitą',
    description:
      'Patvirtiname, ar atliekame reikiamus darbus, ir kartu parenkame jums patogų atvykimo laiką.',
  },
  {
    step: '03',
    title: 'Gedimo įvertinimas',
    description:
      'Atvykus apžiūrime automobilį, atliekame diagnostiką ir pateikiame aiškią išvadą apie būklę.',
  },
  {
    step: '04',
    title: 'Remonto darbai',
    description:
      'Suderinus darbų apimtis ir sąlygas, atliekame remontą ir informuojame, kai automobilį galima atsiimti.',
  },
] as const;

/**
 * Palikta tuščia sąmoningai – jokie sugalvoti atsiliepimai nerodomi.
 * Kai turėsite autentiškus Google atsiliepimus su sutikimu publikuoti,
 * įrašykite juos čia ir sekcija juos automatiškai atvaizduos.
 */
export const REVIEWS: ReviewItem[] = [];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'registracija',
    question: 'Kaip užregistruoti automobilį remontui?',
    answer:
      'Patogiausia paskambinti telefonu +370 670 31877. Taip pat galite užpildyti žemiau esančią užklausos formą, nukopijuoti paruoštą tekstą ir persiųsti jį žinute arba pasinaudoti ja pokalbio metu. Vizitas laikomas patvirtintu tik suderinus laiką su autoservisu.',
  },
  {
    id: 'diagnostika',
    question: 'Ar galima atvykti gedimo diagnostikai?',
    answer:
      'Taip, galite susisiekti dėl automobilio būklės patikros ar kompiuterinės diagnostikos. Prieš atvykdami paskambinkite ir trumpai apibūdinkite problemą – taip parinksime tinkamą laiką apžiūrai.',
  },
  {
    id: 'kaina',
    question: 'Kaip sužinoti remonto kainą?',
    answer:
      'Tiksli remonto kaina priklauso nuo automobilio markės, modelio, konkretaus gedimo ir reikalingų detalių. Preliminariai galime pasikonsultuoti telefonu, o tikslesnė sąmata pateikiama po automobilio apžiūros ir diagnostikos.',
  },
  {
    id: 'duomenys',
    question: 'Kokius duomenis pateikti registruojantis?',
    answer:
      'Pravers automobilio markė, modelis, pagaminimo metai (jei žinote), trumpas gedimo ar reikiamos paslaugos aprašymas bei jums patogus susisiekimo telefono numeris ir pageidaujama vizito diena.',
  },
  {
    id: 'vieta',
    question: 'Kur yra autoservisas?',
    answer:
      'Juliaus autodirbtuvės įsikūrusios adresu Savanorių pr. 174A-2, Vilnius. Tikslią vietą ir patogiausią maršrutą galite atsidaryti „Kontaktai“ skiltyje paspaudę „Gauti maršrutą“.',
  },
];
