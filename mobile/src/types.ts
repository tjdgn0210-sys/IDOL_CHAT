export type Profile = {
  id: string;
  nickname: string;
  role: 'fan' | 'artist' | 'admin';
  avatar_url: string | null;
};

export type Artist = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
};

export type Message = {
  id: string;
  artist_id: string;
  sender_id: string;
  kind: 'artist_post' | 'fan_reply';
  content: string | null;
  image_url: string | null;
  created_at: string;
};
