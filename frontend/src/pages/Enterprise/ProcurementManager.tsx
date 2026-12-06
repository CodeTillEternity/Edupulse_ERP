import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PackageCheck, Plus, CheckCircle2 } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function ProcurementManager() {
  const qc = useQueryClient();
  const [vendorName, setVendorName] = useState('');
  const [sku, setSku] = useState('');
  const [itemName, setItemName] = useState('');

  const { data: vendors = [] } = useQuery({ queryKey: ['vendors'], queryFn: enterpriseModulesService.listVendors });
  const { data: inventory = [] } = useQuery({ queryKey: ['inventory'], queryFn: enterpriseModulesService.listInventory });
  const { data: orders = [] } = useQuery({ queryKey: ['po-orders'], queryFn: enterpriseModulesService.listOrders });
  const { data: analytics } = useQuery({ queryKey: ['po-analytics'], queryFn: enterpriseModulesService.procurementAnalytics });

  const addVendor = useMutation({
    mutationFn: () => enterpriseModulesService.createVendor({ name: vendorName, category: 'General' }),
    onSuccess: () => { toast.success('Vendor added'); setVendorName(''); qc.invalidateQueries({ queryKey: ['vendors'] }); },
  });

  const addItem = useMutation({
    mutationFn: () => enterpriseModulesService.createInventoryItem({ sku, name: itemName, category: 'Supplies', quantityOnHand: 0, reorderLevel: 10 }),
    onSuccess: () => { toast.success('Inventory item added'); setSku(''); setItemName(''); qc.invalidateQueries({ queryKey: ['inventory'] }); },
  });

  const receivePo = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.receiveOrder(id),
    onSuccess: () => {
      toast.success('Goods received & stock updated');
      qc.invalidateQueries({ queryKey: ['po-orders'] });
      qc.invalidateQueries({ queryKey: ['inventory'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <PackageCheck className="w-6 h-6 text-slate-700" /> Procurement &amp; Inventory
        </h1>
        <p className="text-sm text-slate-500">Manage institutional vendors, stock SKUs, purchase orders, and goods receipts.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Vendors</div><div className="text-2xl font-bold">{analytics?.totalVendors ?? vendors.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">SKUs</div><div className="text-2xl font-bold">{analytics?.totalSkus ?? inventory.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Low Stock</div><div className="text-2xl font-bold text-rose-600">{analytics?.lowStockItems ?? 0}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Purchase Orders</div><div className="text-2xl font-bold">{analytics?.totalPurchaseOrders ?? orders.length}</div></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-none p-5 space-y-3">
          <h2 className="font-semibold text-slate-800">Vendors</h2>
          <div className="flex gap-2">
            <input value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder="Vendor Name" className="border rounded-none px-3 py-2 text-sm flex-1" />
            <button onClick={() => addVendor.mutate()} disabled={!vendorName} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium inline-flex items-center gap-1 disabled:opacity-50"><Plus className="w-4 h-4" /> Add</button>
          </div>
          <div className="divide-y text-sm">
            {vendors.map((v: any) => <div key={v.id} className="py-2 flex justify-between"><span className="font-medium">{v.name}</span><span className="text-xs text-slate-500">{v.category}</span></div>)}
          </div>
        </div>

        <div className="bg-white border rounded-none p-5 space-y-3">
          <h2 className="font-semibold text-slate-800">Inventory Catalog</h2>
          <div className="flex gap-2">
            <input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="SKU" className="border rounded-none px-3 py-2 text-sm w-28" />
            <input value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="Item Name" className="border rounded-none px-3 py-2 text-sm flex-1" />
            <button onClick={() => addItem.mutate()} disabled={!sku || !itemName} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium disabled:opacity-50">Add</button>
          </div>
          <div className="divide-y text-sm">
            {inventory.map((i: any) => <div key={i.id} className="py-2 flex justify-between"><span>{i.sku} · {i.name}</span><span className="font-semibold">{i.quantityOnHand} {i.unit}</span></div>)}
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-none p-5">
        <h2 className="font-semibold text-slate-800 mb-3">Purchase Orders</h2>
        <div className="divide-y text-sm">
          {orders.length === 0 ? <p className="text-slate-400 py-4">No purchase orders created yet.</p> : orders.map((o: any) => (
            <div key={o.id} className="py-2.5 flex items-center justify-between">
              <div><span className="font-mono font-medium">{o.poNumber}</span> · {o.itemName} (x{o.quantity}) · ₹{o.totalAmount}</div>
              {o.status !== 'RECEIVED' ? (
                <button onClick={() => receivePo.mutate(o.id)} className="text-xs px-3 py-1 rounded bg-emerald-600 text-white inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Receive GRN</button>
              ) : <span className="text-xs font-semibold text-emerald-600">RECEIVED</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
