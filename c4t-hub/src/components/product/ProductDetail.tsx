"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, ShoppingCart, Star, Zap } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MatchaLeaf } from "@/components/brand/MatchaLeaf";
import { useCartStore } from "@/lib/store/cart";
import { formatHKD } from "@/lib/format";
import {
  getProductThumbnailSrc,
  hasCustomThumbnail,
} from "@/lib/product-image";
import type { Product } from "@/types";

const MOCK_REVIEWS = [
  {
    name: "Hazel L., Y2 CB",
    body: "我 ACCT1100 由 C+ 升到 A-。套 Notion 真係完全幫我 restructure 咗個學習流程，cheat sheet 帶入考場一張頂十張。",
  },
  {
    name: "Eric C., Y1 CB",
    body: "本身完全唔想讀商科，俾阿爸揸住去 CityU。呢套 template 好少少救返我呢個 GPA。",
  },
  {
    name: "Kris W., Y2 CB",
    body: "Exam 前 5 日我淨係 follow Exam Battle Plan。A。下個 sem 買埋 Year 2 Pack。",
  },
  {
    name: "Mel T., Y1 CB",
    body: "Lecture note 層次好清楚，唔似其他人俾我嘅 PDF 亂晒。9/10。",
  },
  {
    name: "Jasmine L., Y2 CB",
    body: "Exercise 部分超狠，好多題目同 past paper 題型相近。值回票價。",
  },
];

