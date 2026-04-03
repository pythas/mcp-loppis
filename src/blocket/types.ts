export const SORT_ORDERS = [
  "RELEVANCE",
  "PRICE_DESC",
  "PRICE_ASC",
  "PUBLISHED_DESC",
  "PUBLISHED_ASC",
] as const;

export type SortOrder = (typeof SORT_ORDERS)[number];

export const LOCATIONS = [
  "BLEKINGE",
  "DALARNA",
  "GOTLAND",
  "GAVLEBORG",
  "HALLAND",
  "JAMTLAND",
  "JONKOPING",
  "KALMAR",
  "KRONOBERG",
  "NORRBOTTEN",
  "SKANE",
  "STOCKHOLM",
  "SODERMANLAND",
  "UPPSALA",
  "VARMLAND",
  "VASTERBOTTEN",
  "VASTERNORRLAND",
  "VASTMANLAND",
  "VASTRA_GOTALAND",
  "OREBRO",
  "OSTERGOTLAND",
] as const;

export type Location = (typeof LOCATIONS)[number];

export const CATEGORIES = [
  "AFFARSVERKSAMHET",
  "DJUR_OCH_TILLBEHOR",
  "ELEKTRONIK_OCH_VITVAROR",
  "FORDONSTILLBEHOR",
  "FRITID_HOBBY_OCH_UNDERHALLNING",
  "FORALDRAR_OCH_BARN",
  "KLADER_KOSMETIKA_OCH_ACCESSOARER",
  "KONST_OCH_ANTIKT",
  "MOBLER_OCH_INREDNING",
  "SPORT_OCH_FRITID",
  "TRADGARD_OCH_RENOVERING",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const SUB_CATEGORIES = [
  "BUTIK_OCH_DETALJHANDEL",
  "CONTAINRAR_OCH_BARACKER",
  "DOMANER_OCH_SAJTER",
  "HALSA_OCH_FORSTA_HJALPEN",
  "JORDBRUK",
  "KONTORSUTRUSTNING_OCH_INREDNING",
  "LAST_OCH_TRANSPORT",
  "MASKINUTRUSTNING_OCH_RESERVDELAR",
  "SCEN",
  "STORKOK_OCH_RESTAURANG",
  "VERKSTAD_BYGG_OCH_KONSTRUKTION",
  "BILDELAR_OCH_TILLBEHOR",
  "HUSVAGNS_OCH_HUSBILSDELAR",
  "SLAP_OCH_TRAILER",
  "BATDELAR_OCH_TILLBEHOR",
  "AKVARIUM",
  "BURAR",
  "FISKAR",
  "FODER_DJURVARD_KENNLAR_OCH_STALL",
  "FAGLAR",
  "GNAGARE_OCH_KANINER",
  "HUNDAR",
  "HUNDTILLBEHOR",
  "HAST_OCH_RIDUTRUSTNING",
  "HASTAR",
  "KATTER",
  "KATTILLBEHOR",
  "LANTBRUKSDJUR",
  "REPTILER",
  "SPINDLAR_OCH_INSEKTER",
  "OVRIGA_DJUR",
  "OVRIGA_DJURTILLBEHOR",
  "DATORER",
  "FOTO_OCH_VIDEO",
  "HUSHALLSAPPARATER",
  "LJUD_OCH_BILD",
  "PERSONVARD",
  "TELEFONER_OCH_TILLBEHOR",
  "TV_SPEL_OCH_SPELKONSOLER",
  "VITVAROR",
  "ATV_RESERVDELAR",
  "MC_UTRUSTNING_OCH_RESERVDELAR",
  "BILJETTER_OCH_RESOR",
  "BOCKER_OCH_TIDNINGAR",
  "HANTVERK",
  "MAT_OCH_DRYCK",
  "MODELLER_OCH_BYGGSATSER",
  "MUSIK_OCH_FILM",
  "MUSIKINSTRUMENT",
  "RADIOSTYRDA_ENHETER",
  "SAMLAROBJEKT",
  "SALLSKAPS_OCH_BRADSPEL",
  "BARNBOCKER",
  "BARNKLADER",
  "BARNMOBLER",
  "BARNSKOR",
  "BARNTILLBEHOR_OCH_SAKERHET",
  "BARNVAGNAR",
  "BILBARNSTOLAR_OCH_BABYSKYDD",
  "GRAVIDKLADER",
  "INREDNING_TILL_BARNRUM",
  "LEKSAKER",
  "ACCESSOARER",
  "DAMKLADER",
  "GLASOGON_OCH_SOLGLASOGON",
  "HERRKLADER",
  "HUD_HAR_OCH_KROPPSVARD",
  "KLOCKOR_OCH_ARMBANDSUR",
  "KOSMETIK",
  "MASKERADKLADER",
  "SKOR",
  "SMYCKEN_OCH_SMYCKESFORVARING",
  "VASKOR_OCH_PLANBOCKER",
  "ANTIKA_MOBLER",
  "KERAMIK_PORSLIN_OCH_GLAS",
  "KONST",
  "SILVERFOREMAL_OCH_SILVERBESTICK",
  "OVRIGA_ANTIKVITETER",
  "BORD_OCH_STOLAR",
  "DEKORATION_OCH_PRYDNADER",
  "GARDEROBER_OCH_FORVARING",
  "HYLLOR_OCH_BYRAER",
  "KOKSUTRUSTNING_OCH_PORSLIN",
  "LAMPOR",
  "MATTOR_OCH_TEXTILIER",
  "PYNT_TILL_HOGTIDER_OCH_FEST",
  "SOFFOR_OCH_FATOLJER",
  "SANGAR_OCH_MADRASSER",
  "OVRIGA_MOBLER_OCH_INREDNING",
  "BOLLSPORTER",
  "CYKEL",
  "EXTREMSPORT",
  "GOLF",
  "JAKT_FISKE_OCH_CAMPING",
  "KOSTTILLSKOTT",
  "RULLSKRIDSKOR_ISHOCKEY_OCH_KONSTAKNING",
  "SKYTTE",
  "SUPPORTERPRODUKTER",
  "TRANINGSKLOCKOR_OCH_AKTIVITETSARMBAND",
  "TRANINGSKLADER_OCH_SKOR",
  "TRANINGSUTRUSTNING",
  "VATTENSPORT",
  "VINTERSPORT",
  "OVRIGA_SPORTER",
  "BADRUM_OCH_BASTU",
  "BYGGMATERIAL_OCH_RENOVERING",
  "GARAGEDELAR_OCH_TILLBEHOR",
  "KOKSINREDNING_OCH_KOKSSTOMMAR",
  "LARM_OCH_SAKERHET",
  "TRADGARD_OCH_UTEMILJO",
  "UTRUSTNING_FOR_FRITIDSHUS",
  "VERKTYG",
  "VARME_OCH_VENTILATION",
  "OVRIGT",
] as const;

export type SubCategory = (typeof SUB_CATEGORIES)[number];

export interface SearchImage {
  url: string;
  path: string;
  height: number;
  width: number;
  aspect_ratio: number;
}

export interface SearchCoordinates {
  lat: number;
  lon: number;
  accuracy: number;
}

export interface SearchLabel {
  id: string;
  text: string;
  type: string;
}

export interface SearchExtra {
  id: string;
  label: string;
  values: string[];
}

export interface SearchPrice {
  amount: number;
  currency_code: string;
  price_unit: string;
}

export interface SearchDocument {
  type: string;
  id: string;
  main_search_key: string;
  heading: string;
  location: string;
  image?: SearchImage;
  flags: string[];
  timestamp: number;
  coordinates?: SearchCoordinates;
  ad_type: number;
  labels: SearchLabel[];
  canonical_url: string;
  extras: SearchExtra[];
  price?: SearchPrice;
  distance: number;
  trade_type: string;
  image_urls: string[];
  brand?: string;
  ad_id: number;
}

export interface SearchParams {
  query: string;
  page: number;
  limit: number;
  sortOrder?: SortOrder;
  locations?: Location[];
  category?: Category;
  subCategory?: SubCategory;
}

export interface SearchPageInfo {
  count: number;
  total_results: number;
  current_page: number;
  last_page: number;
  is_end_of_paging: boolean;
}

export interface SearchResult {
  documents: SearchDocument[];
  pageInfo: SearchPageInfo;
}

export interface AdCategory {
  id: number;
  value: string;
  parent?: AdCategory;
}

export interface AdLocation {
  postalCode: string;
  postalName: string;
  countryCode: string;
  position?: {
    lat: number;
    lng: number;
    accuracy: number;
  };
}

export interface AdImage {
  uri: string;
  width: number;
  height: number;
}

export interface AdExtra {
  id: string;
  label: string;
  value: string;
  valueId: number;
}

export interface AdMeta {
  adId: string;
  edited: string;
  isInactive: boolean;
}

export interface Ad {
  title: string;
  description: string;
  price: number;
  location: AdLocation;
  category: AdCategory;
  extras: AdExtra[];
  images: AdImage[];
  meta: AdMeta;
  disposed: boolean;
  adViewTypeLabel: string;
  isWebstore: boolean;
}
