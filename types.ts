
export enum Category {
  PAINTING = '회화',
  SCULPTURE = '조각',
  PHOTOGRAPHY = '사진',
  DIGITAL_ART = '디지털 아트',
  DRAWING = '드로잉',
  OTHER = '기타',
}

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  description: string;
  imageUrl: string;
  category: Category;
}
