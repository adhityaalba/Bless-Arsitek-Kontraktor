"use client";

import { useSyncExternalStore } from "react";

/**
 * Nama yang diketik pengunjung di panel "Rumah ___". Disimpan hanya di memori tab ini
 * agar beberapa bagian halaman (karya, daftar nama) bisa menampilkannya bersamaan.
 */
let name = "";
const listeners = new Set<() => void>();

export function setGuestName(value: string) {
  name = value;
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useGuestName = () =>
  useSyncExternalStore(
    subscribe,
    () => name,
    () => "",
  );
