export async function GET() {
  return Response.json([
    {
      id: 1,
      name: "Starbucks",
      amount: -5.75,
      category: "Food & Drink",
      date: "2026-01-18",
    },
    {
      id: 2,
      name: "Amazon",
      amount: -32.99,
      category: "Shopping",
      date: "2026-01-17",
    },
    {
      id: 3,
      name: "Salary",
      amount: 2400,
      category: "Income",
      date: "2026-01-15",
    },
  ]);
}
