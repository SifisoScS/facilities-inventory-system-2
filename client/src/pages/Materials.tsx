import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, Trash2, Edit2, AlertTriangle, Boxes } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Materials() {
  const { data: materials, isLoading, refetch } = trpc.materials.list.useQuery();
  const { data: lowStockMaterials } = trpc.materials.lowStock.useQuery();
  const createMaterial = trpc.materials.create.useMutation();
  const updateMaterial = trpc.materials.update.useMutation();
  const deleteMaterial = trpc.materials.delete.useMutation();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    itemId: "",
    itemName: "",
    category: "",
    description: "",
    quantityInStock: 0,
    reorderLevel: 10,
    quantityOnOrder: 0,
    pricePerUnit: "",
    unit: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateMaterial.mutateAsync({
          id: editingId,
          data: formData,
        });
        toast.success("Material updated successfully");
      } else {
        await createMaterial.mutateAsync(formData);
        toast.success("Material created successfully");
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        itemId: "",
        itemName: "",
        category: "",
        description: "",
        quantityInStock: 0,
        reorderLevel: 10,
        quantityOnOrder: 0,
        pricePerUnit: "",
        unit: "",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to save material");
    }
  };

  const handleEdit = (material: any) => {
    setEditingId(material.id);
    setFormData({
      itemId: material.itemId,
      itemName: material.itemName,
      category: material.category,
      description: material.description || "",
      quantityInStock: material.quantityInStock || 0,
      reorderLevel: material.reorderLevel || 10,
      quantityOnOrder: material.quantityOnOrder || 0,
      pricePerUnit: material.pricePerUnit || "",
      unit: material.unit || "",
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this material?")) {
      try {
        await deleteMaterial.mutateAsync({ id });
        toast.success("Material deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete material");
      }
    }
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
    setEditingId(null);
    setFormData({
      itemId: "",
      itemName: "",
      category: "",
      description: "",
      quantityInStock: 0,
      reorderLevel: 10,
      quantityOnOrder: 0,
      pricePerUnit: "",
      unit: "",
    });
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  const isLowStock = (material: any) => material.quantityInStock <= material.reorderLevel;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Materials Inventory</h1>
            <p className="text-muted-foreground mt-2">Manage consumable supplies and materials</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingId(null)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Material
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-96 overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Material" : "Add New Material"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update material details" : "Create a new material record"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="itemId">Item ID *</Label>
                    <Input
                      id="itemId"
                      value={formData.itemId}
                      onChange={(e) => setFormData({ ...formData, itemId: e.target.value })}
                      placeholder="e.g., MAT-001"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="itemName">Item Name *</Label>
                    <Input
                      id="itemName"
                      value={formData.itemName}
                      onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                      placeholder="e.g., Electrical Wire"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="e.g., Electrical, Painting"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="e.g., piece, box, liter"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quantityInStock">Quantity in Stock</Label>
                    <Input
                      id="quantityInStock"
                      type="number"
                      value={formData.quantityInStock}
                      onChange={(e) => setFormData({ ...formData, quantityInStock: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="reorderLevel">Reorder Level</Label>
                    <Input
                      id="reorderLevel"
                      type="number"
                      value={formData.reorderLevel}
                      onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) || 10 })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="quantityOnOrder">Quantity on Order</Label>
                    <Input
                      id="quantityOnOrder"
                      type="number"
                      value={formData.quantityOnOrder}
                      onChange={(e) => setFormData({ ...formData, quantityOnOrder: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pricePerUnit">Price Per Unit</Label>
                    <Input
                      id="pricePerUnit"
                      value={formData.pricePerUnit}
                      onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Material description"
                    rows={2}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={handleCloseDialog}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMaterial.isPending || updateMaterial.isPending}>
                    {createMaterial.isPending || updateMaterial.isPending ? "Saving..." : "Save Material"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Low Stock Alert */}
        {lowStockMaterials && lowStockMaterials.length > 0 && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-900">
                <AlertTriangle className="w-5 h-5" />
                Low Stock Alert
              </CardTitle>
              <CardDescription className="text-yellow-800">
                {lowStockMaterials.length} material(s) below reorder level
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {lowStockMaterials.map((material) => (
                  <div key={material.id} className="p-3 bg-white rounded border border-yellow-200">
                    <p className="font-medium text-sm">{material.itemName}</p>
                    <p className="text-xs text-muted-foreground">{material.category}</p>
                    <p className="text-sm mt-2">
                      <span className="font-semibold">{material.quantityInStock}</span> in stock
                      <span className="text-yellow-700"> (min: {material.reorderLevel})</span>
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Material List</CardTitle>
            <CardDescription>Total materials: {materials?.length || 0}</CardDescription>
          </CardHeader>
          <CardContent>
            {materials && materials.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Item ID</th>
                      <th className="text-left py-3 px-4">Item Name</th>
                      <th className="text-left py-3 px-4">Category</th>
                      <th className="text-right py-3 px-4">In Stock</th>
                      <th className="text-right py-3 px-4">Reorder Level</th>
                      <th className="text-right py-3 px-4">On Order</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materials.map((material) => (
                      <tr key={material.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{material.itemId}</td>
                        <td className="py-3 px-4">{material.itemName}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{material.category}</td>
                        <td className="py-3 px-4 text-right font-medium">{material.quantityInStock}</td>
                        <td className="py-3 px-4 text-right text-muted-foreground">{material.reorderLevel}</td>
                        <td className="py-3 px-4 text-right text-muted-foreground">{material.quantityOnOrder || 0}</td>
                        <td className="py-3 px-4">
                          {isLowStock(material) ? (
                            <span className="px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                              Low Stock
                            </span>
                          ) : (
                            <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                              OK
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(material)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(material.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Boxes className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No materials found. Create one to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
