import Link from "next/link";
import { BarChart3, Boxes, ClipboardList, LayoutDashboard, LogOut, Settings, Tags, UserRound, Wand2 } from "lucide-react";
import { logoutAdmin } from "@/lib/actions";

const nav = [
  [LayoutDashboard, "Dashboard", "/admin"],
  [Boxes, "Produits", "/admin/products"],
  [Tags, "Categories", "/admin/categories"],
  [ClipboardList, "Commandes", "/admin/orders"],
  [UserRound, "Clients", "/admin/customers"],
  [Wand2, "Contenu", "/admin/content"],
  [Settings, "Parametres", "/admin/settings"]
];

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="container py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="label">Back office</p>
          <h1 className="mt-2 font-display text-4xl font-semibold">{title}</h1>
        </div>
        <form action={logoutAdmin}>
          <button className="btn-secondary" type="submit"><LogOut size={18} /> Deconnexion</button>
        </form>
      </div>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit bg-ink p-3 text-paper shadow-line">
          <div className="mb-3 flex items-center gap-2 px-3 py-2 font-semibold"><BarChart3 size={18} /> Ash District Admin</div>
          <nav className="grid gap-1">
            {nav.map(([Icon, label, href]) => (
              <Link key={String(href)} href={String(href)} className="flex items-center gap-3 rounded-sm px-3 py-2 text-sm text-paper/75 hover:bg-paper/10 hover:text-paper">
                <Icon size={17} /> {String(label)}
              </Link>
            ))}
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}
