"use client";

import * as React from "react";
import Image from "next/image";
import { Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { fileToCompressedDataUrl } from "@/lib/admin/compress-image";
import {
  deleteProductAction,
  upsertProductAction,
} from "@/lib/actions/catalog-admin";
import { pickFallbackImage } from "@/lib/product-image";
import { formatHKD } from "@/lib/format";
import { useProductsStore } from "@/lib/store/products";
import type { Faculty, Product } from "@/types";

function centsFromHkdInput(value: string): number | null {
  const n = parseFloat(value.replace(/,/g, "").trim());
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

export function ProductEditForm({
  product,
  adminPassword,
  onSave,
  onDeleted,
}: {
  product: Product;
  /** Used for Supabase sync (same session password as manager login). */
  adminPassword: string;
  onSave: (patch: Partial<Product>) => void;
  onDeleted: () => void;
}) {
  const deleteProduct = useProductsStore((s) => s.deleteProduct);
  const updateProduct = useProductsStore((s) => s.updateProduct);

  const [course_code, setCourse] = React.useState(product.course_code);
  const [title, setTitle] = React.useState(product.title);
  const [faculty, setFaculty] = React.useState<Faculty>(product.faculty);
  const [year, setYear] = React.useState(String(product.year));
  const [thumbnail_url, setThumbnail] = React.useState(product.thumbnail_url);
  const [price_single_hkd, setPs] = React.useState(
    String(product.price_single / 100),
  );
  const [price_bundle_hkd, setPb] = React.useState(
    String(product.price_bundle / 100),
  );
  const [original_price_hkd, setPo] = React.useState(
    String(product.original_price / 100),
  );
  const [short_desc, setShort] = React.useState(product.short_desc);
  const [long_desc, setLong] = React.useState(product.long_desc);
  const [uploading, setUploading] = React.useState(false);

  React.useEffect(() => {
    setCourse(product.course_code);
    setTitle(product.title);
    setFaculty(product.faculty);
    setYear(String(product.year));
    setThumbnail(product.thumbnail_url);
    setPs(String(product.price_single / 100));
    setPb(String(product.price_bundle / 100));
    setPo(String(product.original_price / 100));
    setShort(product.short_desc);
    setLong(product.long_desc);
  }, [product]);

  const previewSrc =
    thumbnail_url.trim() || pickFallbackImage(product.slug);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!short_desc.trim() || !long_desc.trim()) {
      toast.error("Short and long descriptions are required.");
      return;
    }
    if (!course_code.trim() || !title.trim()) {
      toast.error("Course code and title are required.");
      return;
    }
    const ps = centsFromHkdInput(price_single_hkd);
    const pb = centsFromHkdInput(price_bundle_hkd);
    const po = centsFromHkdInput(original_price_hkd);
    if (ps === null || pb === null || po === null) {
      toast.error("Enter valid HKD amounts (e.g. 388 or 68.5).");
      return;
    }
    const y = Number(year);
    if (![1, 2, 3, 4].includes(y)) {
      toast.error("Pick year 1–4.");
      return;
    }
    const patch: Partial<Product> = {
      course_code: course_code.trim().toUpperCase(),
      title: title.trim(),
      faculty,
      year: y as 1 | 2 | 3 | 4,
      thumbnail_url: thumbnail_url.trim(),
      price_single: ps,
      price_bundle: pb,
      original_price: po,
      short_desc: short_desc.trim(),
      long_desc: long_desc.trim(),
    };
    const merged: Product = { ...product, ...patch };
    const sync = await upsertProductAction({
      adminPassword,
      product: merged,
    });
    if (!sync.ok) {
      if (sync.error.includes("SUPABASE_SERVICE_ROLE_KEY")) {
        onSave(patch);
        toast.message("Saved locally — add service role key to sync to Supabase.");
        return;
      }
      toast.error(sync.error);
      return;
    }
    onSave(patch);
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const result = await fileToCompressedDataUrl(file);
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      setThumbnail(result.dataUrl);
      toast.success("Image attached — click Save changes.");
    } finally {
      setUploading(false);
    }
  };

  const removeProduct = async () => {
    if (
      !window.confirm(
        `Delete ${product.course_code} (${product.title})? This cannot be undone.`,
      )
    ) {
      return;
    }
    const sync = await deleteProductAction({
      adminPassword,
      slug: product.slug,
    });
    if (!sync.ok) {
      if (sync.error.includes("SUPABASE_SERVICE_ROLE_KEY")) {
        deleteProduct(product.slug);
        toast.message("Removed locally — add service role key to sync deletes.");
        onDeleted();
        return;
      }
      toast.error(sync.error);
      return;
    }
    deleteProduct(product.slug);
    toast.success("Product removed");
    onDeleted();
  };

  const hasDataImage = thumbnail_url.startsWith("data:");

  return (
    <form
      onSubmit={handleSubmit}
      className="card-surface flex flex-col gap-6 rounded-2xl p-6 md:p-8"
    >
      <div>
        <h2
          className="text-2xl font-semibold text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Edit product
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Slug (URL): <code className="text-xs">{product.slug}</code> · Cart uses{" "}
          <strong>bundle price</strong> ({formatHKD(product.price_bundle)} saved)
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="course_code">Course code</Label>
          <Input
            id="course_code"
            value={course_code}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="faculty">Faculty</Label>
          <Select
            id="faculty"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value as Faculty)}
          >
            <option value="CB">CB</option>
            <option value="GE">GE</option>
            <option value="CB elective">CB elective</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Year</Label>
          <Select
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="1">Year 1</option>
            <option value="2">Year 2</option>
            <option value="3">Year 3</option>
            <option value="4">Year 4</option>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <Label htmlFor="thumb">Thumbnail URL</Label>
          <Input
            id="thumb"
            value={hasDataImage ? "" : thumbnail_url}
            onChange={(e) => setThumbnail(e.target.value)}
            placeholder="https://…"
            disabled={hasDataImage}
            autoComplete="off"
          />
          {hasDataImage ? (
            <p className="text-xs text-muted-foreground">
              Uploaded image stored in catalog. Remove it to use a URL instead.
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Or upload a file below (JPEG/PNG/WebP).
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-paper px-4 py-2 text-sm hover:bg-[hsl(var(--secondary))]">
              <Upload className="h-4 w-4" />
              <span>{uploading ? "Processing…" : "Upload image"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                onChange={onFile}
                disabled={uploading}
              />
            </label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setThumbnail("");
                updateProduct(product.slug, { thumbnail_url: "" });
                toast.message("Thumbnail cleared");
              }}
            >
              Clear image
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[hsl(var(--secondary))]">
          <Image
            src={previewSrc}
            alt=""
            fill
            className="object-cover"
            unoptimized={
              Boolean(thumbnail_url.trim()) ||
              previewSrc.includes("unsplash.com")
            }
            sizes="400px"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="ps">Single lecture (HKD)</Label>
          <Input
            id="ps"
            inputMode="decimal"
            value={price_single_hkd}
            onChange={(e) => setPs(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pb">Full course (HKD)</Label>
          <Input
            id="pb"
            inputMode="decimal"
            value={price_bundle_hkd}
            onChange={(e) => setPb(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="po">List price (HKD)</Label>
          <Input
            id="po"
            inputMode="decimal"
            value={original_price_hkd}
            onChange={(e) => setPo(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="short">Short description</Label>
        <Textarea
          id="short"
          value={short_desc}
          onChange={(e) => setShort(e.target.value)}
          rows={3}
          className="resize-y"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="long">Long description</Label>
        <Textarea
          id="long"
          value={long_desc}
          onChange={(e) => setLong(e.target.value)}
          rows={10}
          className="resize-y font-mono text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-[hsl(var(--border)/0.6)] pt-6">
        <Button type="submit" variant="sage">
          Save changes
        </Button>
        <Button
          type="button"
          variant="outline"
          className="gap-2 text-[hsl(0_60%_45%)] hover:text-[hsl(0_60%_40%)]"
          onClick={removeProduct}
        >
          <Trash2 className="h-4 w-4" />
          Delete product
        </Button>
      </div>
    </form>
  );
}
