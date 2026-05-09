"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Section, SectionHeading } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getTurnstileSiteKey } from "@/lib/env";
import type { SiteContent } from "@/lib/site";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid work email"),
  company: z.string().min(2, "Company is required"),
  message: z.string().min(10, "A bit more detail helps us respond"),
  website: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection({
  data,
}: {
  data: SiteContent["contact"];
}) {
  const siteKey = getTurnstileSiteKey();
  const [token, setToken] = useState<string | null>(siteKey ? null : "dev-bypass");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactValues) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstileToken: token,
        }),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
      setToken(siteKey ? null : "dev-bypass");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id={data.id}>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            title={data.title}
            subtitle={data.subtitle}
          />
          <form
            className="mt-8 space-y-6"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            {/* Honeypot */}
            <div className="hidden" aria-hidden>
              <Label htmlFor="website">Website</Label>
              <Input id="website" tabIndex={-1} autoComplete="off" {...form.register("website")} />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">{data.labels.name}</Label>
                <Input id="name" autoComplete="name" {...form.register("name")} />
                {form.formState.errors.name ? (
                  <p className="text-destructive text-sm">
                    {form.formState.errors.name.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{data.labels.email}</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...form.register("email")}
                />
                {form.formState.errors.email ? (
                  <p className="text-destructive text-sm">
                    {form.formState.errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">{data.labels.company}</Label>
              <Input id="company" {...form.register("company")} />
              {form.formState.errors.company ? (
                <p className="text-destructive text-sm">
                  {form.formState.errors.company.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">{data.labels.message}</Label>
              <Textarea id="message" rows={5} {...form.register("message")} />
              {form.formState.errors.message ? (
                <p className="text-destructive text-sm">
                  {form.formState.errors.message.message}
                </p>
              ) : null}
            </div>

            {siteKey ? (
              <Turnstile
                siteKey={siteKey}
                onSuccess={setToken}
                onExpire={() => setToken(null)}
                onError={() => setToken(null)}
              />
            ) : null}

            <Button
              type="submit"
              size="lg"
              disabled={
                status === "submitting" || (siteKey ? !token : false)
              }
            >
              {status === "submitting" ? "Sending…" : data.labels.submit}
            </Button>

            {status === "success" ? (
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400" role="status">
                {data.labels.success}
              </p>
            ) : null}
            {status === "error" ? (
              <p className="text-destructive text-sm" role="alert">
                {data.labels.error}
              </p>
            ) : null}
          </form>
        </div>

        <aside className="border-border bg-card ring-border h-fit rounded-3xl border p-8 shadow-sm ring-1">
          <h3 className="text-lg font-semibold">{data.aside.title}</h3>
          <p className="text-muted-foreground mt-3 leading-relaxed">{data.aside.body}</p>
          <a
            className="text-primary mt-6 inline-block text-sm font-medium underline-offset-4 hover:underline"
            href={`mailto:${data.aside.email}`}
          >
            {data.aside.email}
          </a>
        </aside>
      </div>
    </Section>
  );
}
