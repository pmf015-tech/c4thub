"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { upsertProductAction } from "@/lib/actions/catalog-admin";
import { fileToCompressedDataUrl } from "@/lib/admin/compress-image";
import { buildNewProduct, validateProductSlug } from "@/lib/admin/product-factory";
import { pickFallbackImage } from "@/lib/product-image";
import type { Faculty, Product } from "@/types";

function centsFromHkdInput(value: string): number | null {
  const n = parseFloat(value.replace(/,/g, "").trim());
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

type AddProductDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingSlugs: Set<string>;
  onCreated: (slug: string) => void;
  addProduct: (p: Product) => void;
  adminPassword: string;
};

export function AddProductDialog({
  open,
  onOpenChange,
  existingSlugs,
  onCreated,
  addProduct,
  adminPassword,
}: AddProductDialogProps) {
  const [slug, setSlug] = React.useState("");
  const [course_code, setCourse] = React.useState("");
  const [title, setTitle] = React.useState("");
  const [faculty, setFaculty] = React.useState<Faculty>("CB");
  const [year, setYear] = React.useState<"1" | "2" | "3" | "4">("1");
  const [thumbnail_url, setThumbnail] = React.useState("");
  const [price_single_hkd, setPs] = React.useState("68");
  const [price_bundle_hkd, setPb] = React.useState("388");
  const [original_price_hkd, setPo] = React.useState("488");
  const [short_desc, setShort] = React.useState("");
  const [long_desc, setLong] = React.useState("");
  const [uploading, setUploading] = React.useState(false);

  const previewSlug = validateProductSlug(slug) ?? "preview";
  const previewSrc =
    thumbnail_url.trim() || pickFallbackImage(previewSlug);

  const reset = () => {
    setSlug("");
    setCourse("");
    setTitle("");
    setFaculty("CB");
    setYear("1");
    setThumbnail("");
    setPs("68");
    setPb("388");
    setPo("488");
    setShort("");
    setLong("");
  };

  React.useEffect(() => {
    if (!open) reset();
  }, [open]);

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
      toast.success("Image attached — remember to save product.");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validSlug = validateProductSlug(slug);
    if (!validSlug) {
      toast.error("Slug: use lowercase letters, numbers, hyphens only (e.g. fin3101).");
      return;
    }
    if (existingSlugs.has(validSlug)) {
      toast.error("That slug already exists.");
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
      toast.error("Enter valid HKD prices.");
      return;
    }
    if (!short_desc.trim() || !long_desc.trim()) {
      toast.error("Short and long descriptions are required.");
      return;
    }

    const product = buildNewProduct({
      slug: validSlug,
      course_code,
      title,
      faculty,
      year: Number(year) as 1 | 2 | 3 | 4,
      short_desc,
      long_desc,
      price_single: ps,
      price_bundle: pb,
      original_price: po,
      thumbnail_url,
    });

    const sync = await upsertProductAction({
      adminPassword,
      product,
    });
    if (!sync.ok) {
      if (sync.error.includes("SUPABASE_SERVICE_ROLE_KEY")) {
        addProduct(product);
        toast.success("Product added (local only)", {
          description: "Add SUPABASE_SERVICE_ROLE_KEY to sync new products.",
        });
        onCreated(validSlug);
        onOpenChange(false);
        return;
      }
      toast.error(sync.error);
      return;
    }

    addProduct(product);
    toast.success("Product added", { description: product.course_code });
    onCreated(validSlug);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[min(92vw,40rem)] overflow-y-auto rounded-2xl bg-paper p-6">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: "var(--font-display)" }}>
            Add product
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="np-slug">URL slug *</Label>
              <Input
                id="np-slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. fin3101"
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="np-code">Course code *</Label>
              <Input
                id="np-code"
                value={course_code}
                onChange={(e) => setCourse(e.target.value)}
                placeholder="FIN3101"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="np-title">Title *</Label>
            <Input
              id="np-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course display name"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="np-fac">Faculty</Label>
              <Select
                id="np-fac"
                value={faculty}
                onChange={(e) => setFaculty(e.target.value as Faculty)}
              >
                <option value="CB">CB</option>
                <option value="GE">GE</option>
                <option value="CB elective">CB elective</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="np-year">Year</Label>
              <Select
                id="np-year"
                value={year}
                onChange={(e) => setYear(e.target.value as typeof year)}
              >
                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="np-thumb-url">Thumbnail URL (optional)</Label>
            <Input
              id="np-thumb-url"
              value={thumbnail_url.startsWith("data:") ? "" : thumbnail_url}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://… or upload below"
              disabled={thumbnail_url.startsWith("data:")}
            />
            {thumbnail_url.startsWith("data:") ? (
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">
                  Using uploaded image.
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setThumbnail("")}
                >
                  Remove upload
                </Button>
              </div>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="np-file">Upload thumbnail</Label>
            <Input
              id="np-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={onFile}
              disabled={uploading}
              className="cursor-pointer"
            />
            <p className="text-xs text-muted-foreground">
              JPEG / PNG / WebP. Compressed in-browser for local catalog storage.
            </p>
          </div>

          <div className="relative aspect-[16/10] w-full max-w-sm overflow-hidden rounded-xl bg-[hsl(var(--secondary))]">
            <Image
              src={previewSrc}
              alt=""
              fill
              className="object-cover"
              unoptimized={
                Boolean(thumbnail_url.trim()) ||
                previewSrc.includes("unsplash.com")
              }
              sizes="320px"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Single (HKD)</Label>
              <Input
                inputMode="decimal"
                value={price_single_hkd}
                onChange={(e) => setPs(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Full course (HKD)</Label>
              <Input
                inputMode="decimal"
                value={price_bundle_hkd}
                onChange={(e) => setPb(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>List price (HKD)</Label>
              <Input
                inputMode="decimal"
                value={original_price_hkd}
                onChange={(e) => setPo(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="np-short">Short description *</Label>
            <Textarea
              id="np-short"
              value={short_desc}
              onChange={(e) => setShort(e.target.value)}
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="np-long">Long description *</Label>
            <Textarea
              id="np-long"
              value={long_desc}
              onChange={(e) => setLong(e.target.value)}
              rows={6}
              className="font-mono text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="sage" disabled={uploading}>
              {uploading ? "Processing…" : "Create product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
