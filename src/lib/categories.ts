import { supabase } from "@/lib/supabase";

export type Category = {
  id: string;
  name: string;
  image_url: string;
  created_at: string;
};

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  return data ?? [];
}
