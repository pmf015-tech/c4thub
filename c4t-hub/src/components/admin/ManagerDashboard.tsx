"use client";

import * as React from "react";
import Link from "next/link";
import { LogOut, Package, Plus, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { AddProductDialog } from "@/components/admin/AddProductDialog";
import { ProductEditForm } from "@/components/admin/ProductEditForm";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { pushSeedCatalogAction } from "@/lib/actions/catalog-admin";
import { getAdminPassword, useAdminStore } from "@/lib/store/admin";
import {
  useHydrated,
  useProducts,
  useProductsStore,
} from "@/lib/store/products";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ManagerDashboard() {
  const hydrated = useHydrated();
  const authed = useAdminStore((s) => s.authed);
  const login = useAdminStore((s) => s.login);
  const logout = useAdminStore((s) => s.logout);
  const adminHydrated = useAdminStore((s) => s.hasHydrated);

  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  /** In-memory only — used for Supabase admin actions during this session. */
  const [sessionAdminPassword, setSessionAdminPassword] = React.useState<
    string | null
  >(null);

  const onLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === getAdminPassword()) {
      setSessionAdminPassword(password);
      login();
      setError(null);
      setPassword("");
      toast.success("Welcome back 🍵");
    } else {
      setError("Wrong password");
    }
  };

  if (!hydrated || !adminHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <Logo className="mb-10" />
        <form
          onSubmit={onLogin}
          className="card-surface w-full max-w-sm rounded-3xl p-8"
        >
          <h1
            className="text-2xl font-semibold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Manager login
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Password: set{" "}
            <code className="rounded bg-[hsl(var(--secondary))] px-1 text-xs">
              NEXT_PUBLIC_ADMIN_PASSWORD
            </code>{" "}
            in <code className="rounded bg-[hsl(var(--secondary))] px-1 text-xs">.env.local</code>.
            Default dev password is <strong>matcha2026</strong> if unset.
          </p>
          <Label
            htmlFor="pw"
            className="mt-6 block text-xs uppercase tracking-wider"
          >
            Password
          </Label>
          <Input
            id="pw"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2"
          />
          {error ? (
            <p className="mt-2 text-sm text-[hsl(0_60%_45%)]">{error}</p>
          ) : null}
          <Button type="submit" variant="sage" className="mt-6 w-full">
            Sign in
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 md:px-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[hsl(var(--border)/0.6)] pb-6">
        <div className="flex items-center gap-4">
          <Logo />
          <span
            className="hidden text-lg font-semibold sm:inline"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Catalog manager
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/">View site</Link>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={() => {
              setSessionAdminPassword(null);
              logout();
              toast.message("Signed out");
            }}
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </header>

      <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
        Edit the catalog here; changes sync to{" "}
        <strong>Supabase</strong> when{" "}
        <code className="rounded bg-[hsl(var(--secondary))] px-1 text-xs">
          SUPABASE_SERVICE_ROLE_KEY
        </code>{" "}
        is set in{" "}
        <code className="rounded bg-[hsl(var(--secondary))] px-1 text-xs">
          .env.local
        </code>
        . The browser still mirrors data locally for instant UI.
      </p>

      <ProductEditor adminPassword={sessionAdminPassword ?? ""} />
    </div>
  );
}

function ProductEditor({ adminPassword }: { adminPassword: string }) {
  const products = useProducts();
  const addProduct = useProductsStore((s) => s.addProduct);
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const resetToSeed = useProductsStore((s) => s.resetToSeed);

  const [slug, setSlug] = React.useState<string>(products[0]?.slug ?? "");
  const [addOpen, setAddOpen] = React.useState(false);
  const [pushingSeed, setPushingSeed] = React.useState(false);

  const existingSlugs = React.useMemo(
    () => new Set(products.map((p) => p.slug)),
    [products],
  );

  const product = products.find((p) => p.slug === slug);

  React.useEffect(() => {
    if (!products.length) return;
    if (!slug || !products.some((p) => p.slug === slug)) {
      setSlug(products[0].slug);
    }
  }, [products, slug]);

  const resetCatalog = () => {
    if (
      !window.confirm(
        "Reset the entire catalog to the built-in seed JSON? All edits, new products, and uploaded images in localStorage will be lost.",
      )
    ) {
      return;
    }
    resetToSeed();
    const next = useProductsStore.getState().products[0]?.slug ?? "";
    setSlug(next);
    toast.success("Catalog reset to seed data");
  };

  const pushSeedToSupabase = async () => {
    if (!adminPassword) {
      toast.error("Sign out and sign in again so your password is available.");
      return;
    }
    setPushingSeed(true);
    try {
      const res = await pushSeedCatalogAction({ adminPassword });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success("Seed data written to Supabase. Refresh the site to reload.");
    } finally {
      setPushingSeed(false);
    }
  };

  if (!products.length) {
    return (
      <div className="card-surface rounded-2xl p-10 text-center">
        <p className="text-foreground">No products in catalog.</p>
        <Button
          variant="sage"
          className="mt-6 gap-2"
          onClick={() => setAddOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Add your first product
        </Button>
        <AddProductDialog
          open={addOpen}
          onOpenChange={setAddOpen}
          existingSlugs={existingSlugs}
          onCreated={(s) => setSlug(s)}
          addProduct={addProduct}
          adminPassword={adminPassword}
        />
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Button variant="sage" className="gap-2" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" />
          Add product
        </Button>
        <Button variant="outline" className="gap-2" onClick={resetCatalog}>
          <RotateCcw className="h-4 w-4" />
          Reset catalog to seed
        </Button>
        <Button
          variant="outline"
          className="gap-2"
          disabled={pushingSeed || !adminPassword}
          onClick={() => void pushSeedToSupabase()}
        >
          {pushingSeed ? "Pushing…" : "Push seed to Supabase"}
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,260px)_1fr]">
        <aside className="card-surface max-h-[72vh] overflow-y-auto rounded-2xl p-3">
          <p className="mb-3 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Courses ({products.length})
          </p>
          <ul className="flex flex-col gap-1">
            {products.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => setSlug(p.slug)}
                  className={cn(
                    "flex w-full items-start gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                    p.slug === slug
                      ? "bg-[hsl(var(--accent)/0.45)] text-foreground"
                      : "text-muted-foreground hover:bg-[hsl(var(--secondary))] hover:text-foreground",
                  )}
                >
                  <Package className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <span className="font-semibold text-foreground">
                      {p.course_code}
                    </span>
                    <br />
                    <span className="line-clamp-2 text-xs">{p.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {product ? (
          <ProductEditForm
            key={product.slug}
            product={product}
            adminPassword={adminPassword}
            onSave={(patch) => {
              updateProduct(product.slug, patch);
              toast.success("Saved", {
                description: patch.course_code ?? product.course_code,
              });
            }}
            onDeleted={() => {
              const rest = useProductsStore.getState().products;
              setSlug(rest[0]?.slug ?? "");
            }}
          />
        ) : null}
      </div>

      <AddProductDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        existingSlugs={existingSlugs}
        onCreated={(s) => setSlug(s)}
        addProduct={addProduct}
        adminPassword={adminPassword}
      />
    </>
  );
}
