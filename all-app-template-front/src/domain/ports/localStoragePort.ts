export interface LocalStoragePort {
  setItem(key: string, value: string): void;

  setArray(key: string, value: string): void;

  getItem(key: string): string | null;

  getArray(key: string): string[];
}
