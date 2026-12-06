import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { useVideo } from '../../context/VideoContext';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from 'sonner';
import { Copy, PhoneOff, Maximize2, Check, ExternalLink } from 'lucide-react';

export const ClassroomCallOverlay: React.FC = () => {
  const { activeSession, leaveSession } = useVideo();
  const { user } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  if (!activeSession) {
    return null;
  }

  const isClassroomRoute =
    location.pathname.includes('/classroom') ||
    location.pathname === '/portal/classroom';

  const meetingUrl = `https://meet.jit.si/${encodeURIComponent(activeSession.roomName)}`;
  const displayName = user?.username || 'Participant';

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(meetingUrl);
    setCopied(true);
    toast.success('Classroom meeting link copied');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReturnToClassroom = () => {
    const isStudent = user?.role === 'STUDENT';
    navigate(isStudent ? '/portal/classroom' : '/dashboard/classroom');
  };

  const containerClass = isClassroomRoute
    ? 'fixed inset-0 md:left-64 lg:left-72 top-16 z-40 bg-slate-950 flex flex-col border-l border-slate-200'
    : 'fixed bottom-6 right-6 w-[480px] h-[320px] rounded-none shadow-2xl z-50 overflow-hidden border border-slate-800 bg-slate-950 flex flex-col';

  return (
    <div data-testid="jitsi-persistent-container" className={containerClass}>
      {/* Top Bar */}
      <div className="h-12 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span className="text-xs font-bold truncate">
            {activeSession.courseCode}: {activeSession.title || activeSession.courseName}
          </span>
          {!isClassroomRoute && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-800 border border-slate-700 text-slate-300">
              PiP
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isClassroomRoute && (
            <button
              type="button"
              onClick={handleReturnToClassroom}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Expand</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy Link'}</span>
          </button>
          <a
            href={meetingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Open</span>
          </a>
          <button
            type="button"
            onClick={leaveSession}
            className="inline-flex items-center gap-1 px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
          >
            <PhoneOff className="w-3 h-3" />
            <span>Leave</span>
          </button>
        </div>
      </div>

      {/* Real Jitsi Meet WebRTC Container */}
      <div className="flex-1 min-h-0 bg-slate-950">
        <JitsiMeeting
          domain="meet.jit.si"
          roomName={activeSession.roomName}
          userInfo={{ displayName, email: `${displayName}@edupulse.edu` }}
          configOverwrite={{
            startWithAudioMuted: true,
            disableModeratorIndicator: false,
            prejoinPageEnabled: false,
            enableClosePage: false,
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
            SHOW_JITSI_WATERMARK: false,
            SHOW_BRAND_WATERMARK: false,
            SHOW_POWERED_BY: false,
          }}
          onApiReady={(externalApi) => {
            externalApi.addEventListener('videoConferenceLeft', () => {
              leaveSession();
            });
          }}
          getIFrameRef={(iframeRef) => {
            iframeRef.style.height = '100%';
            iframeRef.style.width = '100%';
            iframeRef.style.border = '0';
          }}
          onReadyToClose={leaveSession}
        />
      </div>
    </div>
  );
};
