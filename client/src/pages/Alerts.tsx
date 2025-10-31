import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertTriangle, Clock, Package, TrendingDown } from "lucide-react";

export default function Alerts() {
  const { data: materials } = trpc.materials.list.useQuery();
  const { data: overdueBorrows } = trpc.signInOut.overdueBorrows.useQuery();
  const { data: activeBorrows } = trpc.signInOut.activeBorrows.useQuery();
  const { data: assets } = trpc.assets.list.useQuery();

  const isLoading = !materials || !overdueBorrows || !activeBorrows || !assets;

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      </DashboardLayout>
    );
  }

  const lowStockMaterials = materials.filter((m) => (m.quantityInStock ?? 0) <= (m.reorderLevel ?? 10));
  const assetsInMaintenance = assets.filter((a) => a.status === "maintenance");
  const assetsNearWarrantyExpiry = assets.filter((a) => {
    if (!a.warrantyExpiry) return false;
    const expiryDate = new Date(a.warrantyExpiry);
    const today = new Date();
    const daysUntilExpiry = Math.floor((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry >= 0 && daysUntilExpiry <= 90;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Alerts</h1>
          <p className="text-muted-foreground mt-2">Monitor critical inventory and asset issues</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className={lowStockMaterials.length > 0 ? "border-yellow-200 bg-yellow-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <TrendingDown className={`h-4 w-4 ${lowStockMaterials.length > 0 ? "text-yellow-600" : "text-green-600"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${lowStockMaterials.length > 0 ? "text-yellow-600" : ""}`}>
                {lowStockMaterials.length}
              </div>
              <p className="text-xs text-muted-foreground">Materials below reorder level</p>
            </CardContent>
          </Card>

          <Card className={overdueBorrows.length > 0 ? "border-red-200 bg-red-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Items</CardTitle>
              <AlertTriangle className={`h-4 w-4 ${overdueBorrows.length > 0 ? "text-red-600" : "text-green-600"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${overdueBorrows.length > 0 ? "text-red-600" : ""}`}>
                {overdueBorrows.length}
              </div>
              <p className="text-xs text-muted-foreground">Items not returned on time</p>
            </CardContent>
          </Card>

          <Card className={assetsInMaintenance.length > 0 ? "border-orange-200 bg-orange-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Maintenance</CardTitle>
              <Package className={`h-4 w-4 ${assetsInMaintenance.length > 0 ? "text-orange-600" : "text-green-600"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${assetsInMaintenance.length > 0 ? "text-orange-600" : ""}`}>
                {assetsInMaintenance.length}
              </div>
              <p className="text-xs text-muted-foreground">Assets currently in maintenance</p>
            </CardContent>
          </Card>

          <Card className={assetsNearWarrantyExpiry.length > 0 ? "border-blue-200 bg-blue-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Warranty Expiring</CardTitle>
              <Clock className={`h-4 w-4 ${assetsNearWarrantyExpiry.length > 0 ? "text-blue-600" : "text-green-600"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${assetsNearWarrantyExpiry.length > 0 ? "text-blue-600" : ""}`}>
                {assetsNearWarrantyExpiry.length}
              </div>
              <p className="text-xs text-muted-foreground">Assets expiring within 90 days</p>
            </CardContent>
          </Card>
        </div>

        {/* Low Stock Materials */}
        {lowStockMaterials.length > 0 && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-900">
                <TrendingDown className="w-5 h-5" />
                Low Stock Materials
              </CardTitle>
              <CardDescription className="text-yellow-800">
                {lowStockMaterials.length} material(s) below reorder level
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {lowStockMaterials.map((material) => (
                  <div key={material.id} className="p-4 bg-white rounded border border-yellow-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-sm">{material.itemName}</p>
                        <p className="text-xs text-muted-foreground">{material.category}</p>
                      </div>
                      <Badge variant="destructive">Low Stock</Badge>
                    </div>
                    <p className="text-sm mt-2">
                      <span className="font-semibold text-yellow-700">{material.quantityInStock ?? 0}</span> in stock
                      <span className="text-yellow-700"> (minimum: {material.reorderLevel ?? 10})</span>
                    </p>
                    {(material.quantityOnOrder ?? 0) > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {material.quantityOnOrder} units on order
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Overdue Items */}
        {overdueBorrows.length > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900">
                <AlertTriangle className="w-5 h-5" />
                Overdue Checkouts
              </CardTitle>
              <CardDescription className="text-red-800">
                {overdueBorrows.length} item(s) not returned on time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Borrower</th>
                      <th className="text-left py-3 px-4">Material</th>
                      <th className="text-left py-3 px-4">Checked Out</th>
                      <th className="text-left py-3 px-4">Expected Return</th>
                      <th className="text-left py-3 px-4">Days Overdue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {overdueBorrows.map((borrow) => {
                      const expectedDate = borrow.expectedReturnDate ? new Date(borrow.expectedReturnDate) : null;
                      const today = new Date();
                      const daysOverdue = expectedDate ? Math.floor((today.getTime() - expectedDate.getTime()) / (1000 * 60 * 60 * 24)) : 0;
                      return (
                        <tr key={borrow.id} className="border-b hover:bg-red-100 transition-colors">
                          <td className="py-3 px-4 font-medium">{borrow.borrowerName}</td>
                          <td className="py-3 px-4 text-muted-foreground">{borrow.materialId}</td>
                          <td className="py-3 px-4 text-sm">
                            {new Date(borrow.dateTimeOut).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-sm text-red-700 font-semibold">
                            {expectedDate ? expectedDate.toLocaleDateString() : "N/A"}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="destructive">{daysOverdue} days</Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Assets in Maintenance */}
        {assetsInMaintenance.length > 0 && (
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-900">
                <Package className="w-5 h-5" />
                Assets in Maintenance
              </CardTitle>
              <CardDescription className="text-orange-800">
                {assetsInMaintenance.length} asset(s) currently in maintenance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {assetsInMaintenance.map((asset) => (
                  <div key={asset.id} className="p-4 bg-white rounded border border-orange-200">
                    <p className="font-semibold text-sm">{asset.assetType}</p>
                    <p className="text-xs text-muted-foreground">{asset.assetId}</p>
                    {asset.room && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {asset.building} - Floor {asset.floor}, Room {asset.room}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Warranty Expiring Soon */}
        {assetsNearWarrantyExpiry.length > 0 && (
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <Clock className="w-5 h-5" />
                Warranty Expiring Soon
              </CardTitle>
              <CardDescription className="text-blue-800">
                {assetsNearWarrantyExpiry.length} asset(s) with warranty expiring within 90 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Asset</th>
                      <th className="text-left py-3 px-4">Asset ID</th>
                      <th className="text-left py-3 px-4">Warranty Expiry</th>
                      <th className="text-left py-3 px-4">Days Remaining</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assetsNearWarrantyExpiry.map((asset) => {
                      const expiryDate = asset.warrantyExpiry ? new Date(asset.warrantyExpiry) : null;
                      const today = new Date();
                      const daysRemaining = expiryDate ? Math.floor((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)) : 0;
                      return (
                        <tr key={asset.id} className="border-b hover:bg-blue-100 transition-colors">
                          <td className="py-3 px-4 font-medium">{asset.assetType}</td>
                          <td className="py-3 px-4 text-muted-foreground">{asset.assetId}</td>
                          <td className="py-3 px-4 text-sm">
                            {expiryDate ? expiryDate.toLocaleDateString() : "N/A"}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={daysRemaining <= 30 ? "destructive" : "secondary"}>
                              {daysRemaining} days
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Alerts */}
        {lowStockMaterials.length === 0 &&
          overdueBorrows.length === 0 &&
          assetsInMaintenance.length === 0 &&
          assetsNearWarrantyExpiry.length === 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">All systems operational</p>
                  <p className="text-muted-foreground text-sm mt-2">No active alerts at this time</p>
                </div>
              </CardContent>
            </Card>
          )}
      </div>
    </DashboardLayout>
  );
}
