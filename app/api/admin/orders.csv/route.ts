import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getOrders } from "@/lib/data";

export async function GET() {
  await requireAdmin();
  const orders = await getOrders();
  const header = ["orderNumber", "status", "customer", "phone", "city", "total", "createdAt"];
  const rows = orders.map((order: any) => [
    order.orderNumber,
    order.status,
    order.customer.fullName,
    order.customer.phone,
    order.city,
    order.total,
    order.createdAt?.toISOString?.() || ""
  ]);
  const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=ash-district-orders.csv"
    }
  });
}
