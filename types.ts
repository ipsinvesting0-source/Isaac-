export interface VodItem {
  vod_id: string | number;
  vod_name: string;
  vod_pic: string;
  vod_duration: string;
  vod_play_url: string;
  vod_class: string;
  vod_time: string;
  vod_actor?: string;
  vod_blurb?: string;
  type_id?: number;
}

export interface Category {
  type_id: number;
  type_name: string;
  query?: string; // Term used for API search (English)
}

export interface ApiResponse {
  code: number;
  msg: string;
  page: number;
  pagecount: number;
  limit: string;
  total: number;
  list: VodItem[];
  class?: Category[];
}

export enum ViewState {
  HOME = 'HOME',
  SEARCH = 'SEARCH',
  CATEGORY = 'CATEGORY',
  PLAYER = 'PLAYER',
  FAVORITES = 'FAVORITES'
}