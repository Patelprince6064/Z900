import React, { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';
import { HiVolumeUp, HiVolumeOff, HiChevronUp, HiChevronDown } from 'react-icons/hi';

// Static sound manifest — module scope so effects can depend on nothing
const SOUNDS = {
  idle: {
    src: ['https://mp3tourl.com/audio/1783763413755-8112d0a8-8960-4b9c-b15b-c9b3740c72af.mp3'],
    loop: true,
    label: 'Idle',
  },
};

const SoundController = () => {
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.4);
  const [open, setOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState('idle');
  const soundsRef = useRef({});
  const currentSoundRef = useRef(null);

  // Keep the latest volume reachable from effects without re-running them
  const volumeRef = useRef(volume);
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    // Initialize Howl instances (local map so cleanup never touches a moved ref)
    const created = {};
    Object.keys(SOUNDS).forEach((key) => {
      created[key] = new Howl({
        src: SOUNDS[key].src,
        loop: SOUNDS[key].loop,
        volume: volumeRef.current,
        html5: true, // Often helps with loading external mp3s
      });
    });
    soundsRef.current = created;

    return () => {
      Object.values(created).forEach((sound) => {
        sound.unload();
      });
      soundsRef.current = {};
      currentSoundRef.current = null;
    };
  }, []);

  const setVolumeLive = (val) => {
    setVolume(val);
    if (currentSoundRef.current) {
      currentSoundRef.current.volume(val);
    }
  };

  const handleToggleMute = () => {
    if (muted) {
      setMuted(false);
      const sound = soundsRef.current[currentMode];
      if (sound) {
        sound.volume(volume);
        sound.play();
        currentSoundRef.current = sound;
      }
    } else {
      setMuted(true);
      if (currentSoundRef.current) {
        currentSoundRef.current.stop();
      }
    }
  };

  // Switch engine sound when the mode changes (volume read via ref)
  useEffect(() => {
    if (!muted) {
      if (currentSoundRef.current) {
        currentSoundRef.current.stop();
      }
      const sound = soundsRef.current[currentMode];
      if (sound) {
        sound.volume(volumeRef.current);
        sound.play();
        currentSoundRef.current = sound;
      }
    }
  }, [currentMode, muted]);

  const modes = [
    { id: 'idle', label: 'Idle' },
    { id: 'rev', label: 'Rev' },
    { id: 'wind', label: 'Wind' },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[900] flex flex-col items-end gap-2">
      {/* Expanded panel */}
      <div
        id="sound-panel"
        className="glass-dark rounded-2xl overflow-hidden"
        aria-hidden={!open}
        inert={!open}
        style={{
          maxHeight: open ? '320px' : '0',
          opacity: open ? 1 : 0,
          padding: open ? '1.1rem 1.2rem' : '0 1.2rem',
          width: '200px',
          pointerEvents: open ? 'auto' : 'none',
          transition:
            'max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, padding 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="tech-label" style={{ marginBottom: '0.9rem' }}>
          Sound FX
        </div>

        {/* Volume Slider */}
        <div style={{ marginBottom: '1rem' }}>
          <div
            className="flex items-center justify-between"
            style={{ marginBottom: '0.45rem' }}
          >
            <label
              htmlFor="sound-volume"
              className="font-body"
              style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)' }}
            >
              Volume
            </label>
            <span
              className="font-tech"
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
                color: '#78BE20',
              }}
            >
              {Math.round(volume * 100)}%
            </span>
          </div>
          <input
            id="sound-volume"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolumeLive(Number(e.target.value))}
            aria-label="Sound volume"
            className="w-full cursor-none"
            style={{
              accentColor: '#78BE20',
              background: `linear-gradient(to right, #78BE20 ${volume * 100}%, rgba(255,255,255,0.1) ${volume * 100}%)`,
            }}
          />
        </div>

        {/* Sound Modes */}
        <div className="flex flex-col" style={{ gap: '0.35rem' }}>
          {modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setCurrentMode(mode.id)}
              aria-pressed={currentMode === mode.id}
              className="flex items-center cursor-none font-tech"
              style={{
                gap: '0.55rem',
                padding: '0.45rem 0.7rem',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                background: currentMode === mode.id ? 'rgba(120,190,32,0.12)' : 'transparent',
                color: currentMode === mode.id ? '#78BE20' : 'rgba(255,255,255,0.45)',
                border: '1px solid',
                borderColor: currentMode === mode.id ? 'rgba(120,190,32,0.4)' : 'transparent',
                transition:
                  'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: currentMode === mode.id ? '#78BE20' : 'transparent',
                  border: '1px solid currentColor',
                }}
              />
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggle pill */}
      <div
        className="glass-dark flex items-center"
        style={{
          borderRadius: '999px',
          padding: '3px',
          gap: '2px',
          border: '1px solid rgba(120,190,32,0.35)',
          boxShadow: muted ? 'none' : '0 0 20px rgba(120,190,32,0.18)',
          transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
        }}
      >
        {/* Sound on/off toggle */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-pressed={!muted}
          aria-label={muted ? 'Sound off — turn engine sound on' : 'Sound on — mute engine sound'}
          className="flex items-center cursor-none font-tech"
          style={{
            gap: '0.5rem',
            padding: '0.55rem 0.9rem',
            borderRadius: '999px',
            background: muted ? 'transparent' : 'rgba(120,190,32,0.1)',
            color: muted ? 'rgba(255,255,255,0.55)' : '#B6FF3C',
            border: 'none',
            fontSize: '0.62rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          }}
        >
          {muted ? (
            <HiVolumeOff size={16} aria-hidden="true" />
          ) : (
            <HiVolumeUp size={16} aria-hidden="true" />
          )}

          {/* Animated sound waves when active */}
          {!muted && (
            <span aria-hidden="true" className="flex items-end" style={{ gap: '2px', height: '14px' }}>
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  style={{
                    display: 'block',
                    width: '2px',
                    height: `${4 + i * 3}px`,
                    borderRadius: '1px',
                    background: '#78BE20',
                    animation: `pulse-glow ${0.4 + i * 0.15}s ease-in-out infinite alternate`,
                    opacity: 0.85,
                  }}
                />
              ))}
            </span>
          )}

          <span>{muted ? 'Sound Off' : 'Sound On'}</span>
        </button>

        {/* Panel toggle */}
        <button
          type="button"
          onClick={() => {
            setOpen(!open);
            if (!open && muted) handleToggleMute();
          }}
          aria-expanded={open}
          aria-controls="sound-panel"
          aria-label={open ? 'Hide sound settings' : 'Show sound settings'}
          className="flex items-center justify-center cursor-none"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            background: 'transparent',
            border: 'none',
            color: open ? '#B6FF3C' : 'rgba(255,255,255,0.55)',
            transition: 'color 0.3s ease',
          }}
        >
          {open ? (
            <HiChevronDown size={15} aria-hidden="true" />
          ) : (
            <HiChevronUp size={15} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};

export default SoundController;
