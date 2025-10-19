export interface Trip {
    _id?: string;
    code: string;
    name: string;
    length: number; // number of nights
    resort: string;
    perPerson: { amount: number; currency: 'USD' | 'EUR' | 'GBP' };
    dates: { start: string | Date; end: string | Date };
    image: string;
    description: string;
    createdAt?: string;
    updatedAt?: string;
  }
  