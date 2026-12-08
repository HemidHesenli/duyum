// Supabase-dən yaradılıb (generate_typescript_types), yalnız lazım olan hissə saxlanılıb.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type SpecialistRow = {
  id: string;
  slug: string;
  name: string;
  photo: string;
  role: Json;
  years: number;
  education: Json;
  certificates: string[];
  bio: Json;
  approach: Json;
  service_slugs: string[];
  days: Json;
  languages: Json;
  sort: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type BookingRow = {
  id: string;
  parent_name: string;
  phone: string;
  child_name: string | null;
  child_age: number;
  service_slug: string | null;
  specialist_slug: string | null;
  visit_date: string;
  visit_time: string;
  note: string | null;
  source: string;
  test_result_id: string | null;
  lang: string;
  status: string;
  created_at: string;
  updated_at: string;
};

type MessageRow = {
  id: string;
  name: string;
  contact: string;
  message: string;
  lang: string;
  status: string;
  created_at: string;
  updated_at: string;
};

type TestResultRow = {
  id: string;
  age_group: string;
  answers: Json;
  weakest_area: string | null;
  all_good: boolean;
  lang: string;
  created_at: string;
};

type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type Database = {
  public: {
    Tables: {
      admins: Table<{ user_id: string; email: string; created_at: string }, { user_id: string; email: string; created_at?: string }>;
      specialists: Table<
        SpecialistRow,
        Optional<SpecialistRow, "id" | "photo" | "years" | "education" | "certificates" | "service_slugs" | "sort" | "is_active" | "created_at" | "updated_at">
      >;
      bookings: Table<
        BookingRow,
        Optional<BookingRow, "id" | "child_name" | "service_slug" | "specialist_slug" | "note" | "source" | "test_result_id" | "lang" | "status" | "created_at" | "updated_at">
      >;
      messages: Table<MessageRow, Optional<MessageRow, "id" | "lang" | "status" | "created_at" | "updated_at">>;
      test_results: Table<TestResultRow, Optional<TestResultRow, "id" | "weakest_area" | "all_good" | "lang" | "created_at">>;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type SpecialistDb = SpecialistRow;
export type BookingDb = BookingRow;
export type MessageDb = MessageRow;
export type TestResultDb = TestResultRow;
