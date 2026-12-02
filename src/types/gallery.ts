export type Language = 'hu' | 'en';

export type ThemeMode = 'light' | 'dark';

export type PageId =
  | 'home'
  | 'about'
  | 'gallery'
  | 'exhibitions'
  | 'contact'
  | 'privacy'
  | 'terms';

export type CategoryFilter = 'all' | 'stilllife' | 'figurative' | 'series';

export type InquiryTopic = 'Original Paintings' | 'Art Exhibitions' | 'Custom Artwork';

export interface LocalizedText {
  hu: string;
  en: string;
}

export interface Artwork {
  id: number;
  accession: string;
  wide: boolean;
  cat: Exclude<CategoryFilter, 'all'>;
  imageSrc: string;
  catTxt: LocalizedText;
  title: LocalizedText;
  medium: LocalizedText;
  price: LocalizedText;
  desc: LocalizedText;
}

export interface ServiceItem {
  num: string;
  type: InquiryTopic;
  title: LocalizedText;
  price: LocalizedText;
  desc: LocalizedText;
}

export interface ExhibitionItem {
  num: string;
  dateRange: LocalizedText;
  location: LocalizedText;
  status: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
}
