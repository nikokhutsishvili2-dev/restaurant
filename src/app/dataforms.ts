export class MusicObj {
  'id': number;
  'title': string;
  'author': string;
  'thumbnail': string;
  'description': string;
}

export class Dish {
  'id': number;
  'name': string;
  'price': number;
  'nuts': boolean;
  'image': string;
  'vegeterian': true;
  'spiciness': number;
  'categoryId': number;
}

export class CartDish {
  'quantity': number;
  'price': number;
  'product': Dish;
}
