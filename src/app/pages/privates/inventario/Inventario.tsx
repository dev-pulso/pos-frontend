import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { InventoryTable } from "./component/inventory-table";
import { InventoryForm } from "./component/inventory-form";
import { useState } from "react";
import type { InventoryMovement } from "@/app/interface/inventory.interface";
import type { Productos } from "@/app/interface/productos.interface";

export default function Inventario() {
  const [formOpen, setFormOpen] = useState(false);

  const [movements, setMovements] = useState<InventoryMovement[]>([]);
  const [products, setProducts] = useState<Productos[]>([]);

  const handleSave = (movement: InventoryMovement) => {
    setMovements((prev) => [...prev, movement]);
    // refreshProducts();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventario</h1>
          <p className="text-muted-foreground">
            Gestiona las entradas, salidas y ajustes de inventario
          </p>
        </div>
        <Button
          onClick={() => setFormOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Movimiento
        </Button>
      </div>

      <InventoryTable movements={movements} />

      <InventoryForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        products={products}
      />
    </div>
  );
}
