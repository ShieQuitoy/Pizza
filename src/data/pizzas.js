import Canadian from '../assets/Canadian.jpg'
import Detroit from '../assets/DETROIT.jpg'
import GrilledVeggie from '../assets/GRILLED-VEGIE.jpg'
import ItalianStromboli from '../assets/Italian-Stromboli.jpg'
import Margherita from '../assets/Margherita.jpg'

export const pizzas = [
  {
    id: 'margherita',
    name: 'Midnight Margherita',
    description: 'San Marzano tomatoes, cloud-soft fior di latte, basil oil smoke.',
    basePrice: 620,
    spice: 1,
    isChefKiss: true,
    image: Margherita,
    tags: ['classic', 'vegetarian'],
  },
  {
    id: 'detroit',
    name: 'Electric Detroit',
    description: 'Caramelized cheese edges, fire-roasted peppers, urban crunch.',
    basePrice: 780,
    spice: 3,
    isChefKiss: false,
    image: Detroit,
    tags: ['deep dish', 'bold'],
  },
  {
    id: 'canadian',
    name: 'Northern Ember',
    description: 'Smoked bacon, ember onions, maple-chipotle lacquer.',
    basePrice: 740,
    spice: 2,
    isChefKiss: false,
    image: Canadian,
    tags: ['smoky', 'hearty'],
  },
  {
    id: 'stromboli',
    name: 'Italian Nightshift',
    description: 'Rolled provolone storms, roasted garlic drizzle, midnight herbs.',
    basePrice: 860,
    spice: 2,
    isChefKiss: true,
    image: ItalianStromboli,
    tags: ['stuffed', 'chef special'],
  },
  {
    id: 'grilled-veggie',
    name: 'Solar Garden',
    description: 'Charred zucchini ribbons, blistered tomato confit, pistachio crumble.',
    basePrice: 690,
    spice: 1,
    isChefKiss: false,
    image: GrilledVeggie,
    tags: ['vegan', 'light'],
  },
]

export const sizeAdjustments = {
  small: 120,
  medium: 180,
  large: 220,
}

export const crustUpsell = {
  classic: 80,
  sourdough: 160,
  charcoal: 240,
}

export const extraToppings = [
  { id: 'truffleHoney', name: 'Truffle honey glass', price: 95 },
  { id: 'smokedChili', name: 'Smoked chili dust', price: 65 },
  { id: 'garlicCrunch', name: 'Garlic crunch pearls', price: 55 },
  { id: 'extraCheese', name: 'Molten cheese veil', price: 85 },
]

