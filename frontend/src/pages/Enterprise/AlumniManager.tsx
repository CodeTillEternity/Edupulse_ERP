import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { GraduationCap, Calendar, HeartHandshake, Plus } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function AlumniManager() {
  const qc = useQueryClient();
  const [fullName, setFullName] = useState('');
  const [gradYear, setGradYear] = useState('2022');
  const [programName, setProgramName] = useState('B.Tech CSE');
  const [currentCompany, setCurrentCompany] = useState('');

  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('2026-12-20');
  const [eventLocation, setEventLocation] = useState('Main Auditorium');

  const [donorName, setDonorName] = useState('');
  const [campaignName, setCampaignName] = useState('Scholarship Endowment');
  const [donationAmount, setDonationAmount] = useState('25000');

  const { data: profiles = [] } = useQuery({ queryKey: ['alumni-profiles'], queryFn: enterpriseModulesService.listAlumni });
  const { data: events = [] } = useQuery({ queryKey: ['alumni-events'], queryFn: enterpriseModulesService.listAlumniEvents });
  const { data: donations = [] } = useQuery({ queryKey: ['alumni-donations'], queryFn: enterpriseModulesService.listDonations });
  const { data: analytics } = useQuery({ queryKey: ['alumni-analytics'], queryFn: enterpriseModulesService.alumniAnalytics });

  const addProfile = useMutation({
    mutationFn: () =>
      enterpriseModulesService.registerAlumni({
        fullName,
        graduationYear: Number(gradYear),
        programName,
        currentCompany,
      }),
    onSuccess: () => {
      toast.success('Alumni profile registered');
      setFullName('');
      setCurrentCompany('');
      qc.invalidateQueries({ queryKey: ['alumni-profiles'] });
      qc.invalidateQueries({ queryKey: ['alumni-analytics'] });
    },
  });

  const addEvent = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createAlumniEvent({
        title: eventTitle,
        eventDate,
        location: eventLocation,
      }),
    onSuccess: () => {
      toast.success('Alumni event scheduled');
      setEventTitle('');
      qc.invalidateQueries({ queryKey: ['alumni-events'] });
      qc.invalidateQueries({ queryKey: ['alumni-analytics'] });
    },
  });

  const addDonation = useMutation({
    mutationFn: () =>
      enterpriseModulesService.recordDonation({
        donorName,
        campaignName,
        amount: Number(donationAmount),
      }),
    onSuccess: () => {
      toast.success('Donation recorded');
      setDonorName('');
      qc.invalidateQueries({ queryKey: ['alumni-donations'] });
      qc.invalidateQueries({ queryKey: ['alumni-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-indigo-600" />
          Alumni Network & Advancement
        </h1>
        <p className="text-sm text-slate-500">Graduate directory, reunion events, and endowment fundraising campaigns</p>
      </div>

      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Registered Alumni</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{analytics.totalAlumni ?? profiles.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Upcoming Events</div>
            <div className="text-2xl font-bold text-indigo-600 mt-1">{analytics.totalEvents ?? events.length}</div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-xs text-slate-500 uppercase font-semibold">Total Contributions</div>
            <div className="text-2xl font-bold text-emerald-600 mt-1">₹{Number(analytics.totalDonationsAmount ?? 0).toLocaleString()}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-indigo-600" /> Register Alumni
          </h2>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-2">
            <input type="number" value={gradYear} onChange={(e) => setGradYear(e.target.value)} placeholder="Batch Year" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={programName} onChange={(e) => setProgramName(e.target.value)} placeholder="Program" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <input value={currentCompany} onChange={(e) => setCurrentCompany(e.target.value)} placeholder="Current Organization" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <button onClick={() => addProfile.mutate()} disabled={!fullName} className="inline-flex items-center gap-1.5 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Add Alumni
          </button>
          <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto pt-2">
            {profiles.map((p: any) => (
              <div key={p.id} className="py-2 text-sm">
                <div className="font-medium text-slate-900">{p.fullName} ({p.graduationYear})</div>
                <div className="text-xs text-slate-500">{p.programName} · {p.currentCompany || 'Independent'}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-indigo-600" /> Alumni Events
          </h2>
          <input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} placeholder="Event Title" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
            <input value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} placeholder="Venue" className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <button onClick={() => addEvent.mutate()} disabled={!eventTitle} className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Schedule Event
          </button>
          <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto pt-2">
            {events.map((ev: any) => (
              <div key={ev.id} className="py-2 text-sm">
                <div className="font-medium text-slate-900">{ev.title}</div>
                <div className="text-xs text-slate-500">{ev.eventDate} · {ev.location}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <HeartHandshake className="h-4 w-4 text-emerald-600" /> Record Contribution
          </h2>
          <input value={donorName} onChange={(e) => setDonorName(e.target.value)} placeholder="Donor Name" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <input value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="Campaign" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <input type="number" value={donationAmount} onChange={(e) => setDonationAmount(e.target.value)} placeholder="Amount (INR)" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <button onClick={() => addDonation.mutate()} disabled={!donorName} className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50">
            <Plus className="h-4 w-4" /> Record Pledge
          </button>
          <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto pt-2">
            {donations.map((d: any) => (
              <div key={d.id} className="py-2 flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium text-slate-900">{d.donorName}</div>
                  <div className="text-xs text-slate-500">{d.campaignName}</div>
                </div>
                <span className="font-semibold text-emerald-700">₹{Number(d.amount).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
