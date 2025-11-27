export type RequestStatus = 'pending' | 'accepted' | 'completed';

export interface RequestData {
  id: number;
  created_at: string;
  contact_name: string;
  contact_phone: string;
  request_type: string;
  description: string | null;
  lat: number;
  lng: number;
  status: RequestStatus;
  image_url: string | null;
  helper_contact: string | null;
}