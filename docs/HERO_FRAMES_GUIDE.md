# Hero Frames Guide

## Folder
Hero frames are stored in:

```txt
JLF_hero/

Files
ezgif-frame-001.png
ezgif-frame-002.png
ezgif-frame-003.png
ezgif-frame-004.png
ezgif-frame-005.png
ezgif-frame-006.png
ezgif-frame-007.png
ezgif-frame-008.png
ezgif-frame-009.png
ezgif-frame-010.png
ezgif-frame-011.png
ezgif-frame-012.png
ezgif-frame-013.png
ezgif-frame-014.png
ezgif-frame-015.png
ezgif-frame-016.png



Implementation Requirement

Use these frames for the homepage hero cinematic sequence.

Performance Rules
Preload first frame.
Lazy-load remaining frames.
Use optimized image handling.
Avoid causing layout shift.
Provide fallback static first frame for low-performance/mobile cases if required.
Respect prefers-reduced-motion.
Keep text readable over hero visual.