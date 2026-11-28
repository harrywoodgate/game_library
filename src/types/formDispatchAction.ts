export type formDispatchAction =
  | { field: stringField; value: string }
  | { field: numberField; value: number | null }
  | { field: "platform"; value: "pc" | "xbox" | "playstation" | "switch" }
  | { field: "favourite"; value: boolean }
  | { field: "reset" };

type stringField = "title" | "status" | "comments";
type numberField = "played_day" | "played_month" | "played_year" | "rating";
