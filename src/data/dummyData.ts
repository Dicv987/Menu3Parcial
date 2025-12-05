import { CategoriesResponse, ProductsResponse } from '../types';

export const dummyCategories: CategoriesResponse = {
  Categories: [
    {
      id: 1,
      name: 'videojuegos',
      descripcion: 'Videojuegos para diferentes plataformas',
    },
    {
      id: 2,
      name: 'controles',
      descripcion: 'Controles y accesorios de consolas',
    },
    {
      id: 3,
      name: 'giftcards',
      descripcion: 'Tarjetas de regalo digitales o físicas',
    },
    {
      id: 4,
      name: 'peluches',
      descripcion: 'Peluches temáticos y coleccionables',
    },
    {
      id: 5,
      name: 'ropa',
      descripcion: 'Ropa oficial y temática de videojuegos',
    },
    {
      id: 6,
      name: 'llaveros',
      descripcion: 'Llaveros temáticos y coleccionables',
    },
  ],
};

export const dummyProducts: Record<number, ProductsResponse> = {
  1: {
    Products: [
      {
        id: 1,
        id_category: 1,
        name: 'The Legend of Zelda: Breath of the Wild',
        picture_ur: 'https://m.media-amazon.com/images/I/81KGsbq8ekL._AC_UF1000,1000_QL80_.jpg',
      },
      {
        id: 2,
        id_category: 1,
        name: 'Elden Ring',
        picture_ur: 'https://m.media-amazon.com/images/I/718Psopj65L._AC_UF350,350_QL50_.jpg',
      },
      {
        id: 3,
        id_category: 1,
        name: 'Call of Duty: Modern Warfare III',
        picture_ur: 'https://m.media-amazon.com/images/I/81gC+0ed-nL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 4,
        id_category: 1,
        name: 'Minecraft',
        picture_ur: 'https://m.media-amazon.com/images/I/81gN4gl9MzL.jpg',
      },
      {
        id: 5,
        id_category: 1,
        name: 'Super Mario Odyssey',
        picture_ur: 'https://m.media-amazon.com/images/I/91SF0Tzmv4L._AC_UF1000,1000_QL80_.jpg',
      },
      {
        id: 6,
        id_category: 1,
        name: 'Cyberpunk 2077',
        picture_ur: 'https://m.media-amazon.com/images/I/819bg+506sL.jpg',
      },
    ],
  },
  2: {
    Products: [
      {
        id: 7,
        id_category: 2,
        name: 'Xbox Elite Controller Series 2',
        picture_ur: 'https://m.media-amazon.com/images/I/71mI9qcERdL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 8,
        id_category: 2,
        name: 'PlayStation 5 DualSense',
        picture_ur: 'https://m.media-amazon.com/images/I/61vgXB5ewsL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 9,
        id_category: 2,
        name: 'Nintendo Switch Pro Controller',
        picture_ur: 'https://m.media-amazon.com/images/I/61utGQwjb3L._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 10,
        id_category: 2,
        name: 'Razer Wolverine V2',
        picture_ur: 'https://m.media-amazon.com/images/I/61DnmQCLiXL._AC_UF894,1000_QL80_.jpg',
      },
    ],
  },
  3: {
    Products: [
      {
        id: 11,
        id_category: 3,
        name: 'PlayStation Store Gift Card $50',
        picture_ur: 'https://m.media-amazon.com/images/I/81FGvIp9qLL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 12,
        id_category: 3,
        name: 'Xbox Gift Card $25',
        picture_ur: 'https://m.media-amazon.com/images/I/71aKaK3YDNL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 13,
        id_category: 3,
        name: 'Nintendo eShop Card $35',
        picture_ur: 'https://m.media-amazon.com/images/I/71YtRbALWML._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 14,
        id_category: 3,
        name: 'Steam Gift Card $20',
        picture_ur: 'https://m.media-amazon.com/images/I/71wGPP5+jzL._AC_UF894,1000_QL80_.jpg',
      },
    ],
  },
  4: {
    Products: [
      {
        id: 15,
        id_category: 4,
        name: 'Pikachu Plush',
        picture_ur: 'https://m.media-amazon.com/images/I/71Zq8MbXMbL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 16,
        id_category: 4,
        name: 'Kirby Plush',
        picture_ur: 'https://m.media-amazon.com/images/I/71q6EqCqCAL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 17,
        id_category: 4,
        name: 'Yoshi Plush',
        picture_ur: 'https://m.media-amazon.com/images/I/71IIOgO8qLL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 18,
        id_category: 4,
        name: 'Snorlax Plush',
        picture_ur: 'https://m.media-amazon.com/images/I/71kUNnXNjEL._AC_UF894,1000_QL80_.jpg',
      },
    ],
  },
  5: {
    Products: [
      {
        id: 19,
        id_category: 5,
        name: 'Minecraft Creeper T-Shirt',
        picture_ur: 'https://m.media-amazon.com/images/I/71uj4yGbIrL._AC_UX679_.jpg',
      },
      {
        id: 20,
        id_category: 5,
        name: 'The Legend of Zelda Hoodie',
        picture_ur: 'https://m.media-amazon.com/images/I/71WmYF3r8BL._AC_UX679_.jpg',
      },
      {
        id: 21,
        id_category: 5,
        name: 'Mario Kart Racing Jacket',
        picture_ur: 'https://m.media-amazon.com/images/I/71Ug6G3mhiL._AC_UX679_.jpg',
      },
      {
        id: 22,
        id_category: 5,
        name: 'PlayStation Logo T-Shirt',
        picture_ur: 'https://m.media-amazon.com/images/I/61nT0BKZS6L._AC_UX679_.jpg',
      },
    ],
  },
  6: {
    Products: [
      {
        id: 23,
        id_category: 6,
        name: 'Mario Mushroom Keychain',
        picture_ur: 'https://m.media-amazon.com/images/I/61LnNQRJfxL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 24,
        id_category: 6,
        name: 'Pokéball Keychain',
        picture_ur: 'https://m.media-amazon.com/images/I/61+eWLMPTxL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 25,
        id_category: 6,
        name: 'Triforce Keychain',
        picture_ur: 'https://m.media-amazon.com/images/I/61nYDJqN3PL._AC_UF894,1000_QL80_.jpg',
      },
      {
        id: 26,
        id_category: 6,
        name: 'Master Sword Keychain',
        picture_ur: 'https://m.media-amazon.com/images/I/61QG7kWHT1L._AC_UF894,1000_QL80_.jpg',
      },
    ],
  },
};
