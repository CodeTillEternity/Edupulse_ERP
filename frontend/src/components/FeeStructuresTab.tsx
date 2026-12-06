import React, { useState, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  PlusCircle, CheckCircle, AlertCircle, Loader2,
  ReceiptText, Layers, RefreshCw, Search, Download, Printer
} from 'lucide-react';
import { useInstitutionStore } from '../store/useInstitutionStore';
import {
  useFeeStructures,
  useFeeHeads,
  useCreateFeeStructure,
  useApproveFeeStructure,
  useAddComponentToFeeStructure,
  useCreateFeeHead,
  formatCurrency,
  parseAmount,
  type FeeStructure,
  type FeeHead
} from '../hooks/queries/useFinance';
import { usePrograms, useAcademicYears } from '../hooks/queries/useAcademics';
import { formatAcademicYearLabel, formatProgramLabel } from '../lib/academicUtils';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { toast } from 'sonner';

export function FeeStructuresTab() {
  const queryClient = useQueryClient();
  const { institution } = useInstitutionStore();
  const {
    data: structures = [],
    isLoading: isLoadingStructures,
    isError: isErrorStructures,
    refetch: refetchStructures
  } = useFeeStructures();

  const {
    data: feeHeads = [],
    isLoading: isLoadingHeads,
    isError: isErrorHeads,
    refetch: refetchHeads
  } = useFeeHeads();

  const { data: programs = [] } = usePrograms();
  const { data: academicYears = [] } = useAcademicYears();

  const createStructureMutation = useCreateFeeStructure();
  const approveStructureMutation = useApproveFeeStructure();
  const addComponentMutation = useAddComponentToFeeStructure();
  const createFeeHeadMutation = useCreateFeeHead();

  // Active sub-tab state
  const [activeSubTab, setActiveSubTab] = useState<'structures' | 'fee-heads'>('structures');
  const [searchQuery, setSearchQuery] = useState('');

  // Create Structure Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [structName, setStructName] = useState('');
  const [structCode, setStructCode] = useState('');
  const [structProgramId, setStructProgramId] = useState('');
  const [structAcademicYearId, setStructAcademicYearId] = useState('');

  // Add Component Modal
  const [activeStructureForComp, setActiveStructureForComp] = useState<FeeStructure | null>(null);
  const [compHeadId, setCompHeadId] = useState('');
  const [compAmount, setCompAmount] = useState('');

  // Create Fee Head Modal
  const [isHeadModalOpen, setIsHeadModalOpen] = useState(false);
  const [headName, setHeadName] = useState('');
  const [headCode, setHeadCode] = useState('');
  const [headDescription, setHeadDescription] = useState('');

  const handleCreateStructure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!structName.trim()) {
      toast.error('Structure Name is required.');
      return;
    }
    const code = structCode.trim() || `FS-${Date.now().toString().slice(-6)}`;

    createStructureMutation.mutate({
      name: structName.trim(),
      code,
      programId: structProgramId ? Number(structProgramId) : undefined,
      academicYearId: structAcademicYearId ? Number(structAcademicYearId) : undefined,
    }, {
      onSuccess: () => {
        toast.success(`Fee Structure "${structName}" created successfully!`);
        setIsCreateOpen(false);
        setStructName('');
        setStructCode('');
        setStructProgramId('');
        setStructAcademicYearId('');
      },
      onError: (err: any) => {
        toast.error(err.response?.data?.message || err.message || 'Failed to create fee structure');
      }
    });
  };

  const handleApprove = (id: number) => {
    approveStructureMutation.mutate(id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['naacMetrics'] });
        queryClient.invalidateQueries({ queryKey: ['studentFees'] });
        toast.success('Fee structure approved and active for assignment!');
      },
      onError: (err: any) => toast.error(err.response?.data?.message || err.message || 'Approval failed'),
    });
  };

  const handleAddComponent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStructureForComp || !compHeadId || !compAmount) {
      toast.error('Please choose a fee head and enter an amount.');
      return;
    }
    const amt = parseFloat(compAmount);
    if (isNaN(amt) || amt <= 0) {
      toast.error('Amount must be a positive number.');
      return;
    }

    addComponentMutation.mutate({
      structureId: activeStructureForComp.id,
      headId: Number(compHeadId),
      amount: amt,
    }, {
      onSuccess: () => {
        toast.success('Component added to fee structure!');
        setActiveStructureForComp(null);
        setCompHeadId('');
        setCompAmount('');
      },
      onError: (err: any) => {
        toast.error(err.response?.data?.message || err.message || 'Failed to add component');
      }
    });
  };

  const handleCreateHead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!headName.trim()) {
      toast.error('Fee Head Name is required.');
      return;
    }
    const code = headCode.trim() || `HEAD-${Date.now().toString().slice(-4)}`;

    createFeeHeadMutation.mutate({
      name: headName.trim(),
      code,
      description: headDescription.trim() || undefined,
    }, {
      onSuccess: () => {
        toast.success(`Fee Head "${headName}" created!`);
        setIsHeadModalOpen(false);
        setHeadName('');
        setHeadCode('');
        setHeadDescription('');
      },
      onError: (err: any) => {
        toast.error(err.response?.data?.message || err.message || 'Failed to create fee head');
      }
    });
  };

  const filteredStructures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return structures;
    return structures.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q)
    );
  }, [structures, searchQuery]);

  const filteredFeeHeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return feeHeads;
    return feeHeads.filter(
      (h: FeeHead) =>
        h.name.toLowerCase().includes(q) ||
        h.code.toLowerCase().includes(q) ||
        (h.description || '').toLowerCase().includes(q)
    );
  }, [feeHeads, searchQuery]);

  const exportBlueprintsCsv = () => {
    const isStructures = activeSubTab === 'structures';
    const headers = isStructures
      ? ['Code', 'Structure Name', 'Status', 'Components Breakdown', 'Total Gross (INR)']
      : ['Head ID', 'Code', 'Fee Head Name', 'Description', 'Status'];

    const rows = isStructures
      ? filteredStructures.map((s) => {
          const totalGross = s.components?.reduce((sum, c) => sum + parseAmount(c.amount), 0) ?? 0;
          const compText = (s.components || [])
            .map((c) => `${c.feeHeadName || c.feeHeadCode || `Head #${c.feeHeadId}`}: INR ${parseAmount(c.amount)}`)
            .join(' | ');
          return [s.code, s.name, s.active ? 'APPROVED' : 'DRAFT', compText || 'None', totalGross.toFixed(2)];
        })
      : filteredFeeHeads.map((h: FeeHead) => [
          String(h.id),
          h.code,
          h.name,
          h.description || '—',
          h.isActive !== false ? 'ACTIVE' : 'INACTIVE',
        ]);

    const metaRows = [
      [isStructures ? 'INSTITUTIONAL FEE STRUCTURES SCHEDULE' : 'INSTITUTIONAL FEE HEADS MASTER', '', '', '', ''],
      ['Institution', institution.name || 'Central University System', '', '', ''],
      ['Institution Code', institution.code || 'CUS-01', '', '', ''],
      ['Exported On', new Date().toISOString(), '', '', ''],
      ['', '', '', '', '']
    ];

    const all = [...metaRows, headers, ...rows];
    const csvContent = 'data:text/csv;charset=utf-8,' + all.map((r) => r.map((c) => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${isStructures ? 'Fee_Structures' : 'Fee_Heads'}_${institution.code || 'INST'}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${isStructures ? 'fee structures' : 'fee heads'} register (CSV).`);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 bg-white p-4 rounded-none border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
            {activeSubTab === 'structures' ? 'Fee Structures & Components' : 'Institutional Fee Heads'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {activeSubTab === 'structures'
              ? 'Define institutional tuition templates and approve structures for student billing.'
              : 'Configure reusable accounting heads (e.g. Tuition, Lab, Hostel) applied across fee structures.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeSubTab === 'structures' ? 'structures' : 'fee heads'}...`}
              className="pl-8 pr-3 h-8 text-xs w-48 bg-slate-50 border-slate-200"
            />
          </div>
          <Button variant="outline" size="sm" onClick={() => window.print()} className="text-xs h-8 border-slate-300">
            <Printer className="w-3.5 h-3.5 mr-1 text-slate-500" /> Print
          </Button>
          <Button variant="outline" size="sm" onClick={exportBlueprintsCsv} className="text-xs h-8 border-slate-300">
            <Download className="w-3.5 h-3.5 mr-1 text-slate-500" /> Export CSV
          </Button>
          <Button
            variant={activeSubTab === 'fee-heads' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsHeadModalOpen(true)}
            className={`text-xs h-8 ${activeSubTab === 'fee-heads' ? 'bg-black text-white hover:bg-slate-800' : ''}`}
          >
            <Layers className="w-3.5 h-3.5 mr-1" />
            + New Fee Head
          </Button>
          <Button
            variant={activeSubTab === 'structures' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setIsCreateOpen(true)}
            className={`text-xs h-8 ${activeSubTab === 'structures' ? 'bg-black text-white hover:bg-slate-800' : ''}`}
          >
            <PlusCircle className="w-3.5 h-3.5 mr-1" />
            + New Fee Structure
          </Button>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex border-b border-slate-200 space-x-6">
        <button
          type="button"
          onClick={() => setActiveSubTab('structures')}
          className={`pb-2.5 px-1 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center cursor-pointer ${
            activeSubTab === 'structures'
              ? 'border-black text-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <ReceiptText className="w-3.5 h-3.5 mr-1.5" />
          Fee Structures ({structures.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('fee-heads')}
          className={`pb-2.5 px-1 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center cursor-pointer ${
            activeSubTab === 'fee-heads'
              ? 'border-black text-slate-900'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Layers className="w-3.5 h-3.5 mr-1.5" />
          Fee Heads ({feeHeads.length})
        </button>
      </div>

      {/* Sub-Tab 1: Fee Structures Table */}
      {activeSubTab === 'structures' && (
        <div className="bg-white rounded-none border border-slate-200 overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Structure Name & Code</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Program / Academic Year</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Status</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Components</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Total Gross</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingStructures ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto" />
                  </TableCell>
                </TableRow>
              ) : isErrorStructures ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-36 text-center text-rose-600 font-medium">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" />
                      <p className="text-xs font-bold text-rose-800">Failed to load fee structures</p>
                      <p className="text-[11px] text-rose-600">The server encountered an error while retrieving fee structures.</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => refetchStructures()}
                        className="text-xs h-7 border-rose-200 text-rose-700 hover:bg-rose-50 inline-flex items-center mt-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 mr-1" /> Retry
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredStructures.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-40 text-center text-slate-500">
                    <ReceiptText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-800 text-xs">No fee structures found</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Click "+ New Fee Structure" to configure an institutional fee template.</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsCreateOpen(true)}
                      className="text-xs mt-3 h-7"
                    >
                      <PlusCircle className="w-3.5 h-3.5 mr-1" /> Create Fee Structure
                    </Button>
                  </TableCell>
                </TableRow>
              ) : (
                filteredStructures.map((s) => {
                  const totalGross = s.components?.reduce((sum, c) => sum + parseAmount(c.amount), 0) ?? 0;
                  const prog = programs.find(p => p.id === s.programId);
                  const ay = academicYears.find(a => a.id === s.academicYearId);

                  return (
                    <TableRow key={s.id} className="hover:bg-slate-50/60 transition-colors">
                      <TableCell className="text-xs">
                        <p className="font-bold text-slate-900">{s.name}</p>
                        <p className="font-mono text-[10px] text-slate-500">{s.code}</p>
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        <p className="font-medium text-slate-800">{prog ? formatProgramLabel(prog) : 'All Programs'}</p>
                        <p className="text-[10px] text-slate-500">{ay ? ay.name || ay.code : 'Universal'}</p>
                      </TableCell>
                      <TableCell className="text-xs">
                        {s.active ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle className="w-3 h-3 mr-1" /> APPROVED
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            <AlertCircle className="w-3 h-3 mr-1" /> DRAFT
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        {s.components && s.components.length > 0 ? (
                          <div className="space-y-0.5">
                            {s.components.map((c, i) => (
                              <span key={i} className="inline-block mr-1 text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded border border-slate-200 font-mono">
                                {c.feeHeadName || c.feeHeadCode || `Head #${c.feeHeadId}`}: {formatCurrency(c.amount)}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">No components</span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-900 font-mono">
                        {formatCurrency(totalGross)}
                      </TableCell>
                      <TableCell className="text-right space-x-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-[11px] h-7 px-2"
                          onClick={() => setActiveStructureForComp(s)}
                        >
                          + Component
                        </Button>
                        {!s.active && (
                          <Button
                            size="sm"
                            disabled={approveStructureMutation.isPending}
                            className="text-[11px] h-7 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                            onClick={() => handleApprove(s.id)}
                          >
                            Approve
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Sub-Tab 2: Fee Heads Table */}
      {activeSubTab === 'fee-heads' && (
        <div className="bg-white rounded-none border border-slate-200 overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Fee Head Name</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Code</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Description</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600">Status</TableHead>
                <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-600 text-right">Head ID</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingHeads ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto" />
                  </TableCell>
                </TableRow>
              ) : isErrorHeads ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-36 text-center text-rose-600 font-medium">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" />
                      <p className="text-xs font-bold text-rose-800">Failed to load fee heads</p>
                      <p className="text-[11px] text-rose-600">An error occurred while retrieving fee heads from the server.</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => refetchHeads()}
                        className="text-xs h-7 border-rose-200 text-rose-700 hover:bg-rose-50 inline-flex items-center mt-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 mr-1" /> Retry
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredFeeHeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-40 text-center text-slate-500">
                    <Layers className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-800 text-xs">No fee heads found</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Define accounting categories like Tuition, Lab, Hostel, and Examination.</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsHeadModalOpen(true)}
                      className="text-xs mt-3 h-7"
                    >
                      <PlusCircle className="w-3.5 h-3.5 mr-1" /> Create Fee Head
                    </Button>
                  </TableCell>
                </TableRow>
              ) : (
                filteredFeeHeads.map((head: FeeHead) => (
                  <TableRow key={head.id} className="hover:bg-slate-50/60 transition-colors">
                    <TableCell className="text-xs font-bold text-slate-900">
                      {head.name}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-600">
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-[11px]">
                        {head.code}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 max-w-xs truncate">
                      {head.description || <span className="text-slate-400 italic">No description</span>}
                    </TableCell>
                    <TableCell className="text-xs">
                      {head.isActive !== false ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle className="w-3 h-3 mr-1" /> ACTIVE
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          INACTIVE
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-500 text-right">
                      #{head.id}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Modal 1: Create Fee Structure */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="sm:max-w-md bg-white rounded-none shadow-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900">Create Fee Structure</DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Set up a new institutional fee template for programs and academic sessions.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateStructure} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Structure Name *</Label>
              <Input
                placeholder="e.g. B.Tech Computer Science - Annual 2026"
                value={structName}
                onChange={(e) => setStructName(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Code (optional)</Label>
              <Input
                placeholder="e.g. FS-CSE-2026"
                value={structCode}
                onChange={(e) => setStructCode(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">Program</Label>
                <Select value={structProgramId} onValueChange={setStructProgramId}>
                  <SelectTrigger className="text-xs bg-slate-50 border-slate-200">
                    <SelectValue placeholder="All Programs" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.map((p) => (
                      <SelectItem key={p.id} value={String(p.id)} className="text-xs">
                        {formatProgramLabel(p)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-700">Academic Year</Label>
                <Select value={structAcademicYearId} onValueChange={setStructAcademicYearId}>
                  <SelectTrigger className="text-xs bg-slate-50 border-slate-200">
                    <SelectValue placeholder="Universal" />
                  </SelectTrigger>
                  <SelectContent>
                    {academicYears.map((ay) => (
                      <SelectItem key={ay.id} value={String(ay.id)} className="text-xs">
                        {formatAcademicYearLabel(ay)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsCreateOpen(false)} className="text-xs">
                Cancel
              </Button>
              <Button type="submit" size="sm" disabled={createStructureMutation.isPending} className="text-xs bg-black text-white hover:bg-slate-800">
                {createStructureMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                Save Structure
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal 2: Add Component */}
      <Dialog open={!!activeStructureForComp} onOpenChange={(open) => !open && setActiveStructureForComp(null)}>
        <DialogContent className="sm:max-w-md bg-white rounded-none shadow-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900">
              Add Component to {activeStructureForComp?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Attach a fee head and define its amount for this structure.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddComponent} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Fee Head *</Label>
              <Select value={compHeadId} onValueChange={setCompHeadId}>
                <SelectTrigger className="text-xs bg-slate-50 border-slate-200">
                  <SelectValue placeholder={isLoadingHeads ? "Loading fee heads..." : "Select fee head"} />
                </SelectTrigger>
                <SelectContent>
                  {feeHeads.map((h) => (
                    <SelectItem key={h.id} value={String(h.id)} className="text-xs">
                      {h.name} ({h.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Amount (₹) *</Label>
              <Input
                type="number"
                step="0.01"
                placeholder="e.g. 45000.00"
                value={compAmount}
                onChange={(e) => setCompAmount(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
                required
              />
            </div>

            <DialogFooter className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setActiveStructureForComp(null)} className="text-xs">
                Cancel
              </Button>
              <Button type="submit" size="sm" disabled={addComponentMutation.isPending} className="text-xs bg-black text-white hover:bg-slate-800">
                {addComponentMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                Add Component
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal 3: Create Fee Head */}
      <Dialog open={isHeadModalOpen} onOpenChange={setIsHeadModalOpen}>
        <DialogContent className="sm:max-w-md bg-white rounded-none shadow-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900">Define New Fee Head</DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Create a reusable institutional accounting head (e.g. Tuition, Lab, Hostel).
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateHead} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Fee Head Name *</Label>
              <Input
                placeholder="e.g. Examination Fee"
                value={headName}
                onChange={(e) => setHeadName(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Head Code (optional)</Label>
              <Input
                placeholder="e.g. HEAD-EXAM"
                value={headCode}
                onChange={(e) => setHeadCode(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-700">Description (optional)</Label>
              <Input
                placeholder="e.g. Semester examination & evaluation fees"
                value={headDescription}
                onChange={(e) => setHeadDescription(e.target.value)}
                className="text-xs bg-slate-50 border-slate-200"
              />
            </div>

            <DialogFooter className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsHeadModalOpen(false)} className="text-xs">
                Cancel
              </Button>
              <Button type="submit" size="sm" disabled={createFeeHeadMutation.isPending} className="text-xs bg-black text-white hover:bg-slate-800">
                {createFeeHeadMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                Create Head
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
