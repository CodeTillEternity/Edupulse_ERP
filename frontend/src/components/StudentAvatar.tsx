import React, { useEffect, useState } from 'react';
import { apiClient } from '../config/api';

export interface StudentAvatarProps {
  studentId?: number | string | null;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  photoUrl?: string | null;
  photoTimestamp?: number;
  className?: string;
  sizeClassName?: string;
  textClassName?: string;
  alt?: string;
  onLoad?: () => void;
  onError?: () => void;
  children?: React.ReactNode;
}

export const StudentAvatar: React.FC<StudentAvatarProps> = ({
  studentId,
  firstName,
  lastName,
  fullName,
  photoUrl: propPhotoUrl,
  photoTimestamp,
  className = '',
  sizeClassName = 'h-8 w-8 rounded',
  textClassName = 'text-xs',
  alt = 'Student avatar',
  onLoad,
  onError,
  children,
}) => {
  const [erroredUrl, setErroredUrl] = useState<string | null>(null);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  // Compute initials
  const computeInitials = () => {
    if (firstName || lastName) {
      const f = firstName?.trim()?.[0] || '';
      const l = lastName?.trim()?.[0] || '';
      const combined = `${f}${l}`.toUpperCase();
      if (combined) return combined;
    }
    if (fullName) {
      const parts = fullName.trim().split(/\s+/).filter(Boolean);
      if (parts.length >= 2) {
        return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
      }
      if (parts.length === 1 && parts[0].length > 0) {
        return parts[0].substring(0, 2).toUpperCase();
      }
    }
    return 'ST';
  };

  const initials = computeInitials();

  const isExternalHttpUrl = Boolean(propPhotoUrl && propPhotoUrl.startsWith('http') && !propPhotoUrl.includes('/api/v1/students/'));
  const apiPhotoPath = !isExternalHttpUrl && (propPhotoUrl || (propPhotoUrl === undefined && studentId))
    ? (studentId ? `/api/v1/students/${studentId}/photo${photoTimestamp ? `?t=${photoTimestamp}` : ''}` : null)
    : null;

  useEffect(() => {
    if (!apiPhotoPath) {
      setBlobUrl(null);
      return;
    }

    let cancelled = false;
    let createdUrl: string | null = null;

    apiClient
      .get(apiPhotoPath, { responseType: 'blob' })
      .then((res) => {
        if (cancelled || !res.data || res.data.size === 0) return;
        createdUrl = URL.createObjectURL(res.data);
        setBlobUrl(createdUrl);
        setErroredUrl(null);
      })
      .catch(() => {
        if (!cancelled) {
          setBlobUrl(null);
          setErroredUrl(apiPhotoPath);
          onError?.();
        }
      });

    return () => {
      cancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [apiPhotoPath]);

  const photoUrl = isExternalHttpUrl ? propPhotoUrl! : blobUrl;
  const hasError = Boolean((photoUrl && erroredUrl === photoUrl) || (apiPhotoPath && erroredUrl === apiPhotoPath));
  const isLoaded = Boolean(photoUrl && loadedUrl === photoUrl);
  const showImage = Boolean(photoUrl && !hasError);

  return (
    <div
      className={`relative overflow-hidden shrink-0 select-none bg-slate-800 text-white flex items-center justify-center font-bold ${sizeClassName} ${className}`}
    >
      {showImage && (
        <img
          src={photoUrl!}
          alt={alt}
          className={`w-full h-full object-cover object-center transition-opacity duration-150 ${
            isLoaded ? 'opacity-100 block' : 'opacity-0 absolute'
          }`}
          onLoad={() => {
            setLoadedUrl(photoUrl);
            if (erroredUrl === photoUrl) setErroredUrl(null);
            onLoad?.();
          }}
          onError={() => {
            setErroredUrl(photoUrl);
            if (loadedUrl === photoUrl) setLoadedUrl(null);
            onError?.();
          }}
        />
      )}

      {/* Fallback initials: Rendered ONLY when image is not loaded or encountered an error */}
      {(!showImage || !isLoaded) && (
        <span className={`uppercase tracking-wider ${textClassName}`}>
          {initials}
        </span>
      )}

      {children}
    </div>
  );
};
