export type Listing = { id: number; title: string; category: string; status: string; zone: string; surfaceValue: number; surfaceUnit: string; rooms: number | null; bathrooms: number | null; price: number; description: string; featured: boolean };
export const listings: Listing[] = [];
