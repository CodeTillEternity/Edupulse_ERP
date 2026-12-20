const computeReminderDelayMs = (startTime?: string): number => {
  const startMs = startTime ? new Date(startTime).getTime() : Date.now();
  return Math.max(0, startMs - Date.now() - 5 * 60000);
};

import { useEffect, useMemo, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PageFrame } from '../ui/PageFrame';
import { Button } from '../ui/button';
import { apiClient } from '../../config/api';
import { useVideo, type VideoSession } from '../../context/VideoContext';
import { useAuthStore } from '../../store/useAuthStore';
import {
  Plus,
  Play,
  Video,
  Users,
  RefreshCw,
  Calendar as CalendarIcon,
  List,
  ChevronLeft,
  ChevronRight,
  Bell,
  ExternalLink,
  Clock,
} from 'lucide-react';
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

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function VirtualClassroom() {
  const queryClient = useQueryClient();
  const { activeSession, joinSession } = useVideo();
  const { user } = useAuthStore();
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const [selectedDayKey, setSelectedDayKey] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [notifiedIds, setNotifiedIds] = useState<Record<string, boolean>>({});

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

  // In-app automatic meeting reminder check every 30s
  useEffect(() => {
    if (!sessions.length) return;
    const checkUpcoming = () => {
      const now = Date.now();
      sessions.forEach((s) => {
        if (!s.startTime || notifiedIds[s.roomName]) return;
        const diffMs = new Date(s.startTime).getTime() - now;
        if (diffMs > -60000 && diffMs <= 10 * 60000) {
          setNotifiedIds((prev) => ({ ...prev, [s.roomName]: true }));
          toast.info(`Meeting starting soon: ${s.courseCode} — ${s.courseName || s.title}`);
        }
      });
    };
    checkUpcoming();
    const id = setInterval(checkUpcoming, 30000);
    return () => clearInterval(id);
  }, [sessions, notifiedIds]);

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
        roomUrl: provider === 'GOOGLE_MEET' ? googleMeetUrl.trim() : undefined,
        startTime: isoStart,
        durationMinutes: Number(durationMinutes) || 60,
      });
      return res.data;
    },
    onSuccess: (room: any) => {
      toast.success('Meeting added to EduPulse Calendar');
      setIsModalOpen(false);
      setCourseCode('');
      setCourseName('');
      setGoogleMeetUrl('');
      queryClient.invalidateQueries({ queryKey: ['virtual-classrooms-active'] });
      if (room.startTime) {
        setSelectedDayKey(new Date(room.startTime).toISOString().slice(0, 10));
      }
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Could not schedule meeting');
    },
  });

  const [todayKey] = useState(() => new Date().toISOString().slice(0, 10));

  const scheduleReminder = async (session: ClassroomItem) => {
    const title = `${session.courseCode}: ${session.courseName || session.title}`;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      if (Notification.permission === 'granted') {
        const delayMs = computeReminderDelayMs(session.startTime);
        setTimeout(() => {
          new Notification(`Upcoming Meeting: ${title}`, {
            body: `Join via ${session.provider === 'GOOGLE_MEET' ? 'Google Meet' : 'Jitsi Meet'}`,
          });
        }, Math.min(delayMs, 2147483647));
      }
    }
    toast.success(`Reminder armed for ${title}`);
  };

  const openScheduleForDate = (dayKey: string) => {
    setSelectedDayKey(dayKey);
    setScheduledAt(`${dayKey}T10:00`);
    setIsModalOpen(true);
  };

  const sessionsByDay = useMemo(() => {
    const map: Record<string, ClassroomItem[]> = {};
    sessions.forEach((s) => {
      const key = s.startTime ? new Date(s.startTime).toISOString().slice(0, 10) : todayKey;
      if (!map[key]) map[key] = [];
      map[key].push(s);
    });
    return map;
  }, [sessions, todayKey]);

  const calendarCells = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ day: number | null; key: string }> = [];
    for (let i = 0; i < firstDay; i++) cells.push({ day: null, key: `empty-start-${i}` });
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, key });
    }
    return cells;
  }, [calendarDate]);

  if (activeSession) {
    return null;
  }

  const selectedDaySessions = sessionsByDay[selectedDayKey] || [];
  const monthLabel = calendarDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <PageFrame
      title="Virtual Classroom & Meeting Calendar"
      description="Schedule, track, get notified, and join lectures on Jitsi Meet or Google Meet directly inside EduPulse."
      breadcrumbs={[{ label: 'Academics' }, { label: 'Virtual Classroom' }]}
      actions={
        <div className="flex items-center gap-2">
          <div className="inline-flex border border-slate-300 bg-white">
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className={`inline-flex items-center gap-1 px-2.5 h-8 text-xs font-medium cursor-pointer ${
                viewMode === 'calendar' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" /> Calendar
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1 px-2.5 h-8 text-xs font-medium cursor-pointer ${
                viewMode === 'list' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <List className="w-3.5 h-3.5" /> List
            </button>
          </div>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="h-8 text-xs border-slate-300 bg-white">
            <RefreshCw className="w-3.5 h-3.5 mr-1 text-slate-500" /> Refresh
          </Button>
          <Button size="sm" onClick={() => setIsModalOpen(true)} className="h-8 text-xs bg-slate-900 text-white hover:bg-slate-800">
            <Plus className="w-3.5 h-3.5 mr-1" /> Start New Lecture
          </Button>
        </div>
      }
    >
      {viewMode === 'calendar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* In-App Monthly Calendar Grid */}
          <div className="lg:col-span-2 bg-white border border-slate-200">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">{monthLabel}</h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1))}
                  className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                  aria-label="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    setCalendarDate(now);
                    setSelectedDayKey(now.toISOString().slice(0, 10));
                  }}
                  className="px-2.5 py-1 text-xs font-medium border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1))}
                  className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                  aria-label="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {WEEKDAYS.map((w) => (
                <div key={w} className="py-2 text-center border-r last:border-r-0 border-slate-200">
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {calendarCells.map((cell) => {
                if (cell.day === null) {
                  return <div key={cell.key} className="min-h-[84px] border-r border-b border-slate-100 bg-slate-50/40" />;
                }
                const dayMeetings = sessionsByDay[cell.key] || [];
                const isSelected = selectedDayKey === cell.key;
                const isToday = cell.key === todayKey;
                return (
                  <div
                    key={cell.key}
                    onClick={() => setSelectedDayKey(cell.key)}
                    onDoubleClick={() => openScheduleForDate(cell.key)}
                    className={`min-h-[84px] p-1.5 border-r border-b border-slate-200 cursor-pointer transition-colors ${
                      isSelected ? 'bg-slate-100 ring-1 ring-inset ring-slate-900' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-xs font-mono px-1.5 py-0.5 ${
                          isToday ? 'bg-slate-900 text-white font-bold' : 'text-slate-700 font-medium'
                        }`}
                      >
                        {cell.day}
                      </span>
                      {dayMeetings.length > 0 && (
                        <span className="text-[10px] font-mono text-slate-500">{dayMeetings.length}</span>
                      )}
                    </div>
                    <div className="space-y-1">
                      {dayMeetings.slice(0, 2).map((m) => (
                        <div
                          key={m.roomName}
                          className="text-[10px] font-medium px-1.5 py-0.5 bg-slate-900 text-white truncate"
                          title={`${m.courseCode}: ${m.courseName}`}
                        >
                          {m.courseCode}
                        </div>
                      ))}
                      {dayMeetings.length > 2 && (
                        <div className="text-[10px] text-slate-500 font-medium px-1">+{dayMeetings.length - 2} more</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Day Agenda & Quick Actions */}
          <div className="bg-white border border-slate-200 flex flex-col">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Day Agenda</div>
                <div className="text-sm font-bold text-slate-900 font-mono">{selectedDayKey}</div>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => openScheduleForDate(selectedDayKey)}
                className="h-7 px-2.5 text-xs border-slate-300"
              >
                <Plus className="w-3 h-3 mr-1" /> Add
              </Button>
            </div>

            <div className="p-4 flex-1 space-y-3 overflow-y-auto">
              {selectedDaySessions.length === 0 ? (
                <div className="border border-dashed border-slate-200 p-6 text-center space-y-2">
                  <Video className="w-6 h-6 text-slate-400 mx-auto" />
                  <div className="text-xs font-semibold text-slate-800">No live lectures at the moment</div>
                  <p className="text-[11px] text-slate-500">
                    Click Add or Start New Lecture to schedule a Jitsi or Google Meet session on this day.
                  </p>
                </div>
              ) : (
                selectedDaySessions.map((session) => {
                  const isGMeet = session.provider === 'GOOGLE_MEET';
                  const timeStr = session.startTime
                    ? new Date(session.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : 'Live';
                  return (
                    <div key={session.roomName} className="border border-slate-200 p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 bg-slate-100 border border-slate-200">
                          {session.courseCode} • {isGMeet ? 'GOOGLE MEET' : 'JITSI'}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">{timeStr}</span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{session.courseName || session.title}</div>
                        <div className="text-[11px] text-slate-500">
                          {session.instructorName} • {session.durationMinutes || 60} mins
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        {isGMeet ? (
                          <a
                            href={session.roomUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1 h-7 text-xs font-medium bg-slate-900 text-white hover:bg-slate-800"
                          >
                            <ExternalLink className="w-3 h-3" /> Join Google Meet
                          </a>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => joinSession(session)}
                            className="flex-1 h-7 text-xs bg-slate-900 text-white hover:bg-slate-800"
                          >
                            <Play className="w-3 h-3 mr-1" /> Join Room
                          </Button>
                        )}
                        <button
                          type="button"
                          onClick={() => scheduleReminder(session)}
                          className="h-7 px-2.5 border border-slate-200 hover:bg-slate-50 text-xs text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Bell className="w-3 h-3" /> Notify
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : isLoading ? (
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

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Users className="w-3.5 h-3.5" /> {session.participants ?? 1} active
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scheduleReminder(session)}
                      className="h-7 px-2 border border-slate-200 hover:bg-slate-50 text-xs text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Bell className="w-3 h-3" /> Notify
                    </button>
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
            <DialogDescription>Choose Jitsi Meet (embedded) or Google Meet and save it to your EduPulse Calendar.</DialogDescription>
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
              disabled={!courseName.trim() || (provider === 'GOOGLE_MEET' && !googleMeetUrl.trim()) || createRoom.isPending}
              className="text-xs bg-slate-900 text-white hover:bg-slate-800"
            >
              {createRoom.isPending ? 'Scheduling...' : 'Save to Calendar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageFrame>
  );
}

export default VirtualClassroom;
