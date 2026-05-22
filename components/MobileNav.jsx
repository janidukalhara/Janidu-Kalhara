'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BREAKPOINT = 1024;

const NAV = [
  { id: 'home',       label: 'Home'      },
  { id: 'about',      label: 'About'     },
  { id: 'skills',     label: 'Skills'    },
  { id: 'projects',   label: 'Projects'  },
  { id: 'experience', label: '3D'        },
  { id: 'education',  label: 'Education' },
  { id: 'blog',       label: 'Blog'      },
  { id: 'contact',    label: 'Contact'   },
];

const CYAN = '#00f5ff';

// Accurate folder SVG — body + tab on top-left, lid animates open
function FolderSVG({ open }) {
  return (
    <svg width="26" height="21" viewBox="0 0 26 21" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Back body of folder */}
      <rect x="0" y="5" width="26" height="16" rx="2.5"
        fill="rgba(0,245,255,0.15)"
        stroke="rgba(0,245,255,0.4)"
        strokeWidth="1"
      />
      {/* Tab (top-left notch) */}
      <path d="M0 7 Q0 5 2 5 L9 5 L11 8 L0 8 Z"
        fill="rgba(0,245,255,0.35)"
      />
      {/* Lid — rotates open around bottom edge */}
      <motion.rect
        x="0" y="5" width="26" height="8" rx="2.5"
        fill="rgba(0,245,255,0.22)"
        stroke="rgba(0,245,255,0.6)"
        strokeWidth="1"
        style={{ originX: '13px', originY: '13px' }}
        animate={{
          scaleY: open ? 0.45 : 1,
          skewX: open ? 10 : 0,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Papers peeking out when open */}
      <AnimatePresence>
        {open && (
          <>
            <motion.rect
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -3, opacity: 1 }}
              exit={{ y: 0, opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              x="4" y="3" width="8" height="6" rx="1"
              fill="rgba(255,255,255,0.55)"
            />
            <motion.rect
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -4, opacity: 1 }}
              exit={{ y: 0, opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              x="14" y="2" width="7" height="6" rx="1"
              fill="rgba(255,255,255,0.35)"
            />
          </>
        )}
      </AnimatePresence>
    </svg>
  );
}

// One file tab card
function FileCard({ nav, isActive, index, onClick }) {
  const FILE_H = 36;   // height of each file card
  const GAP    = 4;    // gap between cards
  const FOLDER_H = 38; // height of folder button

  return (
    <motion.button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      initial={{ opacity: 0, y: -6, scaleY: 0.8 }}
      animate={{
        opacity: 1,
        y: FOLDER_H + GAP + index * (FILE_H + GAP),
        scaleY: 1,
      }}
      exit={{ opacity: 0, y: 0, scaleY: 0.8 }}
      transition={{
        delay: index * 0.03,
        duration: 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 110,
        height: FILE_H,
        background: isActive
          ? 'rgba(0,245,255,0.1)'
          : 'rgba(8,8,8,0.88)',
        border: isActive
          ? `1px solid rgba(0,245,255,0.6)`
          : '1px solid rgba(255,255,255,0.1)',
        borderRadius: '0 5px 5px 5px',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        boxShadow: isActive
          ? `0 0 16px rgba(0,245,255,0.2), inset 0 0 10px rgba(0,245,255,0.05)`
          : '0 2px 10px rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 12px',
        cursor: 'pointer',
        pointerEvents: 'auto',
        zIndex: 997 - index,
        transformOrigin: 'top center',
      }}
    >
      {/* File tab notch — top-left corner */}
      <div style={{
        position: 'absolute',
        top: -1,
        left: 0,
        width: 20,
        height: 3,
        borderRadius: '2px 2px 0 0',
        background: isActive ? `rgba(0,245,255,0.7)` : 'rgba(255,255,255,0.15)',
        transition: 'background 0.2s',
      }} />

      {/* Glow dot */}
      <div style={{
        width: 5,
        height: 5,
        borderRadius: '50%',
        flexShrink: 0,
        background: isActive ? CYAN : 'rgba(255,255,255,0.2)',
        boxShadow: isActive ? `0 0 8px ${CYAN}, 0 0 3px ${CYAN}` : 'none',
        transition: 'all 0.25s',
      }} />

      {/* Label */}
      <span style={{
        fontSize: 11,
        fontWeight: 600,
        fontFamily: 'Inter, -apple-system, sans-serif',
        letterSpacing: '0.04em',
        color: isActive ? CYAN : 'rgba(255,255,255,0.55)',
        transition: 'color 0.2s',
        whiteSpace: 'nowrap',
        textShadow: isActive ? `0 0 8px ${CYAN}80` : 'none',
      }}>
        {nav.label}
      </span>

      {/* Active shine line on right edge */}
      {isActive && (
        <motion.div
          layoutId="file-active-bar"
          style={{
            position: 'absolute',
            right: 0,
            top: 4,
            bottom: 4,
            width: 2,
            borderRadius: 2,
            background: CYAN,
            boxShadow: `0 0 6px ${CYAN}`,
          }}
        />
      )}
    </motion.button>
  );
}

export default function MobileNav() {
  const [open,     setOpen]     = useState(false);
  const [active,   setActive]   = useState('home');
  const [isNarrow, setIsNarrow] = useState(false);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => {
    setMounted(true);
    const check = () => setIsNarrow(window.innerWidth < BREAKPOINT);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => { if (!isNarrow) setOpen(false); }, [isNarrow]);

  // Scroll spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight / 3;
      for (let i = NAV.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV[i].id);
        if (el && el.offsetTop <= y) { setActive(NAV[i].id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Navigate: use offsetTop for accuracy, close menu after
  const navigate = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    }
    setOpen(false);
  };

  if (!mounted || !isNarrow) return null;

  const FILE_H    = 36;
  const GAP       = 4;
  const FOLDER_H  = 38;
  const totalH    = open ? FOLDER_H + NAV.length * (FILE_H + GAP) + 12 : FOLDER_H;

  return (
    <>
      {/* Transparent click-away */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 989,
              background: 'rgba(0,0,0,0.01)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Folder + files container — top-right */}
      <div style={{
        position: 'fixed',
        top: 12,
        right: 14,
        zIndex: 999,
        width: 120,
        height: totalH,
        transition: 'height 0.3s ease',
        pointerEvents: 'none',
      }}>

        {/* File cards — rendered behind folder button via z-index */}
        <AnimatePresence>
          {open && NAV.map((n, i) => (
            <FileCard
              key={n.id}
              nav={n}
              isActive={active === n.id}
              index={i}
              onClick={() => navigate(n.id)}
            />
          ))}
        </AnimatePresence>

        {/* Folder button — always on top */}
        <motion.button
          onClick={() => setOpen(o => !o)}
          whileTap={{ scale: 0.9 }}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 46,
            height: FOLDER_H,
            borderRadius: 9,
            background: 'rgba(6,6,6,0.8)',
            border: `1px solid ${open ? 'rgba(0,245,255,0.6)' : 'rgba(0,245,255,0.3)'}`,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: open
              ? '0 0 20px rgba(0,245,255,0.25)'
              : '0 0 8px rgba(0,245,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            pointerEvents: 'auto',
            zIndex: 1000,
            transition: 'border-color 0.25s, box-shadow 0.25s',
          }}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <FolderSVG open={open} />
        </motion.button>
      </div>
    </>
  );
}