import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Briefcase, Building2, Plus, UserCheck } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function PlacementManager() {
  const qc = useQueryClient();
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [hrEmail, setHrEmail] = useState('');
  const [jobCompanyId, setJobCompanyId] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [ctcLpa, setCtcLpa] = useState('12');
  const [minCgpa, setMinCgpa] = useState('7.0');

  const { data: companies = [] } = useQuery({ queryKey: ['placement-companies'], queryFn: enterpriseModulesService.listCompanies });
  const { data: jobs = [] } = useQuery({ queryKey: ['placement-jobs'], queryFn: enterpriseModulesService.listJobs });
  const { data: applications = [] } = useQuery({ queryKey: ['placement-applications'], queryFn: enterpriseModulesService.listApplications });
  const { data: analytics } = useQuery({ queryKey: ['placement-analytics'], queryFn: enterpriseModulesService.placementAnalytics });

  const addCompany = useMutation({
    mutationFn: () => enterpriseModulesService.createCompany({ name: companyName, industry, hrEmail }),
    onSuccess: () => {
      toast.success('Recruiter company added');
      setCompanyName('');
      setIndustry('');
      setHrEmail('');
      qc.invalidateQueries({ queryKey: ['placement-companies'] });
      qc.invalidateQueries({ queryKey: ['placement-analytics'] });
    },
  });

  const addJob = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createJob({
        companyId: Number(jobCompanyId),
        roleTitle,
        ctcLpa: Number(ctcLpa),
        minCgpa: Number(minCgpa),
        jobType: 'FULL_TIME',
      }),
    onSuccess: () => {
      toast.success('Placement drive job posted');
      setRoleTitle('');
      qc.invalidateQueries({ queryKey: ['placement-jobs'] });
      qc.invalidateQueries({ queryKey: ['placement-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-indigo-600" />
          Placement & Career Services
        </h1>
        <p className="text-sm text-slate-500">Recruiter relationships, campus drives, job openings, and student placement tracking</p>
      </div>

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Partner Companies</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.totalCompanies ?? companies.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Open Drives</div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">{analytics.openJobs ?? jobs.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Applications</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.totalApplications ?? applications.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Offers Made</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">{analytics.offersCount ?? 0}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-indigo-600" /> Add Recruiter Company
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Company Name"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Industry (e.g. FinTech)"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              value={hrEmail}
              onChange={(e) => setHrEmail(e.target.value)}
              placeholder="HR Email"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button
            onClick={() => addCompany.mutate()}
            disabled={!companyName}
            className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Register Company
          </button>

          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
            {companies.map((c: any) => (
              <div key={c.id} className="py-2.5 flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium text-slate-900">{c.name}</div>
                  <div className="text-xs text-slate-500">{c.industry || 'General'} · {c.hrEmail || 'No HR email'}</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium">Active</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-indigo-600" /> Post Campus Placement Job
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <select
              value={jobCompanyId}
              onChange={(e) => setJobCompanyId(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Select Company</option>
              {companies.map((c: any) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <input
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="Role Title"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={ctcLpa}
              onChange={(e) => setCtcLpa(e.target.value)}
              placeholder="CTC (LPA)"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <input
              type="number"
              step="0.1"
              value={minCgpa}
              onChange={(e) => setMinCgpa(e.target.value)}
              placeholder="Min CGPA"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button
            onClick={() => addJob.mutate()}
            disabled={!jobCompanyId || !roleTitle}
            className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Publish Drive
          </button>

          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
            {jobs.map((j: any) => (
              <div key={j.id} className="py-2.5 flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium text-slate-900">{j.roleTitle}</div>
                  <div className="text-xs text-slate-500">CTC: ₹{j.ctcLpa} LPA · Min CGPA: {j.minCgpa}</div>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-medium">{j.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
