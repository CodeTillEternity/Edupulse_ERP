import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PageFrame } from '../ui/PageFrame';
import { Button } from '../ui/button';
import { apiClient } from '../../config/api';
import { useVideo, type VideoSession } from '../../context/VideoContext';
import { useAuthStore } from '../../store/useAuthStore';
import { Plus, Play, Video, Users, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '../ui/dialog';

export function VirtualClassroom() {
  const queryClient = useQueryClient();
  const { activeSession, joinSession } = useVideo();
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [instructorName, setInstructorName] = useState(user?.username || '');

  const { data: sessions = [], isLoading, refetch } = useQuery<VideoSession[]>({
    queryKey: ['virtual-classrooms-active'],
    queryFn: async () => {
      const res = await apiClient.get('/api/v1/classrooms/active');
      const list = Array.isArray(res.data) ? res.data : (res.data?.data || []);
      return list.map((item: any) => ({
        id: item.id,
        courseCode: item.courseCode || 'CLS',
        title: item.courseName || item.topic || item.roomName,
        courseName: item.courseName || item.topic || item.roomName,
        instructor: item.instructorName || 'Faculty',
        instructorName: item.instructorName || 'Faculty',
        roomName: item.roomName,
        startedAt: item.startedAt || 'Live',
        participants: item.participantsCount ?? 1,
      }));
    },
    retry: false,
  });

  const createRoom = useMutation({
    mutationFn: async () => {
      const cleanCode = courseCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
      const roomName = `EduPulse-${cleanCode || 'ROOM'}-${Date.now().toString(36)}`;
      const res = await apiClient.post('/api/v1/classrooms/rooms', {
        roomName,
        courseCode: cleanCode || 'LIVE',
        courseName: courseName.trim(),
        instructorName: instructorName.trim() || user?.username || 'Instructor',
        provider: 'JITSI',
      });
      return res.data;
    },
    onSuccess: (room: any) => {
      toast.success('Classroom session started');
      setIsModalOpen(false);
      setCourseCode('');
      setCourseName('');
      queryClient.invalidateQueries({ queryKey: ['virtual-classrooms-active'] });
      joinSession({
        id: room.id,
        courseCode: room.courseCode || 'LIVE',
        title: room.courseName || room.roomName,
        courseName: room.courseName || room.roomName,
        instructor: room.instructorName || user?.username || 'Instructor',
        instructorName: room.instructorName || user?.username || 'Instructor',
        roomName: room.roomName,
      });
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Could not create classroom session');
    },
  });

  if (activeSession) {
    return null;
  }

  return (
    <PageFrame
      title="Virtual Classroom"
      description="Live WebRTC lecture rooms backed by Jitsi Meet."
      breadcrumbs={[{ label: 'Academics' }, { label: 'Virtual Classroom' }]}
      actions={
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()} className="h-8 text-xs border-slate-300 bg-white">
            <RefreshCw className="w-3.5 h-3.5 mr-1 text-slate-500" /> Refresh
          </Button>
          <Button size="sm" onClick={() => setIsModalOpen(true)} className="h-8 text-xs bg-slate-900 text-white hover:bg-slate-800">
            <Plus className="w-3.5 h-3.5 mr-1" /> Start New Lecture
          </Button>
        </div>
      }
    >
      {isLoading ? (
        <div className="bg-white border border-slate-200 p-8 text-center text-xs text-slate-500">
          Loading active classrooms...
        </div>
      ) : sessions.length === 0 ? (
        <div className="bg-white border border-slate-200 p-10 text-center space-y-2">
          <Video className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="text-sm font-semibold text-slate-900">No live lectures at the moment</div>
          <p className="text-xs text-slate-500">
            Check back during scheduled class hours or click Start New Lecture to open a room.
          </p>
        </div>
      ) : (
        <div data-testid="active-sessions-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
          {sessions.map((session) => (
            <div key={session.roomName} className="bg-white p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 border border-slate-200">
                    {session.courseCode}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Live
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{session.courseName || session.title}</h3>
                <p className="text-xs text-slate-500">{session.instructorName || session.instructor}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Users className="w-3.5 h-3.5" /> {session.participants ?? 1} active
                </span>
                <Button
                  size="sm"
                  onClick={() => joinSession(session)}
                  className="h-7 px-3 text-xs bg-slate-900 text-white hover:bg-slate-800"
                >
                  <Play className="w-3 h-3 mr-1" /> Join Room
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="rounded-none border border-slate-200 bg-white">
          <DialogHeader>
            <DialogTitle>Start Virtual Classroom</DialogTitle>
            <DialogDescription>Create a live Jitsi WebRTC lecture room for your course.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Course Code</label>
              <input
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                placeholder="e.g. CS-302"
                className="w-full border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Course / Lecture Title</label>
              <input
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="e.g. Distributed Systems Lecture"
                className="w-full border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Instructor</label>
              <input
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                placeholder="Instructor name"
                className="w-full border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)} className="text-xs">
              Cancel
            </Button>
            <Button
              onClick={() => createRoom.mutate()}
              disabled={!courseName.trim() || createRoom.isPending}
              className="text-xs bg-slate-900 text-white hover:bg-slate-800"
            >
              {createRoom.isPending ? 'Starting...' : 'Launch Classroom'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageFrame>
  );
}

export default VirtualClassroom;
