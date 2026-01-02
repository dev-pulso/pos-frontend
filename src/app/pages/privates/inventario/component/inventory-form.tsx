import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { InventoryMovement } from "@/app/interface/inventory.interface";

interface InventoryFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (movement: InventoryMovement) => void;
  //   products: Product[]
  products: any[];
}

export function InventoryForm({
  open,
  onClose,
  onSave,
  products,
}: InventoryFormProps) {
  const [formData, setFormData] = useState({
    productId: "",
    type: "entry" as InventoryMovement["type"],
    quantity: "",
    reason: "",
  });

  const selectedProduct = products.find((p) => p.id === formData.productId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedProduct) return;

    const quantity = Number.parseInt(formData.quantity) || 0;
    const movement: InventoryMovement = {
      id: crypto.randomUUID(),
      productId: formData.productId,
      productName: selectedProduct.name,
      type: formData.type,
      quantity,
      previousStock: selectedProduct.stock,
      newStock:
        formData.type === "entry"
          ? selectedProduct.stock + quantity
          : selectedProduct.stock - quantity,
      reason: formData.reason,
      createdAt: new Date().toISOString(),
    };

    onSave(movement);
    setFormData({ productId: "", type: "entry", quantity: "", reason: "" });
    onClose();
  };

  const movementTypes = [
    { value: "entry", label: "Entrada de Stock" },
    { value: "exit", label: "Salida de Stock" },
    { value: "adjustment", label: "Ajuste de Inventario" },
    { value: "return", label: "Devolución" },
    { value: "loss", label: "Pérdida/Merma" },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-card text-card-foreground">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            Nuevo Movimiento de Inventario
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product" className="text-foreground">
              Producto
            </Label>
            <Select
              value={formData.productId}
              onValueChange={(value) =>
                setFormData({ ...formData, productId: value })
              }
            >
              <SelectTrigger className="bg-background text-foreground">
                <SelectValue placeholder="Selecciona un producto" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} (Stock: {product.stock})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type" className="text-foreground">
              Tipo de Movimiento
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  type: value as InventoryMovement["type"],
                })
              }
            >
              <SelectTrigger className="bg-background text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {movementTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-foreground">
              Cantidad
            </Label>
            <Input
              id="quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: e.target.value })
              }
              placeholder="0"
              min="1"
              required
              className="bg-background text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason" className="text-foreground">
              Razón/Descripción
            </Label>
            <Textarea
              id="reason"
              value={formData.reason}
              onChange={(e) =>
                setFormData({ ...formData, reason: e.target.value })
              }
              placeholder="Describe el motivo del movimiento..."
              required
              className="bg-background text-foreground"
            />
          </div>

          {selectedProduct && formData.quantity && (
            <div className="rounded-lg bg-muted p-3">
              <p className="text-sm text-muted-foreground">
                Stock actual:{" "}
                <span className="font-medium text-foreground">
                  {selectedProduct.stock}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">
                Stock resultante:{" "}
                <span className="font-medium text-foreground">
                  {formData.type === "entry"
                    ? selectedProduct.stock +
                      Number.parseInt(formData.quantity || "0")
                    : selectedProduct.stock -
                      Number.parseInt(formData.quantity || "0")}
                </span>
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Registrar Movimiento
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
