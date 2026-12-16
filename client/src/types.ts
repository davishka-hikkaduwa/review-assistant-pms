export type Channel = 'airbnb' | 'booking';

export type Review = {
  id: string;
  channel: Channel;
  bookingCode: string;
  propertyName: string;
  guest: string;
  rating: number;
  originalRating: number;
  originalScale: number;
  comment: string;
  date: string;
  language: string;
  hasResponse: boolean;
};
