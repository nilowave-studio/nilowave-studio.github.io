Temple walk — the four sound beds (24 kHz, 160k MP3, -14 LUFS).

room-tone.mp3      30.00 s  loop      low warm room hum, no fade
footsteps.mp3       0.62 s  one shot  a single dry step; fired once per stride, not looped
distant-drone.mp3  30.00 s  loop      flat level inside the file, the page ramps it with progress
portal-swell.mp3    2.95 s  one shot  fires as the doorway fills the frame (~90% of the walk)

audio.js loads them by name. Replace a file, keep the name, nothing else changes.
Levels: __walkAudio.level('drone', 0.8) — the drone is quiet on laptop speakers by design.
