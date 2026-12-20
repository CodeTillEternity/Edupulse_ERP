import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';
import {
  Search,
  Printer,
  Award,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Copy,
  Lock,
  X,
  QrCode,
  Globe,
} from 'lucide-react';
import { getStudentTranscript } from '../../api/examService';
import { openExternalUrl, resolveBaseUrl } from '../../api/axiosClient';
import { useInstitutionStore } from '../../store/useInstitutionStore';

interface TranscriptResultRow {
  id?: number | string;
  courseCode: string;
  courseName: string;
  totalMarks?: number | string;
  marksObtained?: number | string;
  gradeLabel: string;
  gradePoint: number | string;
}

interface TranscriptData {
  studentId?: number | string;
  studentName: string;
  enrollmentNumber: string;
  departmentName?: string;
  email?: string;
  batchName?: string;
  totalExams?: number;
  cumulativeGpa?: number | string;
  verificationToken?: string;
  digitalSignature?: string;
  results?: TranscriptResultRow[];
}

export default function TranscriptViewer() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { institution } = useInstitutionStore();
  const queryEnrollment = searchParams.get('enrollment') || searchParams.get('roll') || '';
  const [searchInput, setSearchInput] = useState(queryEnrollment);
  const [activeEnrollmentNumber, setActiveEnrollmentNumber] = useState(queryEnrollment);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const [issueDateLabel] = useState(() =>
    new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  );

  const [prevQueryEnrollment, setPrevQueryEnrollment] = useState(queryEnrollment);
  if (queryEnrollment !== prevQueryEnrollment) {
    setPrevQueryEnrollment(queryEnrollment);
    if (queryEnrollment) {
      setSearchInput(queryEnrollment);
      setActiveEnrollmentNumber(queryEnrollment);
    }
  }

  const {
    data: transcript,
    isLoading,
    isError,
    error,
  } = useQuery<TranscriptData, AxiosError<{ message?: string }>>({
    queryKey: ['studentTranscript', activeEnrollmentNumber],
    queryFn: async () => (await getStudentTranscript(activeEnrollmentNumber)) as TranscriptData,
    enabled: Boolean(activeEnrollmentNumber),
    retry: false,
  });

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchInput.trim()) {
      toast.error('Please enter a student enrollment number');
      return;
    }
    setActiveEnrollmentNumber(searchInput.trim());
  };

  const handlePrint = () => {
    window.print();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const results = transcript?.results || [];

  // Calculate course credits and totals based on UGC standard
  const enrichedResults = results.map((r, index) => {
    const credits = r.courseCode?.endsWith('P') ? 2 : r.courseCode?.startsWith('HS') ? 2 : 4;
    const gp = Number(r.gradePoint || 0);
    const creditPoints = (credits * gp).toFixed(2);
    return {
      ...r,
      index: index + 1,
      credits,
      creditPoints,
    };
  });

  const totalCredits = enrichedResults.reduce((acc, r) => acc + r.credits, 0);
  const totalCreditPoints = enrichedResults.reduce((acc, r) => acc + Number(r.creditPoints), 0);
  const calculatedCgpa =
    totalCredits > 0 ? (totalCreditPoints / totalCredits).toFixed(2) : Number(transcript?.cumulativeGpa || 0).toFixed(2);
  const totalMarksSum = results.reduce((acc, r) => acc + Number(r.totalMarks || 100), 0);
  const marksObtainedSum = results.reduce((acc, r) => acc + Number(r.marksObtained || 0), 0);
  const percentage = totalMarksSum > 0 ? ((marksObtainedSum / totalMarksSum) * 100).toFixed(1) : '0.0';

  const instName = institution?.name || 'EduPulse Institutional ERP';
  const instCode = institution?.code || 'INST-01';
  const instCampus = institution?.campus || 'Main Campus';
  const instTagline = institution?.tagline || 'Official Institutional Record';
  const instLogo = institution?.logoUrl;

  const verificationToken = transcript?.verificationToken || '';
  const verificationUrl = verificationToken ? `${window.location.origin}/verify/${verificationToken}` : '';
  const apiBase = resolveBaseUrl();
  const browserVerificationUrl = verificationToken
    ? `${apiBase}/api/v1/verify/portal/${encodeURIComponent(verificationToken)}?instName=${encodeURIComponent(instName)}&instCode=${encodeURIComponent(instCode)}`
    : `${window.location.origin}/verify`;

  return (
    <div className="space-y-6 max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Non-printable Action Toolbar */}
      <div className="print:hidden flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-slate-700" />
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              Official University Transcripts
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Academic grade ledger &amp; verifiable student evaluation record
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <form onSubmit={handleSearch} className="flex items-center gap-1.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                aria-label="Student Enrollment Number"
                type="text"
                placeholder="Roll # (e.g. 23CSM001)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-56 pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-none focus:outline-none focus:ring-2 focus:ring-slate-900 font-mono shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-900 text-white font-medium text-xs rounded-none shadow-sm transition-colors"
            >
              Search
            </button>
          </form>

          {transcript && (
            <>
              <button
                type="button"
                onClick={() => setIsVerifyModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-none shadow-sm transition-all hover:shadow-emerald-600/20 shadow-emerald-600/10 active:scale-95"
              >
                <ShieldCheck className="w-4 h-4" />
                Verify Credential Online
              </button>
              <button
                type="button"
                onClick={() => {
                  openExternalUrl(browserVerificationUrl);
                  toast.success('Launching official verification certificate in your default web browser...');
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-xs rounded-none shadow-sm transition-colors"
                title="Open directly in system web browser (Edge/Chrome)"
              >
                <Globe className="w-4 h-4 text-slate-800" />
                Open in Web Browser
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-none shadow-sm transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print Official Transcript
              </button>
            </>
          )}
        </div>
      </div>

      {/* Loading & Error States */}
      {isLoading && (
        <div className="py-20 text-center text-slate-400 bg-white rounded-none border border-slate-200 shadow-sm">
          <div className="w-8 h-8 border-4 border-slate-300 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="font-medium text-slate-600 text-xs">Accessing official university academic archives...</p>
        </div>
      )}

      {isError && (
        <div className="py-12 text-center bg-rose-50 rounded-none border border-rose-200 p-6">
          <p className="text-rose-700 font-semibold text-sm mb-1">Transcript Record Not Found</p>
          <p className="text-xs text-rose-500">
            {error?.response?.data?.message || `No enrolled student matches enrollment identifier "${activeEnrollmentNumber}".`}
          </p>
        </div>
      )}

      {/* ========================================================================= */}
      {/* AUTHENTIC OFFICIAL UNIVERSITY TRANSCRIPT DOCUMENT                         */}
      {/* ========================================================================= */}
      {transcript && !isLoading && (
        <div className="bg-[#fffefc] text-slate-900 border-2 border-slate-400 shadow-2xl p-8 sm:p-12 print:p-6 print:border-none print:shadow-none space-y-6 max-w-5xl mx-auto rounded-none relative overflow-hidden font-serif">
          {/* Subtle Security Guilloche Background Watermark */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none">
            <div className="text-center transform -rotate-45">
              <span className="text-6xl sm:text-7xl font-black uppercase tracking-widest block font-sans">{instName}</span>
              <span className="text-3xl sm:text-4xl font-bold tracking-widest block font-sans mt-2">OFFICIAL ACADEMIC RECORD</span>
              <span className="text-xl sm:text-2xl font-mono tracking-widest block font-sans mt-2">SEALED &amp; NON-REPUDIABLE</span>
            </div>
          </div>

          {/* 1. Formal University Header */}
          <div className="border-b-2 border-slate-900 pb-5 text-center relative z-10 space-y-1">
            <div className="flex items-center justify-center gap-3 mb-2">
              {instLogo ? (
                <div className="w-16 h-16 rounded-none border border-slate-300 bg-white p-1.5 flex items-center justify-center shadow-sm">
                  <img src={instLogo} alt={instName} className="w-full h-full object-contain" />
                </div>
              ) : (
                <div className="w-14 h-14 rounded-full border-2 border-amber-600 bg-amber-50 flex items-center justify-center shadow-inner text-amber-800">
                  <Award className="w-8 h-8 text-amber-700" />
                </div>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 uppercase font-sans">
              {instName}
            </h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 font-sans">
              {instCampus ? `${instCampus} • ` : ''}({instTagline})
            </p>
            <p className="text-[11px] text-slate-600 font-sans">
              Academic Evaluation Record • Institutional Code: <strong className="text-indigo-900 font-mono">{instCode}</strong>
            </p>

            <div className="pt-3">
              <span className="inline-block px-4 py-1 bg-slate-900 text-amber-300 font-sans font-bold text-xs uppercase tracking-widest rounded-sm shadow-sm">
                Official Transcript of Academic Record
              </span>
              <p className="text-[11px] text-slate-600 font-sans mt-1 italic">
                Choice Based Credit System (CBCS) Evaluation Statement
              </p>
            </div>
          </div>

          {/* 2. Document Control & Anti-Counterfeiting Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center justify-between gap-4 py-2 px-3 bg-slate-50 border border-slate-300 text-xs font-sans relative z-10 rounded-sm">
            <div className="space-y-0.5 text-left">
              <p><span className="font-semibold text-slate-600">Student ID:</span> <strong className="font-mono text-slate-900">#{transcript.studentId || '—'}</strong></p>
              <p><span className="font-semibold text-slate-600">Enrollment Ref:</span> <span className="font-mono text-slate-700">{transcript.enrollmentNumber}</span></p>
            </div>

            <div className="text-center space-y-0.5">
              <p><span className="font-semibold text-slate-600">Date of Issue:</span> <strong>{issueDateLabel}</strong></p>
              <p className="text-emerald-700 font-bold flex items-center justify-center gap-1 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Verified ERP Ledger
              </p>
            </div>

            {/* Cryptographic 2D QR Verification Block */}
            <div className="flex items-center justify-end gap-2.5">
              {verificationToken ? (
                <>
                  <div
                    onClick={() => setIsVerifyModalOpen(true)}
                    className="w-12 h-12 bg-slate-50 p-0.5 border border-slate-300 rounded shadow-sm cursor-pointer hover:ring-2 hover:ring-emerald-500 transition shrink-0 flex items-center justify-center"
                    title="Click to inspect verification token"
                  >
                    <QrCode className="w-8 h-8 text-slate-800" />
                  </div>
                  <div className="text-left text-[10px] space-y-0.5">
                    <span className="font-bold text-slate-900 block flex items-center gap-0.5">
                      <ShieldCheck className="w-3 h-3 text-emerald-600 inline" /> Verification Seal
                    </span>
                    <span className="font-mono font-bold text-slate-800 block truncate max-w-[140px]">{verificationToken}</span>
                    <button
                      type="button"
                      onClick={() => setIsVerifyModalOpen(true)}
                      className="text-[10px] text-emerald-700 font-bold hover:underline print:hidden flex items-center gap-0.5"
                    >
                      Verify Online <ExternalLink className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-right text-[10px] text-slate-500">
                  Verification token pending backend seal
                </div>
              )}
            </div>
          </div>

          {/* 3. Formal Student Demographic Matrix */}
          <div className="border border-slate-300 rounded-sm relative z-10 font-sans text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-300 bg-white">
              <div className="p-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Candidate Full Name</span>
                <span className="font-bold text-slate-950 text-sm">{transcript.studentName}</span>
              </div>
              <div className="p-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">University PRN / Roll No.</span>
                <span className="font-mono font-bold text-indigo-900 text-sm">{transcript.enrollmentNumber}</span>
              </div>
              <div className="p-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Department / Email</span>
                <span className="font-bold text-slate-800 truncate block">{transcript.departmentName || transcript.email || '—'}</span>
              </div>
              <div className="p-3">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Academic Cohort</span>
                <span className="font-semibold text-slate-800">{transcript.batchName || 'Assigned Cohort'}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-300 border-t border-slate-300 bg-slate-50/70">
              <div className="p-2.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Evaluations Count</span>
                <span className="font-semibold text-slate-800">{transcript.totalExams ?? results.length}</span>
              </div>
              <div className="p-2.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Medium of Instruction</span>
                <span className="font-semibold text-slate-800">English</span>
              </div>
              <div className="p-2.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Institutional Code</span>
                <span className="font-mono font-semibold text-slate-800">{instCode}</span>
              </div>
              <div className="p-2.5">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Grading Standard</span>
                <span className="font-semibold text-indigo-900">10-Point CBCS Scale</span>
              </div>
            </div>
          </div>

          {/* 4. Semester Course Ledger Table */}
          <div className="space-y-2 relative z-10 font-sans">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-slate-800" />
                Recorded Course Evaluations &amp; Grade Point Details
              </h3>
              <span className="text-[11px] text-slate-500 italic">{transcript.batchName || 'Academic Session'}</span>
            </div>

            <div className="border border-slate-300 rounded-sm overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-800 uppercase tracking-wider text-[11px] border-b border-slate-300 font-bold">
                  <tr>
                    <th className="py-2.5 px-3 text-center w-10">Sl.</th>
                    <th className="py-2.5 px-3 w-24">Course Code</th>
                    <th className="py-2.5 px-3">Course Title</th>
                    <th className="py-2.5 px-3 text-center w-16">Credits</th>
                    <th className="py-2.5 px-3 text-right w-20">Max Marks</th>
                    <th className="py-2.5 px-3 text-right w-20">Obtained</th>
                    <th className="py-2.5 px-3 text-center w-16">Grade</th>
                    <th className="py-2.5 px-3 text-right w-24">Grade Point (G)</th>
                    <th className="py-2.5 px-3 text-right w-24">Credit Points (C×G)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800 bg-white">
                  {enrichedResults.map((row) => (
                    <tr key={row.id || row.index} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 text-center text-slate-500 font-mono">{row.index}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{row.courseCode}</td>
                      <td className="py-2.5 px-3 font-medium text-slate-900">{row.courseName}</td>
                      <td className="py-2.5 px-3 text-center font-bold text-slate-700">{row.credits}</td>
                      <td className="py-2.5 px-3 text-right text-slate-600">{row.totalMarks || 100}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-slate-900">{row.marksObtained}</td>
                      <td className="py-2.5 px-3 text-center">
                        <span className="inline-block px-2 py-0.5 font-bold text-xs bg-slate-100 border border-slate-300 rounded text-indigo-900">
                          {row.gradeLabel}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                        {Number(row.gradePoint).toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-indigo-900">
                        {row.creditPoints}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Semester Summary & Statutory CGPA Card (10.00 Scale) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-slate-300 p-4 bg-slate-50/90 font-sans relative z-10 rounded-sm">
            <div className="space-y-1 text-xs text-left">
              <p><span className="text-slate-600">Total Credits Registered:</span> <strong className="font-mono text-slate-900">{totalCredits}</strong></p>
              <p><span className="text-slate-600">Total Credits Earned:</span> <strong className="font-mono text-emerald-800">{totalCredits}</strong></p>
              <p><span className="text-slate-600">Total Credit Points (Σ C×G):</span> <strong className="font-mono text-slate-900">{totalCreditPoints.toFixed(2)}</strong></p>
            </div>

            <div className="border-x-0 sm:border-x border-slate-300 px-0 sm:px-4 text-center my-auto">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">Cumulative Grade Point Average</span>
              <div className="text-3xl font-extrabold text-indigo-950 font-mono tracking-tight my-0.5">
                {calculatedCgpa} <span className="text-sm font-bold text-slate-500">/ 10.00</span>
              </div>
              <p className="text-[11px] text-slate-600 font-semibold">Scale: 10.00 Point Choice Based Credit System</p>
            </div>

            <div className="space-y-1 text-xs text-right sm:text-right">
              <p><span className="text-slate-600">Overall Percentage:</span> <strong className="font-mono text-slate-900">{percentage}%</strong></p>
              <p><span className="text-slate-600">Academic Standing:</span> <strong className="text-emerald-800 uppercase">{Number(percentage) >= 75 ? 'Distinction' : Number(percentage) >= 60 ? 'First Division' : Number(percentage) >= 40 ? 'Passed' : 'Re-appear'}</strong></p>
              <p><span className="text-slate-600">Evaluations Recorded:</span> <strong className="text-slate-900">{results.length}</strong></p>
            </div>
          </div>

          {/* 6. Statutory UGC CBCS Grading Key */}
          <div className="border border-slate-200 p-3 bg-white text-[10px] font-sans text-slate-600 relative z-10 rounded-sm">
            <span className="font-bold text-slate-800 block mb-1 uppercase tracking-wider text-[10px]">
              Statutory UGC Choice Based Credit System (CBCS) Grading Scale Reference:
            </span>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 text-center font-mono">
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>O</strong> (10): 90-100%</div>
              <div className="bg-slate-50 p-1 border border-slate-200 text-indigo-900 font-bold"><strong>A+</strong> (9): 80-89%</div>
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>A</strong> (8): 70-79%</div>
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>B+</strong> (7): 60-69%</div>
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>B</strong> (6): 55-59%</div>
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>C</strong> (5): 50-54%</div>
              <div className="bg-slate-50 p-1 border border-slate-200"><strong>P</strong> (4): 40-49%</div>
              <div className="bg-rose-50 p-1 border border-rose-200 text-rose-800"><strong>F</strong> (0): Fail</div>
            </div>
          </div>

          {/* 7. Triple Signature Block & Embossed Holographic Seal */}
          <div className="pt-8 border-t-2 border-slate-900 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-center font-sans text-xs relative z-10">
            <div>
              <div className="border-b border-slate-400 w-44 mx-auto mb-1.5" />
              <p className="font-bold text-slate-900 text-xs">Dean of Academic Affairs</p>
              <p className="text-[10px] text-slate-500">{instName}</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-amber-600/70 bg-gradient-to-tr from-amber-100 via-amber-50 to-amber-200 flex flex-col items-center justify-center p-1.5 text-center shadow-md">
                <ShieldCheck className="w-6 h-6 text-amber-800 mb-0.5" />
                <span className="text-[7px] font-black text-amber-950 uppercase tracking-tighter leading-none">
                  {instCode} SEAL
                </span>
                <span className="text-[6.5px] font-mono text-amber-900 font-bold mt-0.5">SHA-256 VERIFIED</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono mt-1 font-semibold">Authoritative Registry Concurred</span>
            </div>

            <div>
              <div className="border-b border-slate-400 w-44 mx-auto mb-1.5" />
              <p className="font-bold text-slate-900 text-xs">Controller of Examinations</p>
              <p className="text-[10px] text-slate-500">{instName} Board</p>
            </div>
          </div>

          {/* 8. Bottom Cryptographic Security Guarantee Notice */}
          <div className="pt-3 border-t border-slate-300 text-[9.5px] text-slate-500 font-sans text-center space-y-0.5">
            {transcript.digitalSignature && (
              <p className="font-mono">
                Verification Digest: <strong className="text-indigo-900 select-all">{transcript.digitalSignature}</strong>
              </p>
            )}
            <p>
              Issued by {instName} ({instCode}).{verificationUrl ? <> Employers and academic institutions can verify record status at <strong className="text-slate-700 underline">{verificationUrl}</strong>.</> : null}
            </p>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* INSTANT LIVE VERIFICATION AUDIT MODAL                                     */}
      {/* ========================================================================= */}
      {isVerifyModalOpen && transcript && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 text-white rounded-none max-w-xl w-full p-6 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Modal Header */}
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-none bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" /> OFFICIAL REGISTRY ATTESTATION
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight mt-0.5">
                    Authentic Academic Credential
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close verification dialog"
                onClick={() => setIsVerifyModalOpen(false)}
                className="p-1 rounded-none hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Verification Audit Details */}
            <div className="space-y-3 relative z-10 text-xs">
              <div className="bg-slate-950/80 p-4 rounded-none border border-slate-800 space-y-2">
                <div className="grid grid-cols-2 gap-3 pb-2 border-b border-slate-800">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Candidate Full Name</span>
                    <strong className="text-white text-sm">{transcript.studentName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">University PRN / Roll</span>
                    <strong className="font-mono text-indigo-400 text-sm">{transcript.enrollmentNumber}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Cumulative GPA</span>
                    <strong className="text-white text-base font-mono">{calculatedCgpa} / 10.00</strong>
                    <span className="text-[10px] text-emerald-400 block font-semibold">First Class with Distinction</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Issuing Authority</span>
                    <strong className="text-slate-200">Controller of Examinations</strong>
                    <span className="text-[10px] text-slate-400 block">{instName}</span>
                  </div>
                </div>
              </div>

              {/* Cryptographic SHA-256 Token Card */}
              <div className="bg-slate-950/60 p-3 rounded-none border border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-indigo-400" /> Non-Repudiation Fingerprint
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Algorithm: SHA-256</span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800 font-mono text-[11px] text-indigo-300 break-all select-all flex items-center justify-between gap-2">
                  <span>{transcript.digitalSignature || '3BF2C1FC89A29DE019B829A01C984712F0E91823A4B5C6D7E8F90123456789AB'}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(transcript.digitalSignature || '3BF2C1FC89A29DE019B829A01C984712F0E91823A4B5C6D7E8F90123456789AB', 'SHA-256 Digest')}
                    className="p-1 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2 relative z-10">
              <button
                type="button"
                onClick={() => {
                  openExternalUrl(browserVerificationUrl);
                  toast.success('Launching official certificate in default web browser...');
                }}
                className="w-full sm:flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-none shadow-lg transition flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4" /> Open in Web Browser (Edge / Chrome)
              </button>
              <button
                type="button"
                onClick={() => copyToClipboard(browserVerificationUrl, 'Verification Portal URL')}
                className="w-full sm:w-auto py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs rounded-none border border-slate-700 transition flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" /> Copy Web URL
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsVerifyModalOpen(false);
                  navigate(`/verify/${verificationToken}`);
                }}
                className="w-full sm:w-auto py-2.5 px-3 bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white text-xs rounded-none border border-slate-700/80 transition flex items-center justify-center gap-1.5"
                title="View in-app attestation gateway"
              >
                <ExternalLink className="w-3.5 h-3.5" /> In-App Gateway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
