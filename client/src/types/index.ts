export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  role: 'customer' | 'restaurant_owner' | 'admin';
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  latitude?: number;
  longitude?: number;
  is_default: boolean;
  created_at: string;
}

export interface Restaurant {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  image_url: string;
  phone: string;
  email: string;
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  latitude?: number;
  longitude?: number;
  rating: number;
  total_reviews: number;
  is_active: boolean;
  opening_time: string;
  closing_time: string;
  delivery_fee: number;
  minimum_order: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  created_at: string;
}

export interface FoodItem {
  id: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  image_url: string;
  price: string;
  priceINR?: number;
  is_vegetarian: boolean;
  is_vegan: boolean;
  is_available: boolean;
  preparation_time: number;
  rating: number;
  total_reviews: number;
  created_at: string;
  updated_at: string;
  restaurant?: Restaurant;
  category?: Category;
}

export interface CartItem {
  id: string;
  user_id: string;
  food_item_id: string;
  quantity: number;
  special_instructions: string;
  created_at: string;
  updated_at: string;
  food_item?: FoodItem;
}

export interface Order {
  id: string;
  user_id: string;
  restaurant_id: string;
  address_id: string;
  order_number: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled';
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total: number;
  payment_method: string;
  payment_status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'refunded';
  payment_intent_id: string;
  special_instructions: string;
  estimated_delivery?: string;
  delivered_at?: string;
  created_at: string;
  updated_at: string;
  restaurant?: Restaurant;
  address?: Address;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  food_item_id: string;
  quantity: number;
  price: number;
  special_instructions: string;
  created_at: string;
  food_item?: FoodItem;
}

export interface Review {
  id: string;
  user_id: string;
  restaurant_id?: string;
  food_item_id?: string;
  order_id: string;
  rating: number;
  comment: string;
  created_at: string;
  updated_at: string;
  user?: Profile;
}

export interface Wishlist {
  id: string;
  user_id: string;
  restaurant_id?: string;
  food_item_id?: string;
  created_at: string;
  restaurant?: Restaurant;
  food_item?: FoodItem;
}

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}
