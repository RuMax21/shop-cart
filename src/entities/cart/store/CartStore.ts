import { type RootStore } from "@/app/store";
import { makeAutoObservable } from "mobx";
import type { CartItem, DeliveryMethod } from "../types";

class CartStore {
  items: CartItem[] = [];
  discount = 0;
  deliveryMethod: DeliveryMethod = 'free';
  rootStore: RootStore;

  constructor (rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  addItem(productId: string, deliveryMethod: DeliveryMethod, color?: string): void {
    const existing = this.items.find(item => item.id === productId);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        id: productId,
        quantity: 1,
        color,
        deliveryMethod
      })
    }
  }

  removeItem(productId: string): void {
    this.items = this.items.filter(item => item.id !== productId);
  }

  updateQuantity(productId: string, quantity: number): void {
    const item = this.items.find(item => item.id === productId);

    if (!item) return;

    if (quantity < 0) {
      this.removeItem(productId);
    } else {
      item.quantity = quantity;
    }
  }

  updateColor(productId: string, color: string): void {
    const item = this.items.find(item => item.id === productId);

    if (!item) return;

    item.color = color;
  }

  updateDeliveryMethod(productId: string, method: DeliveryMethod) {
    const item = this.items.find(item => item.id === productId);

    if (!item) return;

    item.deliveryMethod = method;
  }

  clearCart(): void {
    this.items = [];
    this.discount = 0;
    this.deliveryMethod = 'free';
  }
}

export default CartStore;