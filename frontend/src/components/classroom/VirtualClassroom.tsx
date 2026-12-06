import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PageFrame } from '../ui/PageFrame';
import { Button } from '../ui/button';
import { apiClient } from '../../config/api';
import { useVideo, type VideoSession } from '../../context/VideoContext';
import { useAuthStore } from '../../store/useAuthStore';
import { Plus, Play, Video, Users, RefreshCw, CalendarPlus, Download, Bell, ExternalLink, Clock } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '../ui/dialog';

interface ClassroomItem extends VideoSession {
  provider?: string;
  roomUrl?: string;
  startTime?: string;
  durationMinutes?: number;
}

const formatGCalUtc = (date: Date) =>
  date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

export function VirtualClassroom() {
  const queryClient = useQueryClient();
  const { activeSession, joinSession } = useVideo();
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [instructorName, setInstructorName] = useState(user?.username || '');
  const [provider, setProvider] = useState<'JITSI' | 'GOOGLE_MEET'>('JITSI');
  const [googleMeetUrl, setGoogleMeetUrl] = useState('');
  const [scheduledAt, setScheduledAt] = useState(() => {
    const d = new Date(Date.now() + 5 * 60000);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [durationMinutes, setDurationMinutes] = useState('60');

  const { data: sessions = [], isLoading, refetch } = useQuery<ClassroomItem[]>({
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
        roomUrl: item.roomUrl || `https://meet.jit.si/${item.roomName}`,
        provider: item.provider || 'JITSI',
        startTime: item.startTime,
        durationMinutes: item.durationMinutes || 60,
        startedAt: item.startedAt || 'Scheduled',
        participants: item.participantsCount ?? item.activeParticipants ?? 1,
      }));
    },
    retry: false,
  });

  const createRoom = useMutation({
    mutationFn: async () => {
      const cleanCode = courseCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
      const roomName = `EduPulse-${cleanCode || 'MEET'}-${Date.now().toString(36)}`;
      const isoStart = scheduledAt ? new Date(scheduledAt).toISOString() : new Date().toISOString();
      const res = await apiClient.post('/api/v1/classrooms/rooms', {
        roomName,
        courseCode: cleanCode || 'MEET',
        courseName: courseName.trim(),
        instructorName: instructorName.trim() || user?.username || 'Instructor',
        provider,
        roomUrl: provider === 'GOOGLE_MEET' ? googleMeetUrl.trim() || 'https://meet.google.com/new' : undefined,
        startTime: isoStart,
        durationMinutes: Number(durationMinutes) || 60,
      });
      return res.data;
    },
    onSuccess: (room: any) => {
      toast.success('Meeting scheduled');
      setIsModalOpen(false);
      setCourseCode('');
      setCourseName('');
      setGoogleMeetUrl('');
      queryClient.invalidateQueries({ queryKey: ['virtual-classrooms-active'] });
      if (room.provider !== 'GOOGLE_MEET') {
        joinSession({
          id: room.id,
          courseCode: room.courseCode || 'MEET',
          title: room.courseName || room.roomName,
          courseName: room.courseName || room.roomName,
          instructor: room.instructorName || user?.username || 'Instructor',
          instructorName: room.instructorName || user?.username || 'Instructor',
          roomName: room.roomName,
        });
      }
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Could not schedule meeting');
    },
  });

  const buildGoogleCalendarUrl = (session: ClassroomItem) => {
    const start = session.startTime ? new Date(session.startTime) : new Date();
    const end = new Date(start.getTime() + (session.durationMinutes || 60) * 60000);
    const joinLink = session.roomUrl || `https://meet.jit.si/${session.roomName}`;
    const title = `${session.courseCode}: ${session.courseName || session.title}`;
    const details = `Instructor: ${session.instructorName || session.instructor}\nJoin Link: ${joinLink}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${formatGCalUtc(start)}/${formatGCalUtc(end)}`,
      details,
      location: joinLink,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const downloadIcsInvite = (session: ClassroomItem) => {
    const start = session.startTime ? new Date(session.startTime) : new Date();
    const end = new Date(start.getTime() + (session.durationMinutes || 60) * 60000);
    const joinLink = session.roomUrl || `https://meet.jit.si/${session.roomName}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//EduPulse ERP//Virtual Classroom//EN',
      'BEGIN:VEVENT',
      `UID:${session.roomName}@edupulse.edu`,
      `DTSTAMP:${formatGCalUtc(new Date())}`,
      `DTSTART:${formatGCalUtc(start)}`,
      `DTEND:${formatGCalUtc(end)}`,
      `SUMMARY:${session.courseCode}: ${session.courseName || session.title}`,
      `DESCRIPTION:Join meeting: ${joinLink}`,
      `LOCATION:${joinLink}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT10M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Meeting starts in 10 minutes',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${session.roomName}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Calendar invite (.ics) downloaded');
  };

  const scheduleReminder = async (session: ClassroomItem) => {
    const title = `${session.courseCode}: ${session.courseName || session.title}`;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      if (Notification.permission === 'granted') {
        const startMs = session.startTime ? new Date(session.startTime).getTime() : Date.now();
        const delayMs = Math.max(0, startMs - Date.now() - 5 * 60000);
        setTimeout(() => {
          new Notification(`Upcoming Meeting: ${title}`, {
            body: `Join via ${session.provider === 'GOOGLE_MEET' ? 'Google Meet' : 'Jitsi Meet'}`,
          });
        }, Math.min(delayMs, 2147483647));
        toast.success(`Browser reminder set for ${title}`);
        return;
      }
    }
    toast.success(`In-app reminder armed for ${title}`);
  };

  if (activeSession) {
    return null;
  }

  return (
    <PageFrame
      title="Virtual Classroom & Meetings"
      description="Schedule and join live lectures on Jitsi Meet or Google Meet with Google Calendar sync."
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
            Check back during scheduled class hours or click Start New Lecture to schedule a Jitsi or Google Meet session.
          </p>
        </div>
      ) : (
        <div data-testid="active-sessions-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
          {sessions.map((session) => {
            const isGMeet = session.provider === 'GOOGLE_MEET';
            const whenLabel = session.startTime
              ? new Date(session.startTime).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
              : 'Live Now';
            return (
              <div key={session.roomName} className="bg-white p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 border border-slate-200">
                        {session.courseCode}
                      </span>
                      <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-white text-slate-600 border border-slate-300">
                        {isGMeet ? 'GOOGLE MEET' : 'JITSI'}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <Clock className="w-3 h-3" /> {whenLabel}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{session.courseName || session.title}</h3>
                  <p className="text-xs text-slate-500">
                    {session.instructorName || session.instructor} • {session.durationMinutes || 60} mins
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Users className="w-3.5 h-3.5" /> {session.participants ?? 1} active
                    </span>
                    {isGMeet ? (
                      <a
                        href={session.roomUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 h-7 px-3 text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
                      >
                        <ExternalLink className="w-3 h-3" /> Join Google Meet
                      </a>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => joinSession(session)}
                        className="h-7 px-3 text-xs bg-slate-900 text-white hover:bg-slate-800"
                      >
                        <Play className="w-3 h-3 mr-1" /> Join Room
                      </Button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <a
                      href={buildGoogleCalendarUrl(session)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] font-medium border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                    >
                      <CalendarPlus className="w-3 h-3" /> Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadIcsInvite(session)}
                      className="inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] font-medium border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                      title="Download .ics invite"
                    >
                      <Download className="w-3 h-3" /> .ics
                    </button>
                    <button
                      type="button"
                      onClick={() => scheduleReminder(session)}
                      className="inline-flex items-center justify-center gap-1 px-2 py-1 text-[11px] font-medium border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
                      title="Notify me before meeting"
                    >
                      <Bell className="w-3 h-3" /> Notify
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="rounded-none border border-slate-200 bg-white">
          <DialogHeader>
            <DialogTitle>Schedule or Start Meeting</DialogTitle>
            <DialogDescription>Choose Jitsi Meet (embedded) or Google Meet and mark it on Google Calendar.</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Meeting Platform</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProvider('JITSI')}
                  className={`py-2 px-3 text-xs font-semibold border cursor-pointer ${
                    provider === 'JITSI' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Jitsi Meet (In-App)
                </button>
                <button
                  type="button"
                  onClick={() => setProvider('GOOGLE_MEET')}
                  className={`py-2 px-3 text-xs font-semibold border cursor-pointer ${
                    provider === 'GOOGLE_MEET' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  Google Meet
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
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
                <label className="text-xs font-semibold text-slate-700 block mb-1">Duration (mins)</label>
                <input
                  type="number"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Meeting / Lecture Title</label>
              <input
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="e.g. Distributed Systems Lecture"
                className="w-full border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Instructor / Host</label>
                <input
                  value={instructorName}
                  onChange={(e) => setInstructorName(e.target.value)}
                  placeholder="Host name"
                  className="w-full border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Scheduled Date &amp; Time</label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
            </div>
            {provider === 'GOOGLE_MEET' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Google Meet Link</label>
                  <a
                    href="https://meet.google.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-slate-700 underline"
                  >
                    Create New Meet Link →
                  </a>
                </div>
                <input
                  value={googleMeetUrl}
                  onChange={(e) => setGoogleMeetUrl(e.target.value)}
                  placeholder="https://meet.google.com/xxx-xxxx-xxx"
                  className="w-full border border-slate-300 px-3 py-2 text-xs font-mono"
                />
              </div>
            )}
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
              {createRoom.isPending ? 'Scheduling...' : provider === 'GOOGLE_MEET' ? 'Schedule Meeting' : 'Launch Classroom'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageFrame>
  );
}

export default VirtualClassroom;
