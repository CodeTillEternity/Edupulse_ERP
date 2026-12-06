import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Building, BedDouble, Plus, LogOut } from 'lucide-react';
import { enterpriseModulesService } from '../../services/enterpriseModulesService';
import { toast } from 'sonner';

export default function HostelManager() {
  const qc = useQueryClient();
  const [hostelName, setHostelName] = useState('');
  const [hostelCode, setHostelCode] = useState('');
  const [roomNo, setRoomNo] = useState('');
  const [roomHostelId, setRoomHostelId] = useState('');
  const [bedCapacity, setBedCapacity] = useState('2');

  const { data: hostels = [] } = useQuery({ queryKey: ['hostels'], queryFn: enterpriseModulesService.listHostels });
  const { data: rooms = [] } = useQuery({ queryKey: ['hostel-rooms'], queryFn: () => enterpriseModulesService.listRooms() });
  const { data: allocations = [] } = useQuery({ queryKey: ['hostel-allocations'], queryFn: enterpriseModulesService.listAllocations });
  const { data: analytics } = useQuery({ queryKey: ['hostel-analytics'], queryFn: enterpriseModulesService.hostelAnalytics });

  const addHostel = useMutation({
    mutationFn: () => enterpriseModulesService.createHostel({ name: hostelName, code: hostelCode, hostelType: 'CO_ED' }),
    onSuccess: () => {
      toast.success('Hostel created');
      setHostelName('');
      setHostelCode('');
      qc.invalidateQueries({ queryKey: ['hostels'] });
      qc.invalidateQueries({ queryKey: ['hostel-analytics'] });
    },
  });

  const addRoom = useMutation({
    mutationFn: () =>
      enterpriseModulesService.createRoom({
        hostelId: Number(roomHostelId),
        roomNumber: roomNo,
        bedCapacity: Number(bedCapacity),
        monthlyFee: 6500,
      }),
    onSuccess: () => {
      toast.success('Room added');
      setRoomNo('');
      qc.invalidateQueries({ queryKey: ['hostel-rooms'] });
      qc.invalidateQueries({ queryKey: ['hostel-analytics'] });
    },
  });

  const checkout = useMutation({
    mutationFn: (id: number) => enterpriseModulesService.checkoutBed(id),
    onSuccess: () => {
      toast.success('Student checked out');
      qc.invalidateQueries({ queryKey: ['hostel-allocations'] });
      qc.invalidateQueries({ queryKey: ['hostel-rooms'] });
      qc.invalidateQueries({ queryKey: ['hostel-analytics'] });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Building className="w-6 h-6 text-slate-700" /> Hostel &amp; Mess Management
        </h1>
        <p className="text-sm text-slate-500">Manage hostels, rooms, bed capacity, mess plans, and student check-outs.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Hostels</div><div className="text-2xl font-bold">{analytics?.totalHostels ?? hostels.length}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Total Beds</div><div className="text-2xl font-bold">{analytics?.totalBeds ?? 0}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Occupied</div><div className="text-2xl font-bold text-amber-600">{analytics?.occupiedBeds ?? 0}</div></div>
        <div className="bg-white border rounded-none p-4"><div className="text-xs text-slate-500">Vacant Beds</div><div className="text-2xl font-bold text-emerald-600">{analytics?.vacantBeds ?? 0}</div></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-none p-5 space-y-3">
          <h2 className="font-semibold text-slate-800">Add Hostel Block</h2>
          <div className="flex gap-2">
            <input value={hostelName} onChange={(e) => setHostelName(e.target.value)} placeholder="Hostel Name" className="border rounded-none px-3 py-2 text-sm flex-1" />
            <input value={hostelCode} onChange={(e) => setHostelCode(e.target.value)} placeholder="Code (e.g. BH-1)" className="border rounded-none px-3 py-2 text-sm w-32" />
            <button onClick={() => addHostel.mutate()} disabled={!hostelName || !hostelCode} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium inline-flex items-center gap-1 disabled:opacity-50">
              <Plus className="w-4 h-4" /> Add
            </button>
          </div>
          <div className="divide-y text-sm">
            {hostels.map((h: any) => (
              <div key={h.id} className="py-2 flex justify-between"><span className="font-medium">{h.name}</span><span className="text-xs text-slate-500">{h.code} · {h.hostelType}</span></div>
            ))}
          </div>
        </div>

        <div className="bg-white border rounded-none p-5 space-y-3">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2"><BedDouble className="w-4 h-4" /> Add Room</h2>
          <div className="flex gap-2">
            <select value={roomHostelId} onChange={(e) => setRoomHostelId(e.target.value)} className="border rounded-none px-3 py-2 text-sm flex-1">
              <option value="">Select Hostel</option>
              {hostels.map((h: any) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
            <input value={roomNo} onChange={(e) => setRoomNo(e.target.value)} placeholder="Room #" className="border rounded-none px-3 py-2 text-sm w-24" />
            <input value={bedCapacity} onChange={(e) => setBedCapacity(e.target.value)} type="number" min="1" placeholder="Beds" className="border rounded-none px-3 py-2 text-sm w-20" />
            <button onClick={() => addRoom.mutate()} disabled={!roomHostelId || !roomNo} className="bg-slate-900 text-white px-4 py-2 rounded-none text-sm font-medium disabled:opacity-50">Save</button>
          </div>
          <div className="divide-y text-sm max-h-48 overflow-y-auto">
            {rooms.map((r: any) => (
              <div key={r.id} className="py-2 flex justify-between">
                <span>Room {r.roomNumber}</span>
                <span className="text-xs font-medium">{r.occupiedBeds}/{r.bedCapacity} beds · {r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-none p-5">
        <h2 className="font-semibold text-slate-800 mb-3">Active Allocations</h2>
        <div className="divide-y text-sm">
          {allocations.length === 0 ? <p className="text-slate-400 py-4">No hostel bed allocations yet.</p> : allocations.map((a: any) => (
            <div key={a.id} className="py-2.5 flex items-center justify-between">
              <div><span className="font-medium">{a.studentName || `Student #${a.studentId}`}</span> · Room #{a.roomId} · {a.messPlan}</div>
              {a.status === 'ACTIVE' ? (
                <button onClick={() => checkout.mutate(a.id)} className="text-xs px-3 py-1 rounded border text-rose-600 hover:bg-rose-50 inline-flex items-center gap-1">
                  <LogOut className="w-3.5 h-3.5" /> Check Out
                </button>
              ) : <span className="text-xs text-slate-400">{a.status}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
