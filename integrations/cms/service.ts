// Wix CMS integration removed - stub only
export type WixDataItem = { _id?: string };

export class BaseCrudService {
  static async create<T>(collectionId: string, itemData: Partial<T>): Promise<T> {
    throw new Error('CMS not available');
  }
  static async getAll<T>(collectionId: string): Promise<{ items: T[] }> {
    return { items: [] };
  }
  static async getById<T>(collectionId: string, itemId: string): Promise<T | null> {
    return null;
  }
  static async update<T extends WixDataItem>(collectionId: string, itemData: T): Promise<T> {
    throw new Error('CMS not available');
  }
  static async delete<T>(collectionId: string, itemId: string): Promise<T> {
    throw new Error('CMS not available');
  }
}
