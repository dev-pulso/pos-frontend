import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  ArrowUp,
  ArrowDown,
  RefreshCw,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import type { InventoryMovement } from "@/app/interface/inventory.interface";

interface InventoryTableProps {
  movements: InventoryMovement[];
}

export function InventoryTable({ movements }: InventoryTableProps) {
  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const getTypeIcon = (type: InventoryMovement["type"]) => {
    switch (type) {
      case "entry":
        return <ArrowUp className="h-4 w-4 text-success" />;
      case "exit":
        return <ArrowDown className="h-4 w-4 text-destructive" />;
      case "adjustment":
        return <RefreshCw className="h-4 w-4 text-blue-500" />;
      case "return":
        return <RotateCcw className="h-4 w-4 text-accent" />;
      case "loss":
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
    }
  };

  const getTypeLabel = (type: InventoryMovement["type"]) => {
    const labels = {
      entry: "Entrada",
      exit: "Salida",
      adjustment: "Ajuste",
      return: "Devolución",
      loss: "Pérdida",
    };
    return labels[type];
  };

  const getTypeBadgeVariant = (type: InventoryMovement["type"]) => {
    switch (type) {
      case "entry":
        return "bg-success/10 text-success";
      case "exit":
        return "bg-destructive/10 text-destructive";
      case "adjustment":
        return "bg-blue-100 text-blue-600";
      case "return":
        return "bg-accent/10 text-accent";
      case "loss":
        return "bg-destructive/10 text-destructive";
    }
  };

  const sortedMovements = [...movements].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="border-border">
            <TableHead className="text-muted-foreground">Fecha</TableHead>
            <TableHead className="text-muted-foreground">Producto</TableHead>
            <TableHead className="text-muted-foreground">Tipo</TableHead>
            <TableHead className="text-muted-foreground">Cantidad</TableHead>
            <TableHead className="text-muted-foreground">
              Stock Anterior
            </TableHead>
            <TableHead className="text-muted-foreground">Stock Nuevo</TableHead>
            <TableHead className="text-muted-foreground">Razón</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedMovements.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-24 text-center text-muted-foreground"
              >
                No hay movimientos de inventario
              </TableCell>
            </TableRow>
          ) : (
            sortedMovements.map((movement) => (
              <TableRow key={movement.id} className="border-border">
                <TableCell className="text-sm text-foreground">
                  {formatDate(movement.createdAt)}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {movement.productName}
                </TableCell>
                <TableCell>
                  <Badge className={getTypeBadgeVariant(movement.type)}>
                    <span className="mr-1">{getTypeIcon(movement.type)}</span>
                    {getTypeLabel(movement.type)}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {movement.type === "entry" ? "+" : "-"}
                  {movement.quantity}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {movement.previousStock}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {movement.newStock}
                </TableCell>
                <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                  {movement.reason}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