const FAQ = [
  {
    q: "買完幾時有得 access？",
    a: "落 order 確認付款後，即時會收到 Notion duplication link（mock：暫時用 localStorage 顯示）。",
  },
  {
    q: "可唔可以 refund？",
    a: "買錯 course 嘅 7 日內可以 full refund，前提係未點過個 Notion link。詳情睇 /legal/refund。",
  },
  {
    q: "Course code 唔係我嘅學校用緊嘅版本會點？",
    a: "所有 template 都 structure-based，唔 tied to 某個 semester 嘅 syllabus。如果缺 chapter 我哋會補返俾你。",
  },
  {
    q: "有冇 student discount？",
    a: "有。用 code CITYU20 喺 checkout 做 20% off，全部 CityU .edu.hk email 可用。",
  },
];

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const addFullCourse = () => {
    addItem({
      id: `course-${product.slug}`,
      slug: product.slug,
      title: product.title,
      type: "course",
      unit_price: product.price_bundle,
      qty: 1,
      thumbnail_url: product.thumbnail_url,
      notion_master_url: product.notion_master_url,
    });
    toast.success("Added to cart", { description: product.title });
  };

  const buyNow = () => {
    addFullCourse();
    router.push("/cart?checkout=1");
  };

  const savePercent =
    product.original_price > 0
      ? Math.round(
          ((product.original_price - product.price_bundle) /
            product.original_price) *
            100,
        )
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 pt-10 md:px-8">
      <nav
        className="flex items-center gap-2 text-xs text-muted-foreground"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{product.course_code}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Carousel className="liquid-glass rounded-2xl p-3">
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, i) => (
              <CarouselItem key={i}>
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-[hsl(var(--secondary)/0.5)]">
                  <Image
                    src={getProductThumbnailSrc(product)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                    unoptimized={hasCustomThumbnail(product)}
                    priority={i === 0}
                  />
                  {!hasCustomThumbnail(product) ? (
                    <>
                      <MatchaLeaf
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                        style={{
                          transform: `rotate(${i * 72}deg) scale(${
                            0.8 + (i % 2) * 0.3
                          })`,
                        }}
                      />
                      <span
                        className="absolute inset-0 flex items-center justify-center text-5xl text-foreground/80"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {i === 4 ? "▶" : product.course_code}
                      </span>
                    </>
                  ) : null}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Badge variant="gold">{product.course_code}</Badge>
            <Badge variant="muted">
              Year {product.year} · {product.faculty}
            </Badge>
          </div>

          <h1
            className="text-4xl font-normal leading-[1.05] text-foreground md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {product.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star
              className="h-3.5 w-3.5 fill-[hsl(var(--gold))] text-[hsl(var(--gold))]"
              strokeWidth={1.5}
            />
            <span>
              {product.rating.toFixed(1)} ({product.review_count} reviews)
            </span>
          </div>

          <p className="text-lg leading-relaxed text-muted-foreground">
            {product.short_desc}
          </p>

          <div className="liquid-glass rounded-2xl p-5">
            <div className="flex items-baseline gap-3">
              <span className="text-sm text-muted-foreground/60 line-through">
                {formatHKD(product.original_price)}
              </span>
              <span
                className="text-3xl text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {formatHKD(product.price_bundle)}
              </span>
              <Badge variant="gold">Save {savePercent}%</Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Or buy a single lecture for {formatHKD(product.price_single)} ↓
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <Button variant="glass" size="lg" onClick={addFullCourse}>
                <ShoppingCart className="h-4 w-4" strokeWidth={1.75} />
                Add to Cart
              </Button>
              <Button variant="gold" size="lg" onClick={buyNow}>
                <Zap className="h-4 w-4" strokeWidth={1.75} />
                Buy Now
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground/80">
              <span>🔒 Secure checkout</span>
              <span>📩 Instant delivery</span>
              <span>↩ 7-day guarantee</span>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="description" className="mt-16">
        <TabsList>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="inside">What&apos;s Inside</TabsTrigger>
          <TabsTrigger value="sample">Sample</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>

        <TabsContent value="description">
          <p className="max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {product.long_desc}
          </p>
        </TabsContent>

        <TabsContent value="inside">
          <ul className="grid gap-3 text-sm text-foreground sm:grid-cols-2">
            {[
              `${product.lecture_count} lecture notes`,
              `${product.exercise_count} exam-grade exercises (MC + written) with answers`,
              "A4 cheat sheet (print-ready)",
              "5-day Exam Battle Plan",
              `${product.lecture_count}× 15-min video tutorials (coming soon — early buyers free upgrade)`,
            ].map((it) => (
              <li
                key={it}
                className="liquid-glass flex items-start gap-3 rounded-xl p-4"
              >
                <span className="mt-0.5 text-[hsl(var(--accent))]">✅</span>
                <span className="text-sm">{it}</span>
              </li>
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="sample">
          <div className="liquid-glass rounded-2xl p-8 text-center">
            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
              Preview lecture 1 嘅頭 3 頁喺落 payment 前免費睇。
              <br />
              （Sample preview 會喺 Phase 5 開放，而家畀你 get 個 feel。）
            </p>
          </div>
        </TabsContent>

        <TabsContent value="reviews">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {MOCK_REVIEWS.map((r, i) => (
              <div
                key={i}
                className="liquid-glass mb-4 break-inside-avoid rounded-2xl p-4"
              >
                <div className="flex items-center gap-1 text-[hsl(var(--gold))]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-3 w-3 fill-current"
                      strokeWidth={1}
                    />
                  ))}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {r.body}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  — {r.name}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button asChild variant="ghost" size="sm">
              <Link href="/reviews">See all reviews →</Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="faq">
          <Accordion type="single" collapsible className="max-w-3xl">
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      </Tabs>

      <section className="mt-16">
        <h2
          className="text-2xl text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Buy Single Lectures
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {formatHKD(product.price_single)} each · perfect for rescuing one
          topic.
        </p>

        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="lectures">
            <AccordionTrigger>
              Show all {product.lecture_count} lectures
            </AccordionTrigger>
            <AccordionContent>
              <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: product.lecture_count }).map((_, i) => (
                  <LectureRow
                    key={i}
                    productSlug={product.slug}
                    productTitle={product.title}
                    lectureNumber={i + 1}
                    unitPrice={product.price_single}
                  />
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[hsl(var(--border))] bg-[hsl(140_20%_6%)] p-3 lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground line-through">
              {formatHKD(product.original_price)}
            </span>
            <span
              className="text-lg text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {formatHKD(product.price_bundle)}
            </span>
          </div>
          <Button variant="glass" size="md" onClick={addFullCourse}>
            <ShoppingCart className="h-4 w-4" strokeWidth={1.75} />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

function LectureRow({
  productSlug,
  productTitle,
  lectureNumber,
  unitPrice,
}: {
  productSlug: string;
  productTitle: string;
  lectureNumber: number;
  unitPrice: number;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const handleAdd = () => {
    addItem({
      id: `lecture-${productSlug}-${lectureNumber}`,
      slug: productSlug,
      title: `${productTitle} · L${lectureNumber}`,
      type: "lecture",
      lecture_number: lectureNumber,
      unit_price: unitPrice,
      qty: 1,
    });
    toast.success(`L${lectureNumber} added`, {
      description: productTitle,
    });
  };

  return (
    <li className="liquid-glass flex items-center justify-between gap-3 rounded-xl p-3">
      <div>
        <p className="text-sm text-foreground">Lecture {lectureNumber}</p>
        <p className="text-xs text-muted-foreground">
          {formatHKD(unitPrice)}
        </p>
      </div>
      <Button variant="subtle" size="sm" onClick={handleAdd}>
        Add
      </Button>
    </li>
  );
}
