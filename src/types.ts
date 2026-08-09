export type CountryCode = 
  | 'POLAND' 
  | 'USSR' 
  | 'HUNGARY' 
  | 'NORWAY' 
  | 'SWEDEN' 
  | 'FINLAND' 
  | 'DDR' 
  | 'TRUCIAL_STATES' 
  | 'BULGARIA' 
  | 'SAN_MARINO' 
  | 'GERMANY'
  | 'SWITZERLAND'
  | 'OTHER';

export type StampCategory = 
  | 'Space & Satellites'
  | 'Posthorn & Royal Definitives'
  | 'Olympics & Sports'
  | 'Transport & Postal History'
  | 'Architecture & Monuments'
  | 'Flora & Fauna'
  | 'Historical & Anniversaries';

export type ConditionGrade = 
  | 'MNH (Mint Never Hinged)' 
  | 'MH (Mint Hinged)' 
  | 'Used / Cancelled' 
  | 'CTO (Canceled to Order)'
  | 'Unmounted Mint'
  | 'On Postal Cover'
  | 'Postally Cancelled Souvenir Sheet'
  | 'Mint / Cancelled Sheet';

export interface StampItem {
  id: string;
  title: string;
  country: string;
  countryCode: CountryCode;
  year: number | string;
  denomination: string;
  category: StampCategory;
  condition: ConditionGrade;
  description: string;
  historicalContext: string;
  estimatedValueLowUSD: number;
  estimatedValueHighUSD: number;
  rarityTier: 'Common' | 'Uncommon' | 'Scarce' | 'Notable Collector Interest';
  postmarkInfo?: string;
  imageId: number;
  imageUrl?: string;
  tags: string[];
}

export interface AlbumPage {
  id: number;
  title: string;
  subtitle: string;
  countrySummary: string[];
  primaryCategory: StampCategory;
  imagePath: string;
  stampsCount: number;
  estimatedPageValueUSD: {
    low: number;
    high: number;
  };
  highlights: string[];
  notes: string;
}

export interface CollectionStats {
  totalPages: number;
  totalStampsEstimated: number;
  estimatedTotalValueLow: number;
  estimatedTotalValueHigh: number;
  topCountries: { name: string; count: number; percentage: number }[];
  categoryBreakdown: { category: StampCategory; count: number }[];
}
