import type { game } from "../types/game";
import { supabase } from "../supabaseClient";

export default async function uploadGame(game: game) {
  const user = (await supabase.auth.getUser()).data.user;
  if (!user) return "No current user";
  const { error } = await supabase.from("games").insert({
    id: crypto.randomUUID(),
    user_id: user.id,
    title: game.title,
    status: game.status,
    platform: game.platform,
    played_day: game.played_day,
    played_month: game.played_month,
    played_year: game.played_year,
    comments: game.comments,
    rating: game.rating,
    favourite: game.favourite,
    date_added: new Date().toISOString().slice(0, 9),
  });

  if (error) {
    return error;
  }
}
