 /**  عشان تقدر تستورده لاحقًا بأي component أو service أو pipe /** */
export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  available: boolean;
  favorite: boolean;
  publishedYear: number;
  coverUrl: string;
  description: string;
}