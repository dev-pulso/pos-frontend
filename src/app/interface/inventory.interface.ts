export interface InventoryMovement {
    id: string
    productId: string
    productName: string
    type: "entry" | "exit" | "adjustment" | "return" | "loss"
    quantity: number
    previousStock: number
    newStock: number
    reason: string
    createdAt: string
}
