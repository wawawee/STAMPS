import { AlbumPage, StampItem, CollectionStats } from '../types';

export const ALBUM_PAGES: AlbumPage[] = [
  {
    id: 1,
    title: "Polish & Hungarian Cold War Space Race Issues",
    subtitle: "Ariel-2 British Research Satellite (Poland 1966) & Lunik-2 Moon Probe (Hungary 1959)",
    countrySummary: ["Poland", "Hungary"],
    primaryCategory: "Space & Satellites",
    imagePath: "photo-1",
    stampsCount: 2,
    estimatedPageValueUSD: { low: 3.50, high: 8.00 },
    highlights: [
      "Poland 1966 60 gr - Ariel 2 Satellite (PWPW print)",
      "Hungary 1959 60 f - Soviet Moon Rocket (Lunik 2 impact timestamp 22h 02m 34s)",
      "Clear postmarks with distinct circular postal cancels"
    ],
    notes: "Historically significant astrophilately items celebrating key 1950s-1960s space exploration milestones."
  },
  {
    id: 2,
    title: "Sweden King Gustaf VI Adolf 35 öre Definitive",
    subtitle: "Classic Swedish Monarchy Profile Issue (Slate Blue)",
    countrySummary: ["Sweden"],
    primaryCategory: "Posthorn & Royal Definitives",
    imagePath: "photo-2",
    stampsCount: 1,
    estimatedPageValueUSD: { low: 0.50, high: 2.00 },
    highlights: [
      "35 öre slate blue profile of King Gustaf VI Adolf",
      "Perforated steel-engraved Posten issue",
      "Neat circular postal cancellation mark"
    ],
    notes: "Standard Swedish definitive stamp issued during the 1950s-1960s reign of King Gustaf VI Adolf."
  },
  {
    id: 3,
    title: "Sweden King Gustaf VI Adolf 55 öre Salmon Red",
    subtitle: "Classic Swedish Royal Portrait Definitive",
    countrySummary: ["Sweden"],
    primaryCategory: "Posthorn & Royal Definitives",
    imagePath: "photo-3",
    stampsCount: 1,
    estimatedPageValueUSD: { low: 0.50, high: 2.00 },
    highlights: [
      "55 öre salmon/pink red profile",
      "Clear 1960s Swedish date cancellation handstamp"
    ],
    notes: "Complementary value to the 35 öre slate blue definitive issue."
  },
  {
    id: 4,
    title: "USSR Soviet Science & Space Achievements Album Page",
    subtitle: "1960s USSR Science, CPSU Congress & Map Commemoratives",
    countrySummary: ["USSR"],
    primaryCategory: "Space & Satellites",
    imagePath: "photo-4",
    stampsCount: 10,
    estimatedPageValueUSD: { low: 4.00, high: 9.00 },
    highlights: [
      "1966 4k USSR Blue Map - 'Fast introduction of achievements of science'",
      "1966 4k USSR Red - XXIII Congress of the CPSU (XXIII съезд КПСС)",
      "1961 2k USSR Mother and Child social welfare issue",
      "Early 1960s Soviet space satellite issues"
    ],
    notes: "High-contrast Soviet propaganda and scientific achievement stamps from the Krushchev/Brezhnev era."
  },
  {
    id: 5,
    title: "Topical Mixed Page: DDR Fauna, Trucial Sports & San Marino Olympics",
    subtitle: "East German Wildlife, Middle East Trucial States & 1964 Tokyo Olympics",
    countrySummary: ["DDR", "Sharjah", "San Marino", "Poland", "Australia"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-5",
    stampsCount: 18,
    estimatedPageValueUSD: { low: 3.00, high: 7.00 },
    highlights: [
      "DDR 10 Pf Weasel (Mustela nivalis) & 40 Pf Bat (Fledermaus)",
      "Sharjah 5 Dh Ping-Pong / Table Tennis Olympic issue",
      "San Marino 1964 Tokyo Olympics gymnastics series",
      "Australian 2d King George VI Red Rider"
    ],
    notes: "Eclectic topical assortment featuring nature, international sports competitions, and Middle East collector issues."
  },
  {
    id: 6,
    title: "USSR 100 Years of Russian Postage Stamps (1858-1958) Anniversary Set",
    subtitle: "Complete Historical Postal Transport Jubilee Series & Lenin Commemoratives",
    countrySummary: ["USSR"],
    primaryCategory: "Transport & Postal History",
    imagePath: "photo-6",
    stampsCount: 16,
    estimatedPageValueUSD: { low: 6.00, high: 14.00 },
    highlights: [
      "1958 100th Anniversary set: Troika mail coach (10k), Post train (20k), Post carriage (40k), Steamship (60k), Airplane (1r)",
      "V.I. Lenin 1870-1970 100th Birthday centenary sheet/stamps",
      "Franz Liszt 1961 4k Soviet cultural icon issue",
      "V.I. Lenin 1961 6k profile stamp"
    ],
    notes: "One of the most sought-after Soviet thematic sets celebrating 100 years of the Russian postal system."
  },
  {
    id: 7,
    title: "Hungary Magyar Posta Budapest Zoo & Castle Transport Page",
    subtitle: "Budapest Zoo Animals (1960) & Hungarian Historical Buildings",
    countrySummary: ["Hungary"],
    primaryCategory: "Flora & Fauna",
    imagePath: "photo-7",
    stampsCount: 14,
    estimatedPageValueUSD: { low: 4.00, high: 10.00 },
    highlights: [
      "1960 Budapest Zoo Set: 30f Bison, 80f Tiger, 60f Elephant, 50f Rhino",
      "1.40 Ft Hungarian Ikarus Bus transport issue",
      "Siklósi vár Hungarian castle pictorials"
    ],
    notes: "Vibrant Hungarian gravure printing showcasing wildlife preservation and architectural landmarks."
  },
  {
    id: 8,
    title: "Norway Classic Posthorn & Royal Monarchy Collection",
    subtitle: "Norwegian Posthorn Definitives & Official Overprints (Offentlig Sak)",
    countrySummary: ["Norway"],
    primaryCategory: "Posthorn & Royal Definitives",
    imagePath: "photo-8",
    stampsCount: 52,
    estimatedPageValueUSD: { low: 8.00, high: 18.00 },
    highlights: [
      "Classic Posthorn series: 2 öre to 80 öre (multi-color variants)",
      "'OFF. SAK' official government mail overprints",
      "200 Years Population Census 1969 (65 öre)",
      "Norges Bank 150 Years (1816-1966) jubilee series",
      "King Olav V profile definitives"
    ],
    notes: "The iconic Norwegian Posthorn design is the world's longest continuously used stamp motif (since 1872)."
  },
  {
    id: 9,
    title: "USSR & Eastern European Sports, Chess & Aviation Page",
    subtitle: "1948 Chess World Championship, 1958 Stockholm World Cup & Soviet Spartakiad",
    countrySummary: ["USSR", "Bulgaria", "Romania"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-9",
    stampsCount: 17,
    estimatedPageValueUSD: { low: 7.00, high: 15.00 },
    highlights: [
      "1948 USSR 30k World Chess Championship Moscow-The Hague",
      "1958 USSR 40k World Cup Football Stockholm issue",
      "1949 USSR 40k Bicycling Championship",
      "1956 & 1959 USSR Spartakiad of Nations (Swimming, Yachting, Horse Jumping)",
      "1951 USSR 40k DOSAAF Parachute & Aviation flag issue"
    ],
    notes: "Outstanding vintage Soviet sports collection capturing USSR athletic dominance during the early Cold War era."
  },
  {
    id: 10,
    title: "Finland Suomi Presidents, Mannerheim & Maritime Page",
    subtitle: "Finnish Presidential Portraits, Red Cross & 1972 Tall Ships Race",
    countrySummary: ["Finland"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-10",
    stampsCount: 22,
    estimatedPageValueUSD: { low: 5.00, high: 11.00 },
    highlights: [
      "President Urho Kekkonen 0.40 mk profile issue",
      "Field Marshal Mannerheim Red Cross charity series",
      "Suomen Pankki (Bank of Finland 1811-1961) 15 mk issue",
      "1972 Tall Ships Race 0.50 mk sailing ship issue"
    ],
    notes: "Comprehensive overview of Finnish history, statehood, and Baltic maritime heritage."
  },
  {
    id: 11,
    title: "USSR Architecture & Kremlins Monuments Series (1967-1971)",
    subtitle: "Russian Kremlins, Historical Monasteries & Central Asian Silk Road Monuments",
    countrySummary: ["USSR"],
    primaryCategory: "Architecture & Monuments",
    imagePath: "photo-11",
    stampsCount: 20,
    estimatedPageValueUSD: { low: 5.00, high: 12.00 },
    highlights: [
      "Moscow Kremlin & Kutafya Tower 1967 (4k)",
      "Smolensk Kremlin Fortress (12k)",
      "Novgorod Kremlin & Pskov Fortress (16k)",
      "Samarkand Gur-e-Amir & Shahi Zinda Mausoleums (250k / 6k)"
    ],
    notes: "Detailed architectural engravings celebrating ancient Russian fortresses and Silk Road heritage."
  },
  {
    id: 12,
    title: "Hungary Flora, Fauna & Triangular/Square Airmail Porto Issues",
    subtitle: "Hungarian Botanical Series & Airmail Postage Due Stamps",
    countrySummary: ["Hungary"],
    primaryCategory: "Flora & Fauna",
    imagePath: "photo-12",
    stampsCount: 21,
    estimatedPageValueUSD: { low: 3.50, high: 8.00 },
    highlights: [
      "Triangular & Diamond-shaped botanical issues (Vitifolia, Linum, etc.)",
      "Porto / Postage Due square issues (2, 4, 6, 8, 10, 20, 30 fillér)",
      "Hungarian Red Cross children welfare issues (1863-1963)"
    ],
    notes: "Unique geometric stamp formats highly popular among thematic collectors."
  },
  {
    id: 13,
    title: "German States, Third Reich & DDR Historical Page",
    subtitle: "1947 Leipzig Fair, Deutsches Reich Hitler Head, DDR Antifascist Martyrs & Porcelain",
    countrySummary: ["Germany", "DDR"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-13",
    stampsCount: 22,
    estimatedPageValueUSD: { low: 6.00, high: 15.00 },
    highlights: [
      "1944 Deutsches Reich 120 Pf Hitler Head definitive (cancelled)",
      "1947 Allied Occupation Leipzig Fair (12 Pf red)",
      "Berlin Notopfer Emergency 2 Pf Tax Stamps",
      "DDR Meissner Porzellan (Meissen Porcelain) 1960 series",
      "DDR Antifascist Martyrs (Tilde Klose, Charlotte Eisenblätter, Rudolf Renner)",
      "Mozart 'Eine Kleine Nachtmusik' 10 Pf issue"
    ],
    notes: "Fascinating twentieth-century German political and postal transitions from Weimar to WWII to DDR."
  },
  {
    id: 14,
    title: "Space Exploration, Tropical Animals & Water Sports Page",
    subtitle: "Soviet Vostok Space Probes, Albanian Space Stamps & Hungarian Marine Life",
    countrySummary: ["USSR", "Albania", "Hungary"],
    primaryCategory: "Space & Satellites",
    imagePath: "photo-14",
    stampsCount: 25,
    estimatedPageValueUSD: { low: 4.50, high: 10.00 },
    highlights: [
      "1962 USSR 40k Vostok Space Flight issue",
      "Albanian (Shqiperia) Space Probes & Satellite series",
      "Hungarian Aquarist Fish & Butterfly series (30f, 40f)",
      "1956 & 1960 Olympic Water Sports & Rowing series"
    ],
    notes: "Cold War thematic interplay between Eastern European space achievements and nature topicals."
  },
  {
    id: 15,
    title: "Norway Posthorn Definitive Deep Collection Page A",
    subtitle: "Color Variations, Higher Values & Royalty Commemoratives",
    countrySummary: ["Norway"],
    primaryCategory: "Posthorn & Royal Definitives",
    imagePath: "photo-15",
    stampsCount: 48,
    estimatedPageValueUSD: { low: 6.00, high: 14.00 },
    highlights: [
      "Full spectrum of Posthorn values: 2 öre green to 5 Kr high value",
      "King Olav V profile issues in multiple colors",
      "1960 & 1969 EUROPA CEPT issues",
      "1966 Oslo World Ski Championships series"
    ],
    notes: "Well-sorted Norwegian postal history display with distinct shade and watermark variations."
  },
  {
    id: 16,
    title: "Norway Posthorn & Commemorative Master Page B",
    subtitle: "High Density Posthorn Postal Cancellations & Red Cross Issues",
    countrySummary: ["Norway"],
    primaryCategory: "Posthorn & Royal Definitives",
    imagePath: "photo-16",
    stampsCount: 56,
    estimatedPageValueUSD: { low: 7.00, high: 16.00 },
    highlights: [
      "Extensive Posthorn run: 1 öre through 10 Kr values",
      "Red Cross 'Hjelp' charity overprints",
      "1968 Lutheran Church 100 Year Anniversary issue",
      "Manglerud & Oslo town postmarks"
    ],
    notes: "Dense philatelic study page ideal for postmark and cancellation collectors (Poststempler)."
  },
  {
    id: 17,
    title: "Middle Eastern Trucial States Topical Pictorials Page",
    subtitle: "Fujeira, Ajman, Sharjah & Ras Al-Khaimah Cats, Dogs & Space",
    countrySummary: ["TRUCIAL_STATES", "Sharjah", "Ajman", "Fujairah"],
    primaryCategory: "Flora & Fauna",
    imagePath: "photo-17",
    stampsCount: 20,
    estimatedPageValueUSD: { low: 3.00, high: 7.00 },
    highlights: [
      "Trucial States Domestic Cats series: Persian, Siamese, Tabby",
      "Breeds of Dogs: Beagle, Cocker Spaniel, Greyhound",
      "Wild Horses & Space Exploration large pictorials",
      "Arab League & UN Freedom Day issues"
    ],
    notes: "Classic 1960s-1970s 'Dunes' topical issues created primarily for worldwide thematic stamp collectors."
  },
  {
    id: 18,
    title: "USSR Winter & Summer Olympic Games Master Page",
    subtitle: "1964 Innsbruck Winter Olympics & 1964 Tokyo Summer Olympics Soviet Champions",
    countrySummary: ["USSR"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-18",
    stampsCount: 30,
    estimatedPageValueUSD: { low: 6.50, high: 15.00 },
    highlights: [
      "1964 Innsbruck Winter Olympics: Ice Hockey, Figure Skating, Speed Skating",
      "1964 Tokyo Summer Olympics: Gymnastics, Weightlifting, Wrestling, Boxing",
      "Soviet Aviation, Glider & Parachute sports series",
      "1962 Arctic Polar Bear fauna issue"
    ],
    notes: "Celebrates Soviet Olympic dominance during the golden age of Cold War athletic rivalry."
  },
  {
    id: 19,
    title: "Loose Stamps Accumulation & Nobel Prize Series",
    subtitle: "Swedish Nobel Prize Commemoratives & International Loose Stamps",
    countrySummary: ["Sweden", "Poland", "Hungary", "USSR", "Australia"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-19",
    stampsCount: 28,
    estimatedPageValueUSD: { low: 4.00, high: 9.00 },
    highlights: [
      "Sweden Nobel Prize Laureate issues (Röntgen, Van't Hoff, Pavlov - 30/50 öre)",
      "Poland 1966 Space Satellite Ariel-2 (60 gr)",
      "Australia 1969 Christmas 5c issue",
      "Hungary Honey Bee & Honeycomb issue"
    ],
    notes: "Loose unmounted collection featuring scientific achievements, Nobel history, and thematic topicals."
  },
  {
    id: 20,
    title: "USSR 1972 50th Anniversary Golden State Emblem Souvenir Sheet",
    subtitle: "Golden Embossed Soviet Coat of Arms & 15 USSR Republic Flags (1922-1972 Jubilee)",
    countrySummary: ["USSR"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-20",
    stampsCount: 1,
    estimatedPageValueUSD: { low: 4.50, high: 10.00 },
    highlights: [
      "50k Central perforated stamp with gold embossed Soviet State Emblem (Coat of Arms)",
      "15 Colorful flags of all USSR Soviet Socialist Republics (RSFSR, Ukraine, Belarus, Uzbekistan, Kazakhstan, etc.)",
      "Moscow Central Post Office 'МОСКВА ПОЧТАМТ' 1972 first day postmark"
    ],
    notes: "Commemorative souvenir sheet celebrating 50 years since the 1922 Treaty on the Creation of the USSR."
  },
  {
    id: 21,
    title: "Poland 1964 Tokyo Olympics Boxing Gold Medals Embossed Sheet",
    subtitle: "Medale Olimpijskie Tokio 1964 - 8 Gold Foil Boxing Champions Commemoratives",
    countrySummary: ["Poland"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-21",
    stampsCount: 8,
    estimatedPageValueUSD: { low: 6.00, high: 14.00 },
    highlights: [
      "8 Gold foil embossed 40 gr stamps depicting Olympic Boxing finalists",
      "Two large gold embossed medals for Tokyo 1964 Olympic Boxing Champions",
      "Bydgoszcz philatelic cancellation handstamp"
    ],
    notes: "Sought-after Polish Olympic souvenir sheet honoring Marian Kasprzyk, Józef Grudzień, and Jerzy Kulej."
  },
  {
    id: 22,
    title: "USSR 100 Years of Russian Postage Stamps (1858-1958) Deep Collection",
    subtitle: "Russian Post Transport History, TU-114 Turboprop & TU-104 Jet Airmail Issues",
    countrySummary: ["USSR"],
    primaryCategory: "Transport & Postal History",
    imagePath: "photo-22",
    stampsCount: 18,
    estimatedPageValueUSD: { low: 8.00, high: 18.00 },
    highlights: [
      "Full 1858-1958 Centenary set: Post troika (10k), Post coach (20k), Telegraph (40k), Post station (60k)",
      "TU-114 Turboprop Airliner (1 Rbl) & TU-104 Jet Airliner (40k)",
      "Moscow Air Routes Map (60k) showing flight paths to Prague, Peking, Khabarovsk",
      "Lenin 100th Birthday centenary & V.I. Lenin quotes"
    ],
    notes: "Core historical philatelic assembly capturing Soviet aviation, postal history, and state transport leadership."
  },
  {
    id: 23,
    title: "Romania & Hungary Transport, Aviation, Rail & Radio Telescope Page",
    subtitle: "Hungarian Train Postal Sorters, Tram Cars, Radio Telescope & Romanian Seaplanes",
    countrySummary: ["Romania", "Hungary", "Sweden", "Poland"],
    primaryCategory: "Transport & Postal History",
    imagePath: "photo-23",
    stampsCount: 16,
    estimatedPageValueUSD: { low: 4.50, high: 11.00 },
    highlights: [
      "Magyar Posta 3Ft Mail Train Sorters & 50f Locomotive",
      "Magyar Posta 1Ft Radio Telescope Antenna satellite receiver dish",
      "Poşta Română 3.50L Seaplane & 1.75L Motornava Transilvania",
      "Sweden 25ö Christopher Polhem inventor commemorative & Polska Silesian Planetarium"
    ],
    notes: "Detailed transportation and technology topical page highlighting Cold War Eastern European infrastructure."
  },
  {
    id: 24,
    title: "Bulgaria & USSR Vintage Sports, Chess & Gymnastics Page (1948-1959)",
    subtitle: "1948 Moscow World Chess, 1958 Stockholm World Cup & Soviet Spartakiad Games",
    countrySummary: ["USSR", "Bulgaria", "Romania"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-24",
    stampsCount: 20,
    estimatedPageValueUSD: { low: 7.50, high: 16.00 },
    highlights: [
      "1948 USSR 30k World Chess Championship Moscow-The Hague",
      "1958 USSR 40k Stockholm World Cup Football issue",
      "1949 USSR 40k Bicycling Championship & DOSAAF Aviation Parachute issue",
      "1955-1959 Soviet Spartakiad series: Wrestling, Yachting, Diving, Ice Hockey, Skiing"
    ],
    notes: "Historic vintage athletic page documenting Soviet sports dominance across international tournaments."
  },
  {
    id: 25,
    title: "Equatorial Guinea Space, Navy Warships & Lunar Probes Page",
    subtitle: "Conquista de Venus Space Station, ORP Garland Destroyer & Explorer-1 Lunar Landers",
    countrySummary: ["Equatorial Guinea", "Poland", "Paraguay", "Ajman", "Romania"],
    primaryCategory: "Space & Satellites",
    imagePath: "photo-25",
    stampsCount: 22,
    estimatedPageValueUSD: { low: 5.00, high: 12.00 },
    highlights: [
      "Equatorial Guinea Conquista de Venus Space Probe & Satellite",
      "Polska 250 zł Polish Navy Destroyer ORP Garland (1939-1945)",
      "Ajman 30Dh Explorer-1 & 1 Ri. Surveyor-7 Lunar Landers on the Moon",
      "Poşta Română 60 Bani Vipera Ammodytes Snake fauna issue"
    ],
    notes: "Extensive space exploration, naval history, and tropical wildlife pictorial assemblage."
  },
  {
    id: 26,
    title: "USSR Architecture & Kremlin Monasteries Monuments Page",
    subtitle: "Ulyanovsk Lenin Memorial, Moscow Kremlin Towers, Silk Road & Samarkand Architecture",
    countrySummary: ["USSR"],
    primaryCategory: "Architecture & Monuments",
    imagePath: "photo-26",
    stampsCount: 21,
    estimatedPageValueUSD: { low: 5.00, high: 11.50 },
    highlights: [
      "Ulyanovsk V.I. Lenin Birthplace Memorial Hall (4k deep red)",
      "Moscow Kremlin Kutafya Tower & Arsenal Fortress walls",
      "Silk Road Architectural Treasures: Samarkand Gur-e-Amir Mausoleum & Bukhara Madrasah",
      "Leningrad Bridges & Novgorod Kremlin Fortress"
    ],
    notes: "Intricate Soviet architectural line-engravings celebrating historic Russian and Central Asian monuments."
  },
  {
    id: 27,
    title: "Trucial States Dogs, Bobsleigh, Churchill & Munich Olympics Page",
    subtitle: "Um Al Qiwain Pedigree Dogs, Kathiri Grenoble Bobsleigh & Churchill Easel Painting",
    countrySummary: ["TRUCIAL_STATES", "Kathiri", "Um Al Qiwain", "Paraguay", "Mongolia"],
    primaryCategory: "Flora & Fauna",
    imagePath: "photo-27",
    stampsCount: 19,
    estimatedPageValueUSD: { low: 4.00, high: 9.00 },
    highlights: [
      "Um Al Qiwain Springer Spaniel (2.50 Rls) & Bloodhound (75 Dh) pedigree dogs",
      "Kathiri State of Seiyun 1968 Grenoble Winter Olympics Bobsleigh (100 fils)",
      "Kathiri Sir Winston Churchill painting at easel commemorative",
      "Paraguay 1972 Munich Olympic Swimming, Cycling & Decathlon"
    ],
    notes: "Classic Arabian Peninsula pictorial issues produced for international thematic collectors in the late 1960s."
  },
  {
    id: 28,
    title: "USSR Olympics & Winter Sports Master Page",
    subtitle: "1964 Innsbruck Winter Games, Figure Skating, Glider Aviation & Polar Bears",
    countrySummary: ["USSR", "Sweden"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-28",
    stampsCount: 26,
    estimatedPageValueUSD: { low: 6.00, high: 14.00 },
    highlights: [
      "1964 Innsbruck Winter Olympics: Ice Hockey, Speed Skating, Figure Skating, Skiing",
      "USSR Aviation & Glider Sports (Занимайтесь авиамодельным и парашютным спортом)",
      "1965 USSR 4k Polar Bear (Белый медведь) fauna issue",
      "Sweden 55 öre Royal Warship Wasa (1628) historic issue"
    ],
    notes: "Premier Soviet winter athletics display paired with Nordic naval history."
  },
  {
    id: 29,
    title: "Finland Suomi Statehood, Mannerheim & Maritime Page",
    subtitle: "President Kekkonen, Mannerheim Red Cross, Bank of Finland & Tall Ships Race",
    countrySummary: ["Finland"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-29",
    stampsCount: 24,
    estimatedPageValueUSD: { low: 5.50, high: 12.00 },
    highlights: [
      "President Urho Kekkonen 0.40 mk definitive issue",
      "Field Marshal Mannerheim Red Cross charity series",
      "1972 Tall Ships Race (0.50 mk) sailing ship issue",
      "Suomen Pankki (Bank of Finland 1811-1961) 15 mk issue & Historic Tornio Church"
    ],
    notes: "Fine Finnish philatelic documentation of Scandinavian statehood, post-war leadership, and Baltic sailing."
  },
  {
    id: 30,
    title: "USSR Wildlife, Fur Animals & XVII Century Postal History Page",
    subtitle: "Soviet Ermine, Flying Squirrel, Muskrat & 1965 XVII Century Mail Coach Series",
    countrySummary: ["USSR", "Romania"],
    primaryCategory: "Flora & Fauna",
    imagePath: "photo-30",
    stampsCount: 24,
    estimatedPageValueUSD: { low: 5.00, high: 11.00 },
    highlights: [
      "Soviet Fur Animals fauna series: Ermine (12k), Flying Squirrel (4k), Muskrat (10k)",
      "1965 History of Postal Service series: XVII Century Mail Coach & Post Riders",
      "Lenin at Kremlin 1965 commemorative & 1961 Soviet Space Rocket orbit trajectory",
      "Poşta Română 1330 Battle of Posada victory issue"
    ],
    notes: "Sublime combination of Soviet wildlife conservation and ancient Russian postal transport history."
  },
  {
    id: 31,
    title: "Soviet State, CPSU Congresses & Industrial Progress Page",
    subtitle: "1966 Scientific Progress Map, XXIII CPSU Congress & Georgian SSR Commemoratives",
    countrySummary: ["USSR"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-31",
    stampsCount: 16,
    estimatedPageValueUSD: { low: 4.50, high: 10.00 },
    highlights: [
      "1966 4k USSR Map 'Fast Introduction of Achievements of Science into Industry'",
      "1966 4k XXIII Congress of the CPSU (XXIII съезд КПСС)",
      "40k Georgian SSR 40th Anniversary & 1961 Mother and Child social welfare issue",
      "Kamchatka Valley of Geysers natural phenomenon issue"
    ],
    notes: "Powerful propaganda and economic planned-industry commemoratives from the Soviet era."
  },
  {
    id: 32,
    title: "Loose Stamps Selection: Horse Jumping, Discus Thrower & Danube Ship",
    subtitle: "DDR 1974 Horse Jumping, Upper Yafa Discus Thrower & Danube Commission Boat",
    countrySummary: ["DDR", "South Arabia", "Um Al Qiwain", "Hungary"],
    primaryCategory: "Olympics & Sports",
    imagePath: "photo-32",
    stampsCount: 4,
    estimatedPageValueUSD: { low: 2.00, high: 5.50 },
    highlights: [
      "DDR 1974 10 Pf Horse Jumping (Internationaler Kongress für Pferdezucht)",
      "State of Upper Yafa 75 Fils Discobolus / Discus Thrower Olympic sculpture",
      "Um Al Qiwain WD 314 Jet Fighter Aircraft airmail issue",
      "Magyar Posta 60f Danube Commission (Дунайская Комиссия 1973) river boat"
    ],
    notes: "Select unmounted topical stamps showcasing equestrian sports, Olympic art, and international diplomacy."
  },
  {
    id: 33,
    title: "International Master Stock Page: Hermitage Art, Space Probe & Olympic Boxing",
    subtitle: "Hermitage Michelangelo Sculpture, Toucan, Equatorial Guinea Venus & Olympic Judo",
    countrySummary: ["USSR", "Poland", "Equatorial Guinea", "Cuba", "Australia"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-33",
    stampsCount: 26,
    estimatedPageValueUSD: { low: 5.00, high: 12.00 },
    highlights: [
      "USSR 1975 6k Hermitage Museum Michelangelo 'Crouching Boy' sculpture",
      "Polska 0.90 gr Toco Toucan (Ramphastos toco) bird fauna issue",
      "Equatorial Guinea Conquista de Venus Space Satellite Probe",
      "Cuba 1976 XXI Montreal Olympic Games Judo series"
    ],
    notes: "Diverse international stock sheet spanning fine arts, tropical ornithology, space exploration, and Olympic judo."
  },
  {
    id: 34,
    title: "Switzerland Helvetia 1971 Radio-Telecom Jubilee Philatelic Cover",
    subtitle: "40c Radio-Suisse S.A. 50th Anniversary Postal Envelope Cover",
    countrySummary: ["Switzerland"],
    primaryCategory: "Historical & Anniversaries",
    imagePath: "photo-34",
    stampsCount: 1,
    estimatedPageValueUSD: { low: 3.00, high: 8.00 },
    highlights: [
      "Switzerland Helvetia 40c '50 Ans de Télécommunications par Radio-Suisse S.A.'",
      "Courvoisier S.A. high-precision printing on envelope cover",
      "Clear original cancellation handstamp 'BERN 3.9.71'",
      "Clean geometric radio network star design"
    ],
    notes: "Authentic 1971 Swiss radio communications jubilee cover postmarked in Bern."
  }
];

export const INDIVIDUAL_STAMPS: StampItem[] = [
  {
    id: "stamp-1",
    title: "Poland Ariel-2 British Research Satellite (60 gr)",
    country: "Poland (Polska)",
    countryCode: "POLAND",
    year: 1966,
    denomination: "60 gr",
    category: "Space & Satellites",
    condition: "Used / Cancelled",
    description: "Features the Ariel-2 research satellite launched in 1964 in cooperation with the UK and USA. Printed by PWPW in Warsaw.",
    historicalContext: "Part of the Polish 1966 Space Exploration issue showcasing international satellites during the height of the Space Race.",
    estimatedValueLowUSD: 0.50,
    estimatedValueHighUSD: 1.50,
    rarityTier: "Common",
    postmarkInfo: "Circular black postmark cancellation on lower corner",
    imageId: 1,
    tags: ["Satellite", "Space", "PWPW", "Poland", "1966"]
  },
  {
    id: "stamp-2",
    title: "Hungary Soviet Moon Rocket Lunik-2 (60 f)",
    country: "Hungary (Magyar Posta)",
    countryCode: "HUNGARY",
    year: 1959,
    denomination: "60 f",
    category: "Space & Satellites",
    condition: "Used / Cancelled",
    description: "Celebrates the Soviet Lunik 2 probe reaching the Moon on September 13, 1959, with red overprint timestamp '22h 02m 34s'.",
    historicalContext: "Lunik 2 was the first human-made object to reach the surface of the Moon. Highly prized milestone issue.",
    estimatedValueLowUSD: 1.50,
    estimatedValueHighUSD: 4.00,
    rarityTier: "Notable Collector Interest",
    postmarkInfo: "Red overprint with exact landing timestamp 22h 02m 34s + black postal cancellation",
    imageId: 1,
    tags: ["Moon Probe", "Lunik 2", "Space", "Hungary", "1959", "Overprint"]
  },
  {
    id: "stamp-3",
    title: "USSR 1972 50th Anniversary Soviet Republics Souvenir Sheet",
    country: "USSR (СССР)",
    countryCode: "USSR",
    year: 1972,
    denomination: "50k",
    category: "Historical & Anniversaries",
    condition: "Postally Cancelled Souvenir Sheet",
    description: "Centrally features a 50k stamp with gold embossed Soviet State Emblem surrounded by 15 colorful flags of all Soviet Republics.",
    historicalContext: "Issued for the 50th Jubilee of the Soviet Union (1922-1972).",
    estimatedValueLowUSD: 4.50,
    estimatedValueHighUSD: 10.00,
    rarityTier: "Scarce",
    postmarkInfo: "First Day Cancellation 'МОСКВА ПОЧТАМТ 1972'",
    imageId: 20,
    tags: ["USSR", "Souvenir Sheet", "Flags", "Emblem", "1972"]
  },
  {
    id: "stamp-4",
    title: "Poland 1964 Tokyo Olympics Boxing Gold Medals Sheet",
    country: "Poland (Polska)",
    countryCode: "POLAND",
    year: 1964,
    denomination: "8 x 40 gr",
    category: "Olympics & Sports",
    condition: "Mint / Cancelled Sheet",
    description: "Gold embossed souvenir block displaying 8 boxing stamps and two large gold medal medallions.",
    historicalContext: "Commemorates the legendary Polish boxing team victories at Tokyo 1964 Olympics.",
    estimatedValueLowUSD: 6.00,
    estimatedValueHighUSD: 14.00,
    rarityTier: "Notable Collector Interest",
    postmarkInfo: "Bydgoszcz postmark cancel on lower corner",
    imageId: 21,
    tags: ["Poland", "Tokyo 1964", "Boxing", "Gold Medal", "Olympics"]
  },
  {
    id: "stamp-5",
    title: "USSR TU-114 Turboprop Airliner Airmail (1 Rbl)",
    country: "USSR (СССР)",
    countryCode: "USSR",
    year: 1958,
    denomination: "1 Rbl",
    category: "Transport & Postal History",
    condition: "Used / Cancelled",
    description: "Depicts the massive Soviet Tupolev TU-114 long-range turboprop airliner flying over Moscow air routes.",
    historicalContext: "Issued in the 1958 Russian Postage Centenary series celebrating Soviet civil aviation.",
    estimatedValueLowUSD: 2.00,
    estimatedValueHighUSD: 5.50,
    rarityTier: "Uncommon",
    postmarkInfo: "Clean postal cancel on top wing",
    imageId: 22,
    tags: ["USSR", "Airliner", "TU-114", "Airmail", "1958"]
  },
  {
    id: "stamp-6",
    title: "Um Al Qiwain Springer Spaniel Pedigree Dog (2.50 Rls)",
    country: "Um Al Qiwain",
    countryCode: "TRUCIAL_STATES",
    year: 1969,
    denomination: "2.50 Rls",
    category: "Flora & Fauna",
    condition: "Unmounted Mint",
    description: "Large vibrant pictorial stamp depicting a purebred English Springer Spaniel in nature.",
    historicalContext: "Part of the popular Trucial States dog breed series produced for worldwide thematic album builders.",
    estimatedValueLowUSD: 0.80,
    estimatedValueHighUSD: 2.20,
    rarityTier: "Common",
    postmarkInfo: "Unused mint with full gum",
    imageId: 27,
    tags: ["Dogs", "Springer Spaniel", "Trucial States", "Fauna"]
  },
  {
    id: "stamp-7",
    title: "Switzerland Helvetia Radio-Telecom 50th Anniversary Cover",
    country: "Switzerland (Helvetia)",
    countryCode: "SWITZERLAND",
    year: 1971,
    denomination: "40 c",
    category: "Historical & Anniversaries",
    condition: "On Postal Cover",
    description: "Swiss postal envelope cover commemorating 50 years of Radio-Suisse S.A. telecommunications.",
    historicalContext: "Printed by Courvoisier S.A. with geometric radio star trajectory artwork.",
    estimatedValueLowUSD: 3.00,
    estimatedValueHighUSD: 8.00,
    rarityTier: "Uncommon",
    postmarkInfo: "Authentic BERN 3.9.71 circular postmark cancel",
    imageId: 34,
    tags: ["Switzerland", "Radio", "Telecom", "Cover", "1971"]
  }
];

export const COLLECTION_STATS: CollectionStats = {
  totalPages: 34,
  totalStampsEstimated: 780,
  estimatedTotalValueLow: 55.00,
  estimatedTotalValueHigh: 120.00,
  topCountries: [
    { name: "USSR (СССР)", count: 285, percentage: 36.5 },
    { name: "Norway (Norge)", count: 180, percentage: 23.1 },
    { name: "Hungary (Magyar Posta)", count: 110, percentage: 14.1 },
    { name: "Poland (Polska)", count: 65, percentage: 8.3 },
    { name: "Finland (Suomi)", count: 48, percentage: 6.2 },
    { name: "Middle East / Trucial States", count: 42, percentage: 5.4 },
    { name: "Germany & DDR", count: 32, percentage: 4.1 },
    { name: "Other Countries", count: 18, percentage: 2.3 }
  ],
  categoryBreakdown: [
    { category: "Posthorn & Royal Definitives", count: 210 },
    { category: "Historical & Anniversaries", count: 145 },
    { category: "Olympics & Sports", count: 138 },
    { category: "Space & Satellites", count: 82 },
    { category: "Transport & Postal History", count: 76 },
    { category: "Flora & Fauna", count: 72 },
    { category: "Architecture & Monuments", count: 57 }
  ]
};
