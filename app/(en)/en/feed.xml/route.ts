import { feedResponse } from "../../../feed.xml/lib/feedResponse";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET(): Response {
  return feedResponse("en");
}
