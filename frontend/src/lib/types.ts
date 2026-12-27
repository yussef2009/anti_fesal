export type UserRole = 'buyer' | 'seller' | 'merchant' | 'driver' | 'admin';

export interface User {
  id: string;
  username?: string;
  email?: string;
  full_name: string;
  phone?: string;
  district?: string;
  role: UserRole;
  status?: string;
  seller_tier?: string;
  created_at?: string;
  orders_count?: number;
}

export interface Item {
  item_id: string;
  title: string;
  category: string;
  brand_model?: string;
  district: string;
  description?: string;
  grade: 'A' | 'B' | 'C' | 'D' | string;
  confidence_score: number;
  defects?: string[];
  resale_price: number;
  recommended_purchase_price?: number;
  commission_rate?: number;
  commission_amount?: number;
  status: string;
  image_url?: string;
  image_urls?: string[];
  seller_phone?: string;
  seller_id?: string;
  seller_tier?: string;
  created_at?: string;
  sold_at?: string;
}

export interface Dispatch {
  dispatch_id: string;
  item_id: string;
  deal_id?: string;
  district: string;
  pickup_address?: string;
  delivery_address?: string;
  driver_id?: string;
  driver_name?: string;
  driver_phone?: string;
  buyer_phone?: string;
  cash_payout?: number;
  resale_price?: number;
  retry_count?: number;
  status: string;
  delivery_stage?: string;
  inspection_window?: string;
  created_at?: string;
  updated_at?: string;
}

export interface LiveTrackingData {
  dispatch_id: string;
  stage?: string;
  eta_minutes?: number;
  distance_km?: number;
  driver?: {
    name?: string;
    phone?: string;
    lat: number;
    lng: number;
  };
  pickup?: {
    district?: string;
    lat: number;
    lng: number;
  };
  dropoff?: {
    district?: string;
    address?: string;
    lat: number;
    lng: number;
  };
  updated_at?: string;
}

export interface TrackingResponse {
  query: string;
  deal?: {
    deal_id: string;
    item_id: string;
    buyer_phone?: string;
    delivery_district?: string;
    delivery_address?: string;
    resale_price?: number;
    status?: string;
    created_at?: string;
  };
  item?: Item;
  dispatch?: Dispatch;
}

export interface PriceMatrixRow {
  category: string;
  brand_model: string;
  base_price_egp: number;
  annual_depreciation_rate: number;
  grade_a?: number;
  grade_b?: number;
  grade_c?: number;
  grade_d?: number;
}

export interface KycApplication {
  application_id: string;
  user_id?: string;
  role_requested: 'seller' | 'driver' | string;
  full_name: string;
  phone: string;
  national_id?: string;
  district: string;
  shop_name?: string;
  business_type?: string;
  seller_tier?: string;
  payout_account?: string;
  vehicle_type?: string;
  plate_number?: string;
  license_number?: string;
  consent_location?: boolean;
  document_url?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | string;
  created_at?: string;
}

export interface DriverInfo {
  driver_id: string;
  name: string;
  phone: string;
  district: string;
  vehicle_type?: string;
  rating?: number;
  completed_trips?: number;
  status: string;
}

export interface AdminAnalytics {
  total_sold_items: number;
  total_gmv: number;
  total_commission_earned: number;
  total_seller_payouts: number;
  top_categories: Array<{ category: string; count: number; gmv?: number }>;
  top_districts: Array<{ district: string; count: number; gmv?: number }>;
  daily_volume: Array<{ date: string; volume: number; count?: number }>;
}

export interface AuditLogEntry {
  timestamp?: string;
  action?: string;
  item_id?: string;
  status?: string;
  details?: string;
  reason?: string;
  [key: string]: unknown;
}
