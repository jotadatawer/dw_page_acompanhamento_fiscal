// store/global-loading.ts
import { create } from "zustand";

type LoadingState = {
  open: boolean;
  message?: string;
  counter: number;
  show: (message?: string) => void;
  hide: () => void;
  setMessage: (message?: string) => void;
};

export const useLoadingStore = create<LoadingState>((set) => ({
  open: false,
  message: undefined,
  counter: 0,
  show: (message) =>
    set((s) => ({
      open: true,
      counter: s.counter + 1,
      message: message ?? s.message,
    })),
  hide: () =>
    set((s) => {
      const counter = Math.max(0, s.counter - 1);
      return {
        counter,
        open: counter > 0,
        message: counter > 0 ? s.message : undefined,
      };
    }),
  setMessage: (message) => set((s) => ({ message: message ?? s.message })),
}));
export const loading = {
  show: (msg?: string) => useLoadingStore.getState().show(msg),
  hide: () => useLoadingStore.getState().hide(),
  setMessage: (msg?: string) => useLoadingStore.getState().setMessage(msg),
};

export async function withLoading<T>(fn: () => Promise<T> | T, msg = "Carregando...") {
  loading.show(msg);
  try {
    return await fn();
  } finally {
    loading.hide();
  }
}
