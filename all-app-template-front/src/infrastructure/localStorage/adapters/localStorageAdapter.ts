import { LocalStoragePort } from "@ports/localStoragePort";

export class LocalStorageAdapter implements LocalStoragePort {
  setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  setArray(key: string, value: string): void {
    const currentValue = localStorage.getItem(key);
    if (currentValue) {
      const array = JSON.parse(currentValue) as string[];
      array.push(value);
      localStorage.setItem(key, JSON.stringify(array));
    } else {
      localStorage.setItem(key, JSON.stringify([value]));
    }
  }

  getItem(key: string): string | null {
    return localStorage.getItem(key);
  }

  getArray(key: string): string[] {
    const currentValue = localStorage.getItem(key);
    if (currentValue) {
      return JSON.parse(currentValue) as string[];
    }
    return [];
  }
}
