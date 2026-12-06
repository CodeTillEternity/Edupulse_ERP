import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Boxes, Plus, TrendingDown } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function AssetManager() {
  const qc = useQueryClient();
  const [assetTag, setAssetTag] = useState('');
  const [name, setName] = useState('');
  const [cost, setCost] = useState('50000');

  const { data: assets = [] } = useQuery({ queryKey: ['assets'], queryFn: enterpriseModulesService.listAssets });
  const { data: analytics } = useQuery({ queryKey: ['asset-analytics'], queryFn: enterpriseModulesService.assetAnalytics });

  const register = useMutation({
    mutationFn: () =>
      enterpriseModulesService.registerAsset({
        assetTag,
        name,
        category: 'IT_HARDWARE',
        purchaseCost: Number(cost),
        depreciationRatePct: 10,
      }),
    onSuccess: () => {
      toast.success('Asset registered');
      setAssetTag('');
      setName('');
      qc.invalidateQueries({ queryKey: ['assets'] });
      qc.invalidateQueries({ queryKey: ['asset-analytics'] });
    },
  });

  const depreciate = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.depreciateAsset(id),
    onSuccess: () => {
      toast.success('Depreciation applied');
      qc.invalidateQueries({ queryKey: ['assets'] });
      qc.invalidateQueries({ queryKey: ['asset-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Boxes className="w-6 h-6 text-slate-700" /> Institutional Asset Registry
        </h1>
        <p className="text-sm text-slate-500">Track campus equipment, allocations, maintenance, and annual depreciation.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Total Assets</div><div className="text-2xl font-bold">{analytics?.totalAssets ?? assets.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Allocated</div><div className="text-2xl font-bold text-slate-700">{analytics?.allocatedAssets ?? 0}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Book Value</div><div className="text-2xl font-bold text-emerald-600">₹{analytics?.totalBookValue ?? 0}</div></div>
      </div>

      <div className="bg-white border rounded-none p-5 space-y-4">
        <h2 className="font-semibold text-slate-800">Register New Asset</h2>
        <div className="flex flex-wrap gap-2">
          <input value={assetTag} onChange={(e) => setAssetTag(e.target.value)} placeholder="Asset Tag (e.g. AST-001)" className="border rounded-none px-3 py-2 text-sm w-44" />
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Asset Name" className="border rounded-none px-3 py-2 text-sm flex-1 min-w-[200px]" />
          <input value={cost} onChange={(e) => setCost(e.target.value)} type="number" placeholder="Cost (INR)" className="border rounded-none px-3 py-2 text-sm w-36" />
          <button onClick={() => register.mutate()} disabled={!assetTag || !name} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium inline-flex items-center gap-1 disabled:opacity-50"><Plus className="w-4 h-4" /> Register</button>
        </div>

        <div className="divide-y text-sm">
          {assets.map((a: any) => (
            <div key={a.id} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-mono font-semibold">{a.assetTag}</span> · {a.name}
                <div className="text-xs text-slate-500">Book Value: ₹{a.currentBookValue} · {a.lifecycleStatus}</div>
              </div>
              <button onClick={() => depreciate.mutate(a.id)} className="text-xs px-3 py-1 rounded border hover:bg-slate-50 inline-flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" /> Depreciate
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
