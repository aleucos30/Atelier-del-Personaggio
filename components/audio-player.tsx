"use client"

import { useState, useRef, useEffect } from "react"
import { Volume2, VolumeX, Music } from "lucide-react"

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.3)
  const [showTooltip, setShowTooltip] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
      setShowTooltip(false)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <>
      {/* Cinematic orchestral royalty-free music from Pixabay */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        src="https://cdn.pixabay.com/audio/2022/02/15/audio_3b8e5c4396.mp3"
      />
      
      {/* Floating Audio Control */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Tooltip */}
        {showTooltip && (
          <div className="bg-foreground text-background px-4 py-2 rounded-lg text-sm animate-pulse shadow-lg">
            Attiva la musica
          </div>
        )}
        
        {/* Volume Slider - shows on hover when playing */}
        {isPlaying && (
          <div className="hidden sm:flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-copper/30 rounded-full px-4 py-2 shadow-lg">
            <button
              onClick={toggleMute}
              className="text-copper hover:text-copper-light transition-colors"
              aria-label={isMuted ? "Attiva audio" : "Disattiva audio"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value))
                if (isMuted) setIsMuted(false)
              }}
              className="w-20 h-1 bg-copper/30 rounded-lg appearance-none cursor-pointer accent-copper"
              aria-label="Volume"
            />
          </div>
        )}
        
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className={`
            w-14 h-14 rounded-full flex items-center justify-center
            transition-all duration-300 shadow-lg
            ${isPlaying 
              ? 'bg-copper text-background hover:bg-copper-light' 
              : 'bg-card border-2 border-copper text-copper hover:bg-copper hover:text-background'
            }
          `}
          aria-label={isPlaying ? "Pausa musica" : "Riproduci musica"}
        >
          <Music size={24} className={isPlaying ? 'animate-pulse' : ''} />
        </button>
      </div>
    </>
  )
}
