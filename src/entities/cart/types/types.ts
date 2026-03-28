export type DeliveryMethod = 'free' | 'express' | 'pickup';

export interface CartItem {
  id: string;
  color?: string;
  quantity: number;
  deliveryMethod: DeliveryMethod;
}
