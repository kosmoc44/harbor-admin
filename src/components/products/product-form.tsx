"use client";

import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FieldError, FieldHint } from "@/components/field";
import { categories, type Product } from "@/lib/data";

export const productSchema = z.object({
  name: z.string().trim().min(3, "Use at least 3 characters").max(60, "Keep it under 60 characters"),
  sku: z
    .string()
    .trim()
    .regex(/^[A-Z]{3}-\d{3,5}$/, "Use the format ABC-1234"),
  category: z.enum(categories, { error: "Pick a category" }),
  price: z
    .number({ error: "Enter a price" })
    .positive("Price must be more than 0")
    .max(10_000, "Price looks too high"),
  stock: z
    .number({ error: "Enter a number" })
    .int("Use a whole number")
    .min(0, "Stock can't be negative"),
  status: z.enum(["Active", "Draft", "Archived"]),
  description: z.string().max(280, "Keep it under 280 characters").optional(),
});

export type ProductInput = z.infer<typeof productSchema>;

const empty: Partial<ProductInput> = { name: "", sku: "", status: "Active", description: "" };

export function ProductDialog({
  open,
  onOpenChange,
  product,
  skuTaken,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  skuTaken: (sku: string, exceptId?: string) => boolean;
  onSubmit: (values: ProductInput) => void;
}) {
  const form = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: empty,
    mode: "onTouched",
  });
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = form;

  React.useEffect(() => {
    if (open) reset(product ? { ...product, description: "" } : empty);
  }, [open, product, reset]);

  const description = useWatch({ control, name: "description" }) ?? "";

  const submit = handleSubmit(async (values) => {
    if (skuTaken(values.sku, product?.id)) {
      setError("sku", { message: "Another product already uses this SKU" });
      return;
    }
    // Pretend we are talking to a server.
    await new Promise((r) => setTimeout(r, 400));
    onSubmit(values);
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{product ? "Edit product" : "Add product"}</DialogTitle>
          <DialogDescription>
            {product ? "Change the details and save." : "Fill in the details. Fields are checked as you go."}
          </DialogDescription>
        </DialogHeader>
        <form id="product-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Linen table runner" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError message={errors.name?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sku">SKU</Label>
            <Input
              id="sku"
              placeholder="TEX-1204"
              className="font-mono uppercase"
              aria-invalid={!!errors.sku}
              {...register("sku", { setValueAs: (v: string) => v.toUpperCase() })}
            />
            <FieldError message={errors.sku?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select value={field.value ?? ""} onValueChange={field.onChange}>
                  <SelectTrigger id="category" className="w-full" aria-invalid={!!errors.category} onBlur={field.onBlur}>
                    <SelectValue placeholder="Choose…" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError message={errors.category?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Price, USD</Label>
            <Input
              id="price"
              type="number"
              inputMode="decimal"
              step="0.01"
              placeholder="49"
              aria-invalid={!!errors.price}
              {...register("price", { valueAsNumber: true })}
            />
            <FieldError message={errors.price?.message} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="stock">Stock</Label>
            <Input
              id="stock"
              type="number"
              inputMode="numeric"
              placeholder="24"
              aria-invalid={!!errors.stock}
              {...register("stock", { valueAsNumber: true })}
            />
            <FieldError message={errors.stock?.message} />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="status">Status</Label>
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active, visible in the store</SelectItem>
                    <SelectItem value="Draft">Draft, hidden from customers</SelectItem>
                    <SelectItem value="Archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              rows={3}
              placeholder="A short line customers will see"
              aria-invalid={!!errors.description}
              {...register("description")}
            />
            {errors.description ? (
              <FieldError message={errors.description.message} />
            ) : (
              <FieldHint>{description.length}/280</FieldHint>
            )}
          </div>
        </form>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="product-form" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : product ? "Save changes" : "Add product"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
