export type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  imageCover: string;
  images: string[];
  quantity: number;
  sold: number;

  ratingsAverage: number;
  ratingsQuantity: number;

  category: {
    _id: string;
    name: string;
  };

  brand?: {
    _id: string;
    name: string;
  };
};
