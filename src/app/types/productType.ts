export interface Product {
  id: number;
  name: string;
  non_member_price: number | string;
  member_price: number | string;
  notes?: string;
  description?: string[];
  consultation?: boolean;
  duration: number;
}
