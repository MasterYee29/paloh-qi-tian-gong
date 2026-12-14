import { getDb } from "@/db";
import { orders } from "@/db/schema";
import { goods, demo } from "../../catalog";
import { z } from "zod";
import { eq } from "drizzle-orm";
const input = z.object({
  buyer: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,24}$/)
    .refine((x) => /^\d{7,15}$/.test(x.replace(/\D/g, ""))),
  qty: z
    .array(z.number().int().min(0).max(20))
    .length(goods.length)
    .refine((a) => a.some(Boolean)),
  id: z.string().uuid(),
});
export async function POST(req: Request) {
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 2048
  )
    return new Response(null, { status: 400 });
  const r = input.safeParse(await req.json().catch(() => null));
  if (!r.success) return new Response(null, { status: 400 });
  const { buyer, phone, qty, id } = r.data;
  const totalRM = qty.reduce((s, n, i) => s + n * goods[i].price, 0);
  const items = JSON.stringify(
    goods
      .map((g, i) => ({ title: g.title[0], price: g.price, count: qty[i] }))
      .filter((g) => g.count),
  );
  const db = getDb();
  const row = {
    reference: id,
    created: Date.now(),
    buyer: demo ? "Sample" : buyer,
    phone: demo ? "" : phone,
    items,
    totalRM,
    status: demo ? "test" : "pending",
  };
  await db.insert(orders).values(row).onConflictDoNothing();
  const [created] = await db
    .select()
    .from(orders)
    .where(eq(orders.reference, id));
  if (!created || created.items !== items)
    return new Response(null, { status: 409 });
  return Response.json({
    ref: "QT-" + id.slice(0, 8).toUpperCase(),
    total: totalRM,
    demo,
  });
}
