import { mockAccounts } from "@/data/mockAccounts";

export async function GET() {
  return Response.json(mockAccounts);
}
