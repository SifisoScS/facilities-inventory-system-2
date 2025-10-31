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
import { Loader2, Plus, CheckCircle, AlertCircle, Clock, ClipboardList } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function SignInOut() {
  const { data: materials } = trpc.materials.list.useQuery();
  const { data: registers, isLoading, refetch } = trpc.signInOut.list.useQuery();
  const { data: activeBorrows } = trpc.signInOut.activeBorrows.useQuery();
  const { data: overdueBorrows } = trpc.signInOut.overdueBorrows.useQuery();
  const checkoutMutation = trpc.signInOut.checkout.useMutation();
  const checkinMutation = trpc.signInOut.checkin.useMutation();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCheckinOpen, setIsCheckinOpen] = useState(false);
  const [selectedBorrow, setSelectedBorrow] = useState<any>(null);
  const [checkoutForm, setCheckoutForm] = useState({
    materialId: "",
    borrowerName: "",
    woReqNo: "",
    projectType: "",
    destinationDepartment: "",
    quantityBorrowed: 1,
    expectedReturnDate: "",
    notes: "",
  });
  const [checkinForm, setCheckinForm] = useState({
    quantityReturned: 0 as number,
    notes: "",
  });

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await checkoutMutation.mutateAsync({
        ...checkoutForm,
        materialId: parseInt(checkoutForm.materialId),
        expectedReturnDate: checkoutForm.expectedReturnDate ? new Date(checkoutForm.expectedReturnDate) : undefined,
      });
      toast.success("Material checked out successfully");
      setIsCheckoutOpen(false);
      setCheckoutForm({
        materialId: "",
        borrowerName: "",
        woReqNo: "",
        projectType: "",
        destinationDepartment: "",
        quantityBorrowed: 1,
        expectedReturnDate: "",
        notes: "",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to checkout material");
    }
  };

  const handleCheckin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBorrow) return;
    try {
      await checkinMutation.mutateAsync({
        id: selectedBorrow.id,
        quantityReturned: checkinForm.quantityReturned || selectedBorrow.quantityBorrowed,
        notes: checkinForm.notes,
      });
      toast.success("Material checked in successfully");
      setIsCheckinOpen(false);
      setSelectedBorrow(null);
      setCheckinForm({ quantityReturned: 0, notes: "" });
      refetch();
    } catch (error) {
      toast.error("Failed to checkin material");
    }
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
            <h1 className="text-3xl font-bold tracking-tight">Sign-In/Out Register</h1>
            <p className="text-muted-foreground mt-2">Track material checkouts and returns</p>
          </div>
          <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Check Out Material
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-96 overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Check Out Material</DialogTitle>
                <DialogDescription>Record a material checkout</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCheckout} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="materialId">Material *</Label>
                    <Select value={checkoutForm.materialId} onValueChange={(value) => setCheckoutForm({ ...checkoutForm, materialId: value })}>
                      <SelectTrigger id="materialId">
                        <SelectValue placeholder="Select material" />
                      </SelectTrigger>
                      <SelectContent>
                        {materials?.map((material) => (
                          <SelectItem key={material.id} value={material.id.toString()}>
                            {material.itemName} ({material.quantityInStock} available)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="borrowerName">Borrower Name *</Label>
                    <Input
                      id="borrowerName"
                      value={checkoutForm.borrowerName}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, borrowerName: e.target.value })}
                      placeholder="Facilities Assistant name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="woReqNo">Work Order / Request No.</Label>
                    <Input
                      id="woReqNo"
                      value={checkoutForm.woReqNo}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, woReqNo: e.target.value })}
                      placeholder="e.g., WO-2024-001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectType">Project Type</Label>
                    <Input
                      id="projectType"
                      value={checkoutForm.projectType}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, projectType: e.target.value })}
                      placeholder="e.g., Maintenance, Repair"
                    />
                  </div>
                  <div>
                    <Label htmlFor="destinationDepartment">Destination Department</Label>
                    <Input
                      id="destinationDepartment"
                      value={checkoutForm.destinationDepartment}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, destinationDepartment: e.target.value })}
                      placeholder="e.g., Floor 3, Office A"
                    />
                  </div>
                  <div>
                    <Label htmlFor="quantityBorrowed">Quantity</Label>
                    <Input
                      id="quantityBorrowed"
                      type="number"
                      value={checkoutForm.quantityBorrowed}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, quantityBorrowed: parseInt(e.target.value) || 1 })}
                      min="1"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="expectedReturnDate">Expected Return Date</Label>
                    <Input
                      id="expectedReturnDate"
                      type="datetime-local"
                      value={checkoutForm.expectedReturnDate}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, expectedReturnDate: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={checkoutForm.notes}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, notes: e.target.value })}
                    placeholder="Additional notes"
                    rows={2}
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsCheckoutOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={checkoutMutation.isPending}>
                    {checkoutMutation.isPending ? "Processing..." : "Check Out"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Checkouts</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeBorrows?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Items currently borrowed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Items</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{overdueBorrows?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Items not returned on time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{registers?.length || 0}</div>
              <p className="text-xs text-muted-foreground">All checkouts and returns</p>
            </CardContent>
          </Card>
        </div>

        {/* Active Borrows */}
        {activeBorrows && activeBorrows.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Active Checkouts</CardTitle>
              <CardDescription>Items currently borrowed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Borrower</th>
                      <th className="text-left py-3 px-4">Material ID</th>
                      <th className="text-right py-3 px-4">Qty</th>
                      <th className="text-left py-3 px-4">Checked Out</th>
                      <th className="text-left py-3 px-4">Expected Return</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeBorrows.map((borrow) => (
                      <tr key={borrow.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{borrow.borrowerName}</td>
                        <td className="py-3 px-4 text-muted-foreground">{borrow.materialId}</td>
                        <td className="py-3 px-4 text-right">{borrow.quantityBorrowed}</td>
                        <td className="py-3 px-4 text-sm">
                          {new Date(borrow.dateTimeOut).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {borrow.expectedReturnDate ? new Date(borrow.expectedReturnDate).toLocaleDateString() : "N/A"}
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                            Borrowed
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Dialog open={isCheckinOpen && selectedBorrow?.id === borrow.id} onOpenChange={setIsCheckinOpen}>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedBorrow(borrow);
                                  setCheckinForm({ quantityReturned: borrow.quantityBorrowed || 0, notes: "" });
                                }}
                              >
                                Check In
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Check In Material</DialogTitle>
                                <DialogDescription>
                                  Record return of material from {borrow.borrowerName}
                                </DialogDescription>
                              </DialogHeader>
                              <form onSubmit={handleCheckin} className="space-y-4">
                                <div>
                                  <Label htmlFor="quantityReturned">Quantity Returned</Label>
                      <Input
                        id="quantityReturned"
                        type="number"
                        value={checkinForm.quantityReturned}
                        onChange={(e) => setCheckinForm({ ...checkinForm, quantityReturned: parseInt(e.target.value) || 0 })}
                        min="0"
                        max={borrow?.quantityBorrowed || 1}
                      />
                                </div>
                                <div>
                                  <Label htmlFor="checkinNotes">Notes</Label>
                                  <Textarea
                                    id="checkinNotes"
                                    value={checkinForm.notes}
                                    onChange={(e) => setCheckinForm({ ...checkinForm, notes: e.target.value })}
                                    placeholder="Any notes about the return"
                                    rows={2}
                                  />
                                </div>
                                <div className="flex gap-2 justify-end">
                                  <Button type="button" variant="outline" onClick={() => setIsCheckinOpen(false)}>
                                    Cancel
                                  </Button>
                                  <Button type="submit" disabled={checkinMutation.isPending}>
                                    {checkinMutation.isPending ? "Processing..." : "Check In"}
                                  </Button>
                                </div>
                              </form>
                            </DialogContent>
                          </Dialog>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>All checkouts and returns</CardDescription>
          </CardHeader>
          <CardContent>
            {registers && registers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4">Borrower</th>
                      <th className="text-left py-3 px-4">Material ID</th>
                      <th className="text-left py-3 px-4">Checked Out</th>
                      <th className="text-left py-3 px-4">Returned</th>
                      <th className="text-left py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registers.map((register) => (
                      <tr key={register.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{register.borrowerName}</td>
                        <td className="py-3 px-4 text-muted-foreground">{register.materialId}</td>
                        <td className="py-3 px-4 text-sm">
                          {new Date(register.dateTimeOut).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {register.dateTimeReturned ? new Date(register.dateTimeReturned).toLocaleDateString() : "-"}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            register.status === "returned" ? "bg-green-100 text-green-800" :
                            register.status === "borrowed" ? "bg-blue-100 text-blue-800" :
                            register.status === "overdue" ? "bg-red-100 text-red-800" :
                            "bg-gray-100 text-gray-800"
                          }`}>
                            {register.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <ClipboardList className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No transactions yet. Start by checking out a material.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
