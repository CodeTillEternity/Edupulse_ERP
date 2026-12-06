import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FlaskConical, Plus } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function ResearchManager() {
  const qc = useQueryClient();
  const [title, setTitle] = useState('');
  const [pi, setPi] = useState('');
  const [grantAmount, setGrantAmount] = useState('500000');

  const { data: projects = [] } = useQuery({ queryKey: ['research-projects'], queryFn: enterpriseModulesService.listProjects });
  const { data: outputs = [] } = useQuery({ queryKey: ['research-outputs'], queryFn: enterpriseModulesService.listOutputs });
  const { data: analytics } = useQuery({ queryKey: ['research-analytics'], queryFn: enterpriseModulesService.researchAnalytics });

  const create = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createProject({
        title,
        principalInvestigator: pi,
        grantAmount: Number(grantAmount),
        status: 'ACTIVE',
      }),
    onSuccess: () => {
      toast.success('Research grant recorded');
      setTitle('');
      setPi('');
      qc.invalidateQueries({ queryKey: ['research-projects'] });
      qc.invalidateQueries({ queryKey: ['research-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <FlaskConical className="w-6 h-6 text-slate-700" /> Research &amp; Grants
        </h1>
        <p className="text-sm text-slate-500">Track funded research projects, grant utilization, publications, and patents.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Projects</div><div className="text-2xl font-bold">{analytics?.totalProjects ?? projects.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Sanctioned Grants</div><div className="text-2xl font-bold text-emerald-600">₹{analytics?.totalGrantAmount ?? 0}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Publications</div><div className="text-2xl font-bold">{analytics?.publicationsCount ?? outputs.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Patents</div><div className="text-2xl font-bold text-slate-700">{analytics?.patentsCount ?? 0}</div></div>
      </div>

      <div className="bg-white border rounded-none p-5 space-y-4">
        <h2 className="font-semibold text-slate-800">Register Research Project</h2>
        <div className="flex flex-wrap gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project Title" className="border rounded-none px-3 py-2 text-sm flex-1 min-w-[220px]" />
          <input value={pi} onChange={(e) => setPi(e.target.value)} placeholder="Principal Investigator" className="border rounded-none px-3 py-2 text-sm w-48" />
          <input value={grantAmount} onChange={(e) => setGrantAmount(e.target.value)} type="number" placeholder="Grant (INR)" className="border rounded-none px-3 py-2 text-sm w-36" />
          <button onClick={() => create.mutate()} disabled={!title || !pi} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium inline-flex items-center gap-1 disabled:opacity-50"><Plus className="w-4 h-4" /> Add</button>
        </div>

        <div className="divide-y text-sm">
          {projects.map((p: any) => (
            <div key={p.id} className="py-3 flex justify-between">
              <div><span className="font-medium">{p.title}</span><div className="text-xs text-slate-500">PI: {p.principalInvestigator} · Status: {p.status}</div></div>
              <div className="text-right font-semibold">₹{p.utilizedAmount} / ₹{p.grantAmount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
