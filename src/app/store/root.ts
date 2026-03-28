import CartStore from "@/entities/cart/store";
import { makeAutoObservable } from "mobx";

class RootStore {
  cartStore: CartStore;

  constructor() {
    this.cartStore = new CartStore(this);
    makeAutoObservable(this);
  }
}

export type { RootStore };
export const rootStore = new RootStore();