import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Landmark, BookOpen, Receipt, Award, Plus, CheckCircle2 } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function AccountingScholarshipsManager() {
  const qc = useQueryClient();
  const [accountCode, setAccountCode] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountType, setAccountType] = useState('ASSET');

  const [deptName, setDeptName] = useState('');
  const [fiscalYear, setFiscalYear] = useState('2026-27');
  const [allocatedAmount, setAllocatedAmount] = useState('500000');

  const [vendorName, setVendorName] = useState('');
  const [billNumber, setBillNumber] = useState('');
  const [billAmount, setBillAmount] = useState('25000');

  const [schName, setSchName] = useState('');
  const [schCode, setSchCode] = useState('');
  const [discountValue, setDiscountValue] = useState('25');

  const { data: accounts = [] } = useQuery({ queryKey: ['gl-accounts'], queryFn: enterpriseModulesService.listGlAccounts });
  const { data: budgets = [] } = useQuery({ queryKey: ['dept-budgets'], queryFn: enterpriseModulesService.listBudgets });
  const { data: payables = [] } = useQuery({ queryKey: ['ap-bills'], queryFn: enterpriseModulesService.listPayables });
  const { data: scholarships = [] } = useQuery({ queryKey: ['scholarships'], queryFn: enterpriseModulesService.listScholarships });
  const { data: analytics } = useQuery({ queryKey: ['accounting-analytics'], queryFn: enterpriseModulesService.accountingAnalytics });

  const addAccount = useMutation({
    mutationFn: () => enterpriseModulesService.createGlAccount({ accountCode, accountName, accountType }),
    onSuccess: () => {
      toast.success('GL Account created');
      setAccountCode('');
      setAccountName('');
      qc.invalidateQueries({ queryKey: ['gl-accounts'] });
      qc.invalidateQueries({ queryKey: ['accounting-analytics'] });
    },
  });

  const addBudget = useMutation({
    mutationFn: () => enterpriseModulesService.saveBudget({ departmentName: deptName, fiscalYear, allocatedAmount: Number(allocatedAmount) }),
    onSuccess: () => {
      toast.success('Department budget saved');
      setDeptName('');
      qc.invalidateQueries({ queryKey: ['dept-budgets'] });
      qc.invalidateQueries({ queryKey: ['accounting-analytics'] });
    },
  });

  const addPayable = useMutation({
    mutationFn: () => enterpriseModulesService.createPayable({ vendorName, billNumber, amount: Number(billAmount) }),
    onSuccess: () => {
      toast.success('Vendor bill recorded');
      setVendorName('');
      setBillNumber('');
      qc.invalidateQueries({ queryKey: ['ap-bills'] });
      qc.invalidateQueries({ queryKey: ['accounting-analytics'] });
    },
  });

  const payBill = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.markPayablePaid(id),
    onSuccess: () => {
      toast.success('Vendor bill marked PAID');
      qc.invalidateQueries({ queryKey: ['ap-bills'] });
      qc.invalidateQueries({ queryKey: ['accounting-analytics'] });
    },
  });

  const addScholarship = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createScholarship({
        name: schName,
        code: schCode,
        discountType: 'PERCENTAGE',
        discountValue: Number(discountValue),
      }),
    onSuccess: () => {
      toast.success('Scholarship program created');
      setSchName('');
      setSchCode('');
      qc.invalidateQueries({ queryKey: ['scholarships'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Landmark className="h-6 w-6 text-indigo-600" />
          General Ledger, Budgets & Scholarships
        </h1>
        <p className="text-sm text-slate-500">Chart of accounts, department budgets, accounts payable, and student financial aid programs</p>
      </div>

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">GL Accounts</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.totalAccounts ?? accounts.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Total Budget Allocated</div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">₹{Number(analytics.totalBudgetAllocated ?? 0).toLocaleString()}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Pending Payables</div>
            <div className="text-2xl font-bold text-amber-600 mt-1">₹{Number(analytics.pendingPayablesAmount ?? 0).toLocaleString()}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Scholarships Awarded</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">₹{Number(analytics.totalScholarshipsAwarded ?? 0).toLocaleString()}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-600" /> Chart of Accounts
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={accountCode} onChange={(e) => setAccountCode(e.target.value)} placeholder="Code (1001)" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={accountName} onChange={(e) => setAccountName(e.target.value)} placeholder="Account Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <select value={accountType} onChange={(e) => setAccountType(e.target.value)} className="border border-slate-300 rounded-lg px-3 py-2 text-sm">
              <option value="ASSET">ASSET</option>
              <option value="LIABILITY">LIABILITY</option>
              <option value="EQUITY">EQUITY</option>
              <option value="REVENUE">REVENUE</option>
              <option value="EXPENSE">EXPENSE</option>
            </select>
          </div>
          <button onClick={() => addAccount.mutate()} disabled={!accountCode || !accountName} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Add GL Account
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {accounts.map((a: any) => (
              <div key={a.id} className="py-2 text-sm flex justify-between">
                <span><strong className="text-slate-900">{a.accountCode}</strong> · {a.accountName} ({a.accountType})</span>
                <span className="font-mono text-slate-700">₹{Number(a.currentBalance ?? 0).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Landmark className="h-4 w-4 text-indigo-600" /> Department Budgets
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={deptName} onChange={(e) => setDeptName(e.target.value)} placeholder="Department" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={fiscalYear} onChange={(e) => setFiscalYear(e.target.value)} placeholder="FY (2026-27)" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" value={allocatedAmount} onChange={(e) => setAllocatedAmount(e.target.value)} placeholder="Allocation" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addBudget.mutate()} disabled={!deptName} className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Allocate Budget
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {budgets.map((b: any) => (
              <div key={b.id} className="py-2 text-sm flex justify-between">
                <span className="font-medium text-slate-900">{b.departmentName} ({b.fiscalYear})</span>
                <span className="text-slate-600">₹{Number(b.spentAmount).toLocaleString()} / ₹{Number(b.allocatedAmount).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Receipt className="h-4 w-4 text-amber-600" /> Accounts Payable (Vendor Bills)
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={vendorName} onChange={(e) => setVendorName(e.target.value)} placeholder="Vendor Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={billNumber} onChange={(e) => setBillNumber(e.target.value)} placeholder="Bill #" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} placeholder="Amount" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addPayable.mutate()} disabled={!vendorName || !billNumber} className="inline-flex items-center gap-1.5 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Record Bill
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {payables.map((p: any) => (
              <div key={p.id} className="py-2 text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-slate-900">{p.vendorName}</span>
                  <span className="text-xs text-slate-500 ml-2">#{p.billNumber} · ₹{Number(p.amount).toLocaleString()}</span>
                </div>
                {p.status !== 'PAID' ? (
                  <button onClick={() => payBill.mutate(p.id)} className="inline-flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md hover:bg-emerald-100">
                    <CheckCircle2 className="h-3 w-3" /> Mark Paid
                  </button>
                ) : (
                  <span className="text-xs text-emerald-700 font-medium">PAID</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Award className="h-4 w-4 text-emerald-600" /> Scholarship & Waiver Programs
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <input value={schName} onChange={(e) => setSchName(e.target.value)} placeholder="Program Name" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={schCode} onChange={(e) => setSchCode(e.target.value)} placeholder="Code (MERIT25)" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} placeholder="% Discount" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addScholarship.mutate()} disabled={!schName || !schCode} className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Create Scholarship
          </button>
          <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
            {scholarships.map((s: any) => (
              <div key={s.id} className="py-2 text-sm flex justify-between">
                <span className="font-medium text-slate-900">{s.name} ({s.code})</span>
                <span className="text-xs text-emerald-700 font-semibold">{s.discountValue}% · {s.awardedCount}/{s.maxAwards} awarded</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
