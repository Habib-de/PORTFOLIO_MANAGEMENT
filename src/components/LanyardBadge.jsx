// src/components/LanyardBadge.jsx
import React, { useEffect, useRef } from 'react';

const WIDTH = 320;   // drawing area
const ROPE = 120;    // strap length in px
const AX = WIDTH / 2;

const LanyardBadge = () => {
  const card = useRef(null);
  const strap = useRef(null);
  const box = useRef(null);
  const s = useRef({ x: AX + 90, y: 60, px: AX + 90, py: 60, angle: 0, drag: false, dx: 0, dy: 0 });

  useEffect(() => {
    const p = s.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      p.x = p.px = AX;
      p.y = p.py = ROPE;
    }
    let frame;
    let last = performance.now();
    let acc = 0;

    const step = () => {
      if (p.drag) return;
      const vx = (p.x - p.px) * 0.985;
      const vy = (p.y - p.py) * 0.985;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + 0.6; // gravity
      const d = Math.hypot(p.x - AX, p.y);
      if (d > ROPE) {  // strap can't stretch
        p.x = AX + ((p.x - AX) * ROPE) / d;
        p.y = (p.y * ROPE) / d;
      }
    };

    const loop = (now) => {
      acc += Math.min(now - last, 50);
      last = now;
      while (acc >= 16.67) { step(); acc -= 16.67; } // same speed on all screens

      const target = Math.atan2(AX - p.x, Math.max(p.y, 40)) * (180 / Math.PI);
      p.angle += (target - p.angle) * 0.15;
      card.current.style.transform = `translate(${p.x - AX}px, ${p.y}px) rotate(${p.angle}deg)`;
      const slack = Math.max(0, ROPE - Math.hypot(p.x - AX, p.y));
      strap.current.setAttribute('d', `M ${AX} 0 Q ${AX} ${p.y / 2 + slack} ${p.x} ${p.y}`);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pointer = (e) => {
    const r = box.current.getBoundingClientRect();
    const k = r.width / WIDTH; // badge is smaller on phones
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };

  const down = (e) => {
    const p = s.current;
    const m = pointer(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(p, { drag: true, dx: p.x - m.x, dy: p.y - m.y });
  };

  const move = (e) => {
    const p = s.current;
    if (!p.drag) return;
    const m = pointer(e);
    p.px = p.x;
    p.py = p.y;
    p.x = m.x + p.dx;
    p.y = m.y + p.dy;
  };

  const up = () => { s.current.drag = false; };

  return (
    <div className="flex justify-center h-[390px] lg:h-[520px]">
    <div ref={box} className="relative shrink-0 h-[520px] origin-top scale-75 lg:scale-100" style={{ width: WIDTH }}>
      <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
        <path ref={strap} fill="none" stroke="#1f2937" strokeWidth="18" />
        <circle cx={AX} cy="0" r="5" fill="#9ca3af" />
      </svg>

      <div
        ref={card}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="absolute top-0 w-60 cursor-grab active:cursor-grabbing select-none touch-none z-10"
        style={{ left: AX - 120, transformOrigin: '50% 0' }}
      >
        {/* metal clip */}
        <div className="mx-auto w-8 h-6 rounded-md bg-gradient-to-b from-gray-200 to-gray-500" />

        <div className="-mt-1 rounded-2xl bg-white p-3 shadow-2xl">
          <div className="mx-auto mb-2 h-2 w-12 rounded-full bg-gray-300" />
          <p className="text-center text-xl font-black text-gray-900">Software Engineer</p>
          <p className="text-center text-xs font-semibold text-gray-600">Full-Stack &amp; Backend Systems</p>
          <img
            src="/images/profile 1.png"
            alt="Abib Ahmed"
            draggable="false"
            className="mt-2 w-full h-56 object-cover object-top rounded-lg bg-gray-200"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                'https://ui-avatars.com/api/?name=Abib+Ahmed&background=3B82F6&color=fff&size=400&bold=true';
            }}
          />
          <div className="mt-3 flex items-end justify-between rounded-lg bg-gradient-to-r from-primary to-secondary px-3 py-2 text-white">
            <div>
              <p className="font-bold leading-tight">Abib Ahmed</p>
              <p className="text-xs text-white/80">Portfolio</p>
            </div>
            <p className="text-sm font-bold">CS Graduate</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default LanyardBadge;