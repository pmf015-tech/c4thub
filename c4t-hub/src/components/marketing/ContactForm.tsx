"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useMessagesStore } from "@/lib/store/messages";

const schema = z.object({
  name: z.string().min(1, "Required").max(80),
  email: z.string().email("Invalid email"),
  subject: z.string().min(1, "Required").max(120),
  message: z.string().min(5, "Too short").max(2000),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const addSubmission = useMessagesStore((s) => s.addSubmission);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = handleSubmit((data) => {
    addSubmission({
      id: `msg_${Date.now().toString(36)}`,
      created_at: new Date().toISOString(),
      ...data,
    });
    toast.success("Thanks!", {
      description: "我哋 24h 內覆你 🍵",
    });
    reset();
  });

  return (
    <form
      onSubmit={onSubmit}
      className="liquid-glass flex flex-col gap-4 rounded-2xl p-6"
    >
      <Field label="Name" error={errors.name?.message}>
        <Input placeholder="Your name" {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <Input
          type="email"
          placeholder="you@cityu.edu.hk"
          {...register("email")}
        />
      </Field>
      <Field label="Subject" error={errors.subject?.message}>
        <Input placeholder="What's up?" {...register("subject")} />
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <Textarea
          placeholder="Tell us more…"
          className="min-h-[140px]"
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        variant="glass"
        size="md"
        disabled={isSubmitting}
        className="mt-2"
      >
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      {children}
      {error ? (
        <span className="text-xs text-[hsl(0_70%_75%)]">{error}</span>
      ) : null}
    </div>
  );
}
