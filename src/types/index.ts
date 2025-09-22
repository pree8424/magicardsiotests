export interface Card {
  id: string;
  name: string;
  manaCost?: string;
  cmc?: number;
  colors?: string[];
  colorIdentity?: string[];
  type: string;
  supertypes?: string[];
  types?: string[];
  subtypes?: string[];
  rarity: string;
  set: string;
  setName: string;
  text?: string;
  flavor?: string;
  artist?: string;
  number?: string;
  power?: string;
  toughness?: string;
  layout: string;
  multiverseid?: number;
  imageUrl?: string;
  variations?: number[];
  watermark?: string;
  border?: string;
  timeshifted?: boolean;
  hand?: number;
  life?: number;
  reserved?: boolean;
  releaseDate?: string;
  starter?: boolean;
}

export interface CardsResponse {
  cards: Card[];
}

export interface SearchFilters {
  name?: string;
  set?: string;
  colors?: string[];
  rarity?: string;
  type?: string;
  cmc?: number;
  page?: number;
  pageSize?: number;
}

export interface TestData {
  searchTerm: string;
  expectedResults: boolean;
  expectedCount?: number;
  description?: string;
}
