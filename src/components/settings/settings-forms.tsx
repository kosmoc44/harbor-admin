"use client";

import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FieldError, FieldHint } from "@/components/field";

const wait = () => new Promise((r) => setTimeout(r, 500));

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number")
    .or(z.literal("")),
  bio: z.string().max(160, "Keep it under 160 characters"),
});
type Profile = z.infer<typeof profileSchema>;

function ProfileForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: { fullName: "Jordan Lee", email: "jordan@harbor-goods.example", phone: "", bio: "" },
  });
  const bio = useWatch({ control, name: "bio" }) ?? "";

  return (
    <Card>
      <form
        noValidate
        className="contents"
        onSubmit={handleSubmit(async (values) => {
          await wait();
          reset(values);
          toast.success("Profile saved");
        })}
      >
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>How other people on the team see you.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" aria-invalid={!!errors.fullName} {...register("fullName")} />
            <FieldError message={errors.fullName?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" aria-invalid={!!errors.email} {...register("email")} />
            <FieldError message={errors.email?.message} />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input id="phone" type="tel" placeholder="+1 555 010 0199" aria-invalid={!!errors.phone} {...register("phone")} />
            <FieldError message={errors.phone?.message} />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="bio">Short bio</Label>
            <Textarea id="bio" rows={3} aria-invalid={!!errors.bio} {...register("bio")} />
            {errors.bio ? <FieldError message={errors.bio.message} /> : <FieldHint>{bio.length}/160</FieldHint>}
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2 border-t pt-6">
          <Button type="button" variant="ghost" disabled={!isDirty} onClick={() => reset()}>
            Discard
          </Button>
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? "Saving…" : "Save profile"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

const storeSchema = z.object({
  storeName: z.string().trim().min(2, "Enter the store name").max(40, "Keep it under 40 characters"),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single dashes"),
  currency: z.enum(["USD", "EUR", "GBP"]),
  freeShippingFrom: z
    .number({ error: "Enter an amount" })
    .min(0, "Can't be negative")
    .max(1000, "Looks too high"),
});
type Store = z.infer<typeof storeSchema>;

function StoreForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<Store>({
    resolver: zodResolver(storeSchema),
    mode: "onTouched",
    defaultValues: { storeName: "Harbor Goods", slug: "harbor-goods", currency: "USD", freeShippingFrom: 100 },
  });
  const slug = useWatch({ control, name: "slug" });

  return (
    <Card>
      <form
        noValidate
        className="contents"
        onSubmit={handleSubmit(async (values) => {
          await wait();
          reset(values);
          toast.success("Store settings saved");
        })}
      >
        <CardHeader>
          <CardTitle>Store</CardTitle>
          <CardDescription>Basic details shown to customers.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="storeName">Store name</Label>
            <Input id="storeName" aria-invalid={!!errors.storeName} {...register("storeName")} />
            <FieldError message={errors.storeName?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="slug">Store address</Label>
            <Input id="slug" aria-invalid={!!errors.slug} {...register("slug")} />
            {errors.slug ? (
              <FieldError message={errors.slug.message} />
            ) : (
              <FieldHint>shop.example/{slug || "your-store"}</FieldHint>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="currency">Currency</Label>
            <Controller
              control={control}
              name="currency"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="currency" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">US dollar (USD)</SelectItem>
                    <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    <SelectItem value="GBP">British pound (GBP)</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="freeShippingFrom">Free shipping from</Label>
            <Input
              id="freeShippingFrom"
              type="number"
              inputMode="decimal"
              aria-invalid={!!errors.freeShippingFrom}
              {...register("freeShippingFrom", { valueAsNumber: true })}
            />
            <FieldError message={errors.freeShippingFrom?.message} />
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2 border-t pt-6">
          <Button type="button" variant="ghost" disabled={!isDirty} onClick={() => reset()}>
            Discard
          </Button>
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            {isSubmitting ? "Saving…" : "Save store"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

const notificationItems = [
  { id: "orders", title: "New orders", text: "Get an email for every new order." },
  { id: "stock", title: "Low stock", text: "Get a warning when a product drops below 10 items." },
  { id: "reviews", title: "Product reviews", text: "Get an email when a customer leaves a review." },
  { id: "digest", title: "Weekly summary", text: "A short report every Monday morning." },
] as const;

function NotificationsForm() {
  const [values, setValues] = React.useState<Record<string, boolean>>({
    orders: true,
    stock: true,
    reviews: false,
    digest: true,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what the store emails you about.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-1">
        {notificationItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-4 rounded-lg p-3 hover:bg-muted/50">
            <Label htmlFor={`n-${item.id}`} className="grid gap-1 font-normal">
              <span className="font-medium">{item.title}</span>
              <span className="text-sm text-muted-foreground">{item.text}</span>
            </Label>
            <Switch
              id={`n-${item.id}`}
              checked={values[item.id]}
              onCheckedChange={(v) => {
                setValues((prev) => ({ ...prev, [item.id]: v }));
                toast(`${item.title}: ${v ? "on" : "off"}`);
              }}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function SettingsForms() {
  return (
    <Tabs defaultValue="profile" className="gap-4">
      <TabsList>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="store">Store</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="max-w-3xl">
        <ProfileForm />
      </TabsContent>
      <TabsContent value="store" className="max-w-3xl">
        <StoreForm />
      </TabsContent>
      <TabsContent value="notifications" className="max-w-3xl">
        <NotificationsForm />
      </TabsContent>
    </Tabs>
  );
}
