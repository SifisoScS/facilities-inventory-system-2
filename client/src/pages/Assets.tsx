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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, Trash2, Edit2, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Assets() {
  const { data: assets, isLoading, refetch } = trpc.assets.list.useQuery();
  const createAsset = trpc.assets.create.useMutation();
  const updateAsset = trpc.assets.update.useMutation();
  const deleteAsset = trpc.assets.delete.useMutation();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    assetId: "",
    assetType: "",
    description: "",
    serialNumber: "",
    barcode: "",
    building: "",
    floor: "",
    room: "",
    assignedTo: "",
    condition: "good" as const,
    status: "active" as const,
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateAsset.mutateAsync({
          id: editingId,
          data: formData,
        });
        toast.success("Asset updated successfully");
      } else {
        await createAsset.mutateAsync(formData);
        toast.success("Asset created successfully");
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        assetId: "",
        assetType: "",
        description: "",
        serialNumber: "",
        barcode: "",
        building: "",
        floor: "",
        room: "",
        assignedTo: "",
        condition: "good",
        status: "active",
        notes: "",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to save asset");
    }
  };

  const handleEdit = (asset: any) => {
    setEditingId(asset.id);
    setFormData({
      assetId: asset.assetId,
      assetType: asset.assetType,
      description: asset.description || "",
      serialNumber: asset.serialNumber || "",
      barcode: asset.barcode || "",
      building: asset.building || "",
      floor: asset.floor || "",
      room: asset.room || "",
      assignedTo: asset.assignedTo || "",
      condition: asset.condition || "good",
      status: asset.status || "active",
      notes: asset.notes || "",
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this asset?")) {
      try {
        await deleteAsset.mutateAsync({ id });
        toast.success("Asset deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete asset");
      }
    }
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
    setEditingId(null);
    setFormData({
      assetId: "",
      assetType: "",
      description: "",
      serialNumber: "",
      barcode: "",
      building: "",
      floor: "",
      room: "",
      assignedTo: "",
      condition: "good",
      status: "active",
      notes: "",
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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Assets Management</h1>
            <p className="text-muted-foreground mt-2">Manage office furniture and equipment</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingId(null)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Asset
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-96 overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Asset" : "Add New Asset"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update asset details" : "Create a new asset record"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="assetId">Asset ID *</Label>
                    <Input
                      id="assetId"
                      value={formData.assetId}
                      onChange={(e) => setFormData({ ...formData, assetId: e.target.value })}
                      placeholder="e.g., ASSET-001"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="assetType">Asset Type *</Label>
                    <Input
                      id="assetType"
                      value={formData.assetType}
                      onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                      placeholder="e.g., Office Desk"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="serialNumber">Serial Number</Label>
                    <Input
                      id="serialNumber"
                      value={formData.serialNumber}
                      onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="barcode">Barcode</Label>
                    <Input
                      id="barcode"
                      value={formData.barcode}
                      onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="building">Building</Label>
                    <Input
                      id="building"
                      value={formData.building}
                      onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="floor">Floor</Label>
                    <Input
                      id="floor"
                      value={formData.floor}
                      onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="room">Room</Label>
                    <Input
                      id="room"
                      value={formData.room}
                      onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="assignedTo">Assigned To</Label>
                    <Input
                      id="assignedTo"
                      value={formData.assignedTo}
                      onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="condition">Condition</Label>
                    <Select value={formData.condition} onValueChange={(value: any) => setFormData({ ...formData, condition: value })}>
                      <SelectTrigger id="condition">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                        <SelectItem value="damaged">Damaged</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Asset description"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Additional notes"
                    rows={2}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={handleCloseDialog}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createAsset.isPending || updateAsset.isPending}>
                    {createAsset.isPending || updateAsset.isPending ? "Saving..." : "Save Asset"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Asset List</CardTitle>
            <CardDescription>Total assets: {assets?.length || 0}</CardDescription>
          </CardHeader>
          <CardContent>
            {assets && assets.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Asset ID</th>
                      <th className="text-left py-3 px-4">Type</th>
                      <th className="text-left py-3 px-4">Location</th>
                      <th className="text-left py-3 px-4">Condition</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((asset) => (
                      <tr key={asset.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{asset.assetId}</td>
                        <td className="py-3 px-4">{asset.assetType}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {asset.building && asset.floor && asset.room
                            ? `${asset.building} - Floor ${asset.floor}, Room ${asset.room}`
                            : "Not assigned"}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            asset.condition === "excellent" ? "bg-green-100 text-green-800" :
                            asset.condition === "good" ? "bg-blue-100 text-blue-800" :
                            asset.condition === "fair" ? "bg-yellow-100 text-yellow-800" :
                            asset.condition === "poor" ? "bg-orange-100 text-orange-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {asset.condition}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            asset.status === "active" ? "bg-green-100 text-green-800" :
                            asset.status === "inactive" ? "bg-gray-100 text-gray-800" :
                            asset.status === "maintenance" ? "bg-yellow-100 text-yellow-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {asset.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(asset)}
                            >
                              <Edit2 className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(asset.id)}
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
                <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No assets found. Create one to get started.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
