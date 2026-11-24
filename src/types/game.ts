export type game = {
  id?: string;
  title: string | null;
  status: string | null;
  platform: "pc" | "playstation" | "xbox" | "switch" | null;
  played_day: number | null;
  played_month: number | null | string;
  played_year: number | null;
  comments: string | null;
  rating: number | null;
  favourite: boolean;
};
