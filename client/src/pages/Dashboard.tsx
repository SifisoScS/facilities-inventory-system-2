import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertTriangle, Package, Boxes, ClipboardList } from "lucide-react";

export default function Dashboard() {
  const { data: assets, isLoading: assetsLoading } = trpc.assets.list.useQuery();
  const { data: materials, isLoading: materialsLoading } = trpc.materials.list.useQuery();
  const { data: activeBorrows, isLoading: borrowsLoading } = trpc.signInOut.activeBorrows.useQuery();
  const { data: lowStockMaterials, isLoading: lowStockLoading } = trpc.materials.lowStock.useQuery();
  const { data: overdueBorrows, isLoading: overdueLoading } = trpc.signInOut.overdueBorrows.useQuery();

  const isLoading = assetsLoading || materialsLoading || borrowsLoading || lowStockLoading || overdueLoading;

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
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facilities Inventory Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome to your facilities management system</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{assets?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Office furniture & equipment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Materials in Stock</CardTitle>
              <Boxes className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{materials?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Consumable supplies</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Checkouts</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeBorrows?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Items currently borrowed</p>
            </CardContent>
          </Card>

          <Card className={overdueBorrows && overdueBorrows.length > 0 ? "border-red-200 bg-red-50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Items</CardTitle>
              <AlertTriangle className={`h-4 w-4 ${overdueBorrows && overdueBorrows.length > 0 ? "text-red-600" : "text-muted-foreground"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${overdueBorrows && overdueBorrows.length > 0 ? "text-red-600" : ""}`}>
                {overdueBorrows?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground">Items not returned on time</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts and Notices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Low Stock Alert */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Low Stock Alert</CardTitle>
              <CardDescription>Materials below reorder level</CardDescription>
            </CardHeader>
            <CardContent>
              {lowStockMaterials && lowStockMaterials.length > 0 ? (
                <div className="space-y-3">
                  {lowStockMaterials.slice(0, 5).map((material) => (
                    <div key={material.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <div>
                        <p className="font-medium text-sm">{material.itemName}</p>
                        <p className="text-xs text-muted-foreground">{material.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">{material.quantityInStock}</p>
                        <p className="text-xs text-muted-foreground">in stock</p>
                      </div>
                    </div>
                  ))}
                  {lowStockMaterials.length > 5 && (
                    <p className="text-sm text-muted-foreground text-center">+{lowStockMaterials.length - 5} more items</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">All materials are well stocked</p>
              )}
            </CardContent>
          </Card>

          {/* Overdue Checkouts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Overdue Checkouts</CardTitle>
              <CardDescription>Items not returned on time</CardDescription>
            </CardHeader>
            <CardContent>
              {overdueBorrows && overdueBorrows.length > 0 ? (
                <div className="space-y-3">
                  {overdueBorrows.slice(0, 5).map((borrow) => (
                    <div key={borrow.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                      <div>
                        <p className="font-medium text-sm">{borrow.borrowerName}</p>
                        <p className="text-xs text-muted-foreground">Material ID: {borrow.materialId}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm text-red-600">Overdue</p>
                        <p className="text-xs text-muted-foreground">
                          {borrow.expectedReturnDate ? new Date(borrow.expectedReturnDate).toLocaleDateString() : "N/A"}
                        </p>
                      </div>
                    </div>
                  ))}
                  {overdueBorrows.length > 5 && (
                    <p className="text-sm text-muted-foreground text-center">+{overdueBorrows.length - 5} more items</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No overdue items</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <a href="/assets" className="p-4 border rounded-lg hover:bg-accent transition-colors text-center">
                <Package className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-sm">View Assets</p>
              </a>
              <a href="/materials" className="p-4 border rounded-lg hover:bg-accent transition-colors text-center">
                <Boxes className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <p className="font-medium text-sm">Manage Materials</p>
              </a>
              <a href="/sign-in-out" className="p-4 border rounded-lg hover:bg-accent transition-colors text-center">
                <ClipboardList className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                <p className="font-medium text-sm">Sign-In/Out</p>
              </a>
              <a href="/sign-in-out" className="p-4 border rounded-lg hover:bg-accent transition-colors text-center">
                <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                <p className="font-medium text-sm">View Alerts</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
