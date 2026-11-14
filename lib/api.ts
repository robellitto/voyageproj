import fallbackDestinations from "@/components/Experiences/mockup.json";
import { Destination } from "@/components/Experiences/SearchContext";

export interface HotelSummary {
  id: number;
  name: string;
  slug: string;
  city: {
    id: number;
    name: string;
    slug: string;
  };
  address: string;
  description: string;
  amenities: string[];
  image_url: string;
  min_price: number;
  rating: number;
  reviews_count: number;
  booking_url: string;
}

export interface CitySummary {
  id: number;
  name: string;
  slug: string;
  hotels_count: number;
}

export interface HotelDetail extends HotelSummary {
  phone: string;
  email: string;
  room_categories: {
    id: number;
    name: string;
    description: string;
    capacity: number;
    price_per_night: number;
    total_rooms: number;
    available_today: number;
    book_url: string;
  }[];
  reviews: {
    id: number;
    user_name: string;
    rating: number;
    comment: string;
    created_at: string;
  }[];
}

const API_BASE = "";

/**
 * Fetch destinations from Laravel API with fallback to built-in data.
 */
export async function getDestinations(params?: {
  category?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
}): Promise<Destination[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== "all") query.set("category", params.category);
    if (params?.search) query.set("search", params.search);
    if (params?.min_price !== undefined) query.set("min_price", params.min_price.toString());
    if (params?.max_price !== undefined) query.set("max_price", params.max_price.toString());

    const url = `${API_BASE}/api/destinations?${query.toString()}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : (fallbackDestinations as Destination[]);
  } catch (err) {
    console.warn("Could not fetch destinations from backend API, falling back to local dataset:", err);
    return fallbackDestinations as Destination[];
  }
}

/**
 * Fetch a single destination with live hotel links from Laravel API.
 */
export async function getDestination(identifier: string): Promise<Destination | null> {
  try {
    const url = `${API_BASE}/api/destinations/${encodeURIComponent(identifier)}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Could not fetch destination from backend API, finding in local dataset:", err);
    const decoded = decodeURIComponent(identifier).toLowerCase();
    const found = (fallbackDestinations as Destination[]).find(
      (d) =>
        d.id.toLowerCase() === decoded ||
        d.name.toLowerCase() === decoded ||
        d.name.toLowerCase().replace(/\s+/g, "-") === decoded
    );
    return found || null;
  }
}

/**
 * Fetch hotels list from Laravel API.
 */
export async function getHotels(params?: {
  city?: string;
  search?: string;
  min_rating?: number;
  max_price?: number;
  amenity?: string;
  sort?: string;
}): Promise<{ data: HotelSummary[]; total: number }> {
  try {
    const query = new URLSearchParams();
    if (params?.city) query.set("city", params.city);
    if (params?.search) query.set("search", params.search);
    if (params?.min_rating) query.set("min_rating", params.min_rating.toString());
    if (params?.max_price) query.set("max_price", params.max_price.toString());
    if (params?.amenity) query.set("amenity", params.amenity);
    if (params?.sort) query.set("sort", params.sort);

    const url = `${API_BASE}/api/hotels?${query.toString()}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return { data: json.data || [], total: json.total || 0 };
  } catch (err) {
    console.warn("Could not fetch hotels from backend API:", err);
    return { data: [], total: 0 };
  }
}

/**
 * Fetch single hotel details.
 */
export async function getHotel(slug: string): Promise<HotelDetail | null> {
  try {
    const url = `${API_BASE}/api/hotels/${encodeURIComponent(slug)}`;
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Could not fetch hotel details from backend API:", err);
    return null;
  }
}

/**
 * Fetch available cities with hotel counts.
 */
export async function getCities(): Promise<CitySummary[]> {
  try {
    const res = await fetch(`${API_BASE}/api/hotels/cities`, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Could not fetch cities from backend API:", err);
    return [];
  }
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: "tourist" | "receptionist" | "manager" | "admin";
  role_label: string;
  hotel_id?: number | null;
  hotel_name?: string | null;
  hotel_slug?: string | null;
  dashboard_url: string;
}

export interface AuthStatusResponse {
  authenticated: boolean;
  user?: AuthUser | null;
}

/**
 * Check current auth status from Laravel session.
 */
export async function getAuthStatus(): Promise<AuthStatusResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/status`, {
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { authenticated: false, user: null };
    return await res.json();
  } catch {
    return { authenticated: false, user: null };
  }
}

/**
 * Sign in via API.
 */
export async function loginUser(credentials: { email: string; password: string; remember?: boolean }) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "same-origin",
    body: JSON.stringify(credentials),
  });

  const data = await res.json();
  if (!res.ok) {
    const errMsg = data.errors?.email?.[0] || data.message || "Invalid credentials";
    throw new Error(errMsg);
  }
  return data;
}

/**
 * Register a new user via API.
 */
export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role?: string;
  hotel_id?: number;
}) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "same-origin",
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data.errors ? Object.values(data.errors).flat().join(" ") : data.message;
    throw new Error(errorMsg || "Registration failed");
  }
  return data;
}

/**
 * Logout current user session.
 */
export async function logoutUser() {
  const res = await fetch(`${API_BASE}/api/auth/logout`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    credentials: "same-origin",
  });
  return await res.json();
}

export interface BookingPayload {
  room_category_id: number;
  check_in: string;
  check_out: string;
  guest_name: string;
  guest_email: string;
  guest_phone?: string;
}

export interface BookingResponse {
  status: "success" | "error";
  message: string;
  checkout_url?: string;
  booking?: {
    id: number;
    reference: string;
    hotel_name: string;
    room_name: string;
    guest_name: string;
    guest_email: string;
    check_in: string;
    check_out: string;
    nights: number;
    total_amount: number;
    status: string;
  };
}

/**
 * Create a new booking order and retrieve the Chapa payment checkout URL.
 */
export async function createBookingOrder(payload: BookingPayload): Promise<BookingResponse> {
  const res = await fetch(`${API_BASE}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Booking failed with status ${res.status}`);
  }
  return data;
}

export interface BookingDetail {
  reference: string;
  status: string;
  hotel: {
    name: string;
    city?: string;
    address?: string;
  };
  room_category: string;
  guest_name: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  nights: number;
  total_amount: number;
  paid_at?: string | null;
  chapa_transaction_ref?: string | null;
}

/**
 * Fetch a booking order by reference.
 */
export async function getBookingOrder(reference: string): Promise<BookingDetail> {
  const res = await fetch(`${API_BASE}/api/bookings/${encodeURIComponent(reference)}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Booking not found");
  return await res.json();
}

export const getBooking = getBookingOrder;

/**
 * Verify Chapa payment transaction for a booking reference.
 */
export async function verifyBookingPayment(reference: string): Promise<{ status: string; message: string; booking?: any }> {
  const res = await fetch(`${API_BASE}/api/bookings/${encodeURIComponent(reference)}/verify`, {
    method: "POST",
    headers: { Accept: "application/json" },
  });
  return await res.json();
}

