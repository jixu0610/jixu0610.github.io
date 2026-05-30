'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Headphones } from 'lucide-react';
import { AudioMeta, formatDuration } from '@/lib/data';

interface AudioPlayerProps {
  audio: AudioMeta;
  chapterTitle: string;
  locale: string;
}

export default function AudioPlayer({ audio, chapterTitle, locale }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(audio.durationSeconds);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Audio source from public/media/audio/
  const src = `/media/audio/${audio.filename}`;

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
    setIsPlaying(v => !v);
  }, [isPlaying]);

  const seek = useCallback((seconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(el.currentTime + seconds, duration));
  }, [duration]);

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    if (!el) return;
    const val = Number(e.target.value);
    el.currentTime = val;
    setCurrentTime(val);
  };

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    const onDurationChange = () => { if (el.duration && isFinite(el.duration)) setDuration(el.duration); };
    const onEnded = () => setIsPlaying(false);
    const onCanPlay = () => setIsLoaded(true);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('durationchange', onDurationChange);
    el.addEventListener('ended', onEnded);
    el.addEventListener('canplay', onCanPlay);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);

    return () => {
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('durationchange', onDurationChange);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('canplay', onCanPlay);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
    };
  }, []);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="audio-shell mt-5">
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <p style={{
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--accent-strong)',
            margin: 0,
          }}>
            {locale === 'zh' ? '原声朗读' : 'Audio Reading'}
          </p>
          <p style={{ fontSize: '0.875rem', color: 'var(--foreground-muted)', margin: '0.375rem 0 0' }}>
            {chapterTitle}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            className="btn btn-ghost"
            onClick={() => seek(-15)}
            aria-label="Rewind 15 seconds"
            style={{ padding: '0.375rem 0.5rem' }}
          >
            <SkipBack size={16} />
          </button>
          <button
            className="btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            style={{ minWidth: '2.5rem', padding: '0.375rem 0.75rem' }}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            <span style={{ fontSize: '0.75rem' }}>
              {isPlaying ? (locale === 'zh' ? '暂停' : 'Pause') : (locale === 'zh' ? '播放' : 'Play')}
            </span>
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => seek(15)}
            aria-label="Forward 15 seconds"
            style={{ padding: '0.375rem 0.5rem' }}
          >
            <SkipForward size={16} />
          </button>
        </div>
      </div>

      {/* Progress row */}
      <div
        className="flex items-center justify-between gap-3 mt-4"
        style={{
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--foreground-muted)',
        }}
      >
        <span>{formatDuration(Math.floor(currentTime))}</span>
        <span>{formatDuration(Math.floor(duration))}</span>
      </div>
      <input
        type="range"
        className="audio-progress"
        min={0}
        max={Math.floor(duration)}
        step={1}
        value={Math.floor(currentTime)}
        onChange={handleProgressChange}
        aria-label={locale === 'zh' ? '播放进度' : 'Playback progress'}
        style={{
          background: `linear-gradient(to right, var(--accent-strong) ${progress}%, var(--line-strong) ${progress}%)`,
        }}
      />
    </div>
  );
}
