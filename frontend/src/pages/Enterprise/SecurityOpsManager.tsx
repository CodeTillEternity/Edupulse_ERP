import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { KeyRound, ShieldAlert, UserCheck, Plus, Ban, Copy } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function SecurityOpsManager() {
  const qc = useQueryClient();
  const [keyName, setKeyName] = useState('');
  const [scopes, setScopes] = useState('READ_ONLY');
  const [generatedSecret, setGeneratedSecret] = useState<string | null>(null);

  const [grantor, setGrantor] = useState('superadmin');
  const [delegateUser, setDelegateUser] = useState('');
  const [delegatedRole, setDelegatedRole] = useState('ADMIN');
  const [reason, setReason] = useState('');

  const { data: keys = [] } = useQuery({ queryKey: ['sec-api-keys'], queryFn: enterpriseModulesService.listApiKeys });
  const { data: activities = [] } = useQuery({ queryKey: ['sec-login-activity'], queryFn: enterpriseModulesService.listLoginActivity });
  const { data: delegations = [] } = useQuery({ queryKey: ['sec-delegations'], queryFn: enterpriseModulesService.listDelegations });

  const createKey = useMutation({
    mutationFn: () => enterpriseModulesService.generateApiKey({ keyName, scopes, validDays: 90 }),
    onSuccess: (res) => {
      toast.success('API Key generated (copy it now)');
      setGeneratedSecret(res.plainTextKey);
      setKeyName('');
      qc.invalidateQueries({ queryKey: ['sec-api-keys'] });
    },
  });

  const revokeKey = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.revokeApiKey(id),
    onSuccess: () => {
      toast.success('API Key revoked');
      qc.invalidateQueries({ queryKey: ['sec-api-keys'] });
    },
  });

  const addDelegation = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createDelegation({
        grantorUsername: grantor,
        delegateUsername: delegateUser,
        delegatedRole,
        reason,
      }),
    onSuccess: () => {
      toast.success('Temporary access delegated');
      setDelegateUser('');
      setReason('');
      qc.invalidateQueries({ queryKey: ['sec-delegations'] });
    },
  });

  const revokeDelegation = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.revokeDelegation(id),
    onSuccess: () => {
      toast.success('Delegation revoked');
      qc.invalidateQueries({ queryKey: ['sec-delegations'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <KeyRound className="h-6 w-6 text-indigo-600" />
          Identity, API Keys & Delegated Access
        </h1>
        <p className="text-sm text-slate-500">Scoped integration API keys, time-bound delegated role grants, and login activity monitoring</p>
      </div>

      {generatedSecret && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-emerald-800 uppercase">New API Key (shown once)</div>
            <div className="font-mono text-sm text-emerald-950 mt-1">{generatedSecret}</div>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(generatedSecret);
              toast.success('Copied to clipboard');
            }}
            className="inline-flex items-center gap-1.5 bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
          >
            <Copy className="h-3.5 w-3.5" /> Copy
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-indigo-600" /> Scoped API Access Keys
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <input value={keyName} onChange={(e) => setKeyName(e.target.value)} placeholder="Key Label (e.g. LMS Sync)" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <select value={scopes} onChange={(e) => setScopes(e.target.value)} className="border border-slate-300 rounded-lg px-3 py-2 text-sm">
              <option value="READ_ONLY">READ_ONLY</option>
              <option value="READ_WRITE">READ_WRITE</option>
              <option value="ADMIN_SYNC">ADMIN_SYNC</option>
            </select>
          </div>
          <button onClick={() => createKey.mutate()} disabled={!keyName} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Generate Key
          </button>
          <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
            {keys.map((k: any) => (
              <div key={k.id} className="py-2 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">{k.keyName}</span>
                  <span className="font-mono text-xs text-slate-500 ml-2">{k.keyPrefix}••• ({k.scopes})</span>
                </div>
                {k.isActive ? (
                  <button onClick={() => revokeKey.mutate(k.id)} className="inline-flex items-center gap-1 text-xs bg-rose-50 text-rose-700 px-2.5 py-1 rounded-md hover:bg-rose-100">
                    <Ban className="h-3 w-3" /> Revoke
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Revoked</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-indigo-600" /> Delegated & Temporary Access
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <input value={grantor} onChange={(e) => setGrantor(e.target.value)} placeholder="Grantor" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={delegateUser} onChange={(e) => setDelegateUser(e.target.value)} placeholder="Delegate User" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={delegatedRole} onChange={(e) => setDelegatedRole(e.target.value)} placeholder="Role" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addDelegation.mutate()} disabled={!delegateUser} className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Grant 7-Day Access
          </button>
          <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
            {delegations.map((d: any) => (
              <div key={d.id} className="py-2 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">{d.delegateUsername}</span>
                  <span className="text-xs text-slate-500 ml-2">{d.delegatedRole} · {d.reason || 'Acting'}</span>
                </div>
                {d.isActive ? (
                  <button onClick={() => revokeDelegation.mutate(d.id)} className="inline-flex items-center gap-1 text-xs bg-rose-50 text-rose-700 px-2.5 py-1 rounded-md hover:bg-rose-100">
                    <Ban className="h-3 w-3" /> Revoke
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Revoked</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-indigo-600" /> Recent Login Activity
        </h2>
        <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto">
          {activities.length === 0 ? (
            <div className="text-sm text-slate-400 py-4">No login activity recorded yet.</div>
          ) : (
            activities.map((a: any) => (
              <div key={a.id} className="py-2 text-sm flex justify-between">
                <span><strong>{a.username}</strong> · {a.ipAddress || '127.0.0.1'} · {a.deviceLabel || 'Web Client'}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{a.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
