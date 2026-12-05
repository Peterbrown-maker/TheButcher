export type CategoryId =
  | 'traditional'
  | 'wings-ribs'
  | 'burgers'
  | 'quesadillas'
  | 'quick-bites';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: CategoryId;
}

export interface MenuCategory {
  id: CategoryId;
  number: string;
  name: string;
  shortName: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  note?: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'traditional',
    number: '01',
    name: 'Traditional Food',
    shortName: 'Traditional',
    subtitle: 'Hearty plates and familiar favourites.',
    image:
      'https://images.pexels.com/photos/633627/pexels-photo-633627.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A traditional plate with hearty food and colourful stew',
    note: 'All traditional meals are served with pap, rice, samp and two sides.',
    items: [
      { id: 'pork-trotters', name: 'Pork Trotters', price: 'R65', category: 'traditional' },
      { id: 'marapo', name: 'Marapo', price: 'R70', category: 'traditional' },
      { id: 'maotwana-mix', name: 'Maotwana Mix', price: 'R55', category: 'traditional' },
      { id: 'tlhakwana', name: 'Tlhakwana', price: 'R70', category: 'traditional' },
      { id: 'mogodu', name: 'Mogodu', price: 'R70', category: 'traditional' },
      { id: 'hardbody-chicken', name: 'Hardbody Chicken', price: 'R80', category: 'traditional' },
    ],
  },
  {
    id: 'wings-ribs',
    number: '02',
    name: 'Wings & Ribs',
    shortName: 'Wings + Ribs',
    subtitle: 'Big flavour, made for sharing.',
    image:
      'https://images.pexels.com/photos/36750260/pexels-photo-36750260.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Grilled chicken wings served with fries on a platter',
    items: [
      { id: 'three-wings', name: '3 Wings', price: 'R75', category: 'wings-ribs' },
      { id: 'six-wings', name: '6 Wings', price: 'R120 / R130', category: 'wings-ribs' },
      { id: 'twelve-wings', name: '12 Wings', price: 'R230', category: 'wings-ribs' },
      { id: 'ribs-400g', name: 'Ribs 400g', price: 'R110', category: 'wings-ribs' },
      { id: 'ribs-800g', name: 'Ribs 800g', price: 'R190', category: 'wings-ribs' },
    ],
  },
  {
    id: 'burgers',
    number: '03',
    name: 'Burgers',
    shortName: 'Burgers',
    subtitle: 'Stacked favourites for any appetite.',
    image:
      'https://images.pexels.com/photos/15476357/pexels-photo-15476357.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A juicy burger with lettuce and tomato on a sesame bun',
    items: [
      { id: 'single-burger', name: 'Single Burger', price: 'R75', category: 'burgers' },
      { id: 'double-burger', name: 'Double Burger', price: 'R95', category: 'burgers' },
      { id: 'smash-burger', name: 'Smash Burger', price: 'R100', category: 'burgers' },
    ],
  },
  {
    id: 'quesadillas',
    number: '04',
    name: 'Quesadillas',
    shortName: 'Quesadillas',
    subtitle: 'Golden, folded and ready to share.',
    image:
      'https://images.pexels.com/photos/28443135/pexels-photo-28443135.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Sliced quesadillas served with salsa and creamy dip',
    items: [
      { id: 'beef-quesadilla', name: 'Beef Quesadilla', price: 'R100', category: 'quesadillas' },
      { id: 'pork-quesadilla', name: 'Pork Quesadilla', price: 'R100', category: 'quesadillas' },
    ],
  },
  {
    id: 'quick-bites',
    number: '05',
    name: 'Russians & Quick Bites',
    shortName: 'Quick Bites',
    subtitle: 'Easy favourites for every kind of craving.',
    image:
      'https://images.pexels.com/photos/31533630/pexels-photo-31533630.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Crispy fries paired with savoury red sausages',
    note: 'Items in this category are served with chips and garden salad where specified.',
    items: [
      { id: 'large-russian', name: 'Large Russian', price: 'R70', category: 'quick-bites' },
    ],
  },
];

export const heroImage =
  'https://images.pexels.com/photos/36734922/pexels-photo-36734922.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const logoImage = '/THE-BUTHER-542-MENU-3.jpg';
