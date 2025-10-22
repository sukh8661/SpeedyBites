const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers as Record<string, string>,
    };

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      // Handle auth errors
      if (response.status === 401) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        window.location.href = '/';
        return { success: false, error: 'Unauthorized' };
      }

      if (!response.ok) {
        return { success: false, error: data.message || 'Request failed' };
      }

      return data;
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Network error' 
      };
    }
  }

  // Auth methods
  async register(email: string, password: string, fullName: string, phone: string) {
    return this.request<{ user: any; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        full_name: fullName,
        phone
      }),
    });
  }

  async login(email: string, password: string) {
    return this.request<{ user: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password
      }),
    });
  }

  async getProfile() {
    return this.request<any>('/auth/profile');
  }

  // Restaurant methods
  async getRestaurants() {
    return this.request<any[]>('/restaurants');
  }

  async searchRestaurants(query: string) {
    return this.request<any[]>(`/restaurants/search?q=${encodeURIComponent(query)}`);
  }

  // Food items methods
  async getFoodItems(restaurantId?: string) {
    const url = restaurantId ? `/food-items?restaurant_id=${restaurantId}` : '/food-items';
    return this.request<any[]>(url);
  }

  async searchFoodItems(query: string) {
    return this.request<any[]>(`/food-items/search?q=${encodeURIComponent(query)}`);
  }

  // Categories
  async getCategories() {
    return this.request<any[]>('/categories');
  }

  // Cart methods
  async getCart() {
    return this.request<any[]>('/cart');
  }

  async addToCart(foodItemId: string, quantity: number, specialInstructions?: string) {
    return this.request<any>('/cart/add', {
      method: 'POST',
      body: JSON.stringify({
        food_item_id: foodItemId,
        quantity,
        special_instructions: specialInstructions || ''
      }),
    });
  }

  async updateCartItem(cartItemId: string, quantity: number) {
    return this.request<any>(`/cart/${cartItemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(cartItemId: string) {
    return this.request<any>(`/cart/${cartItemId}`, {
      method: 'DELETE',
    });
  }

  async clearCart() {
    return this.request<any>('/cart/clear', {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
