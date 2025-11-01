import { motion } from 'framer-motion';

const HandDrawnPlane = () => (
  <svg
    width="60"
    height="60"
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))' }}
  >
    {/* Hand-drawn style paper plane */}
    <path
      d="M 8 30 Q 12 28, 20 26 L 35 15 Q 37 13, 39 15 L 40 18 L 28 28 L 38 27 L 48 20 Q 50 18, 52 20 L 52 22 L 42 28 L 50 30 Q 52 30, 50 32 L 42 32 L 52 38 Q 52 40, 50 40 L 48 40 L 38 33 L 28 32 L 40 42 Q 40 44, 39 45 L 35 45 L 20 34 Q 12 32, 8 30 Z"
      fill="#60A5FA"
      stroke="#3B82F6"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Wing details */}
    <path
      d="M 20 26 L 28 28 M 20 34 L 28 32"
      stroke="#3B82F6"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.6"
    />
    {/* Subtle motion lines for effect */}
    <path
      d="M 5 28 Q 6 28, 7 28 M 4 30 Q 5 30, 6 30 M 5 32 Q 6 32, 7 32"
      stroke="#93C5FD"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
);

export default function FlyingPlane() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <motion.div
        className="absolute"
        initial={{
          x: '100vw',
          y: '20vh',
          rotate: 0,
        }}
        animate={{
          // Horizontal movement from right to left with keyframes
          x: [
            '100vw',     // Start off-screen right
            '75vw',      //
            '50vw',      // Middle of screen
            '25vw',      //
            '-10vw',     // End off-screen left
          ],
          // Smooth S-curve vertical motion (gentle waves)
          y: [
            '20vh',      // Start position
            '25vh',      // Dip down gently
            '30vh',      // Continue down
            '28vh',      // Rise back up slightly
            '35vh',      // Gentle rise
            '32vh',      // Subtle wave
            '30vh',      // End with smooth descent
          ],
          // Gentle rotation as it moves (tilting with the curves)
          rotate: [
            -5,          // Start tilted slightly up
            -8,          // Tilt more as descending
            -3,          // Level out
            2,           // Tilt other direction
            -2,          // Gentle wobble
            -6,          // Tilt as descending
            -4,          // End tilt
          ],
        }}
        transition={{
          duration: 15,              // 15 seconds for smooth, unhurried flight
          ease: 'easeInOut',         // Soft, airy easing (not bouncy)
          repeat: Infinity,          // Loop continuously
          repeatDelay: 0,            // No pause between loops
          times: [0, 0.15, 0.35, 0.55, 0.7, 0.85, 1], // Control keyframe timing for smoothness
        }}
      >
        <HandDrawnPlane />
      </motion.div>
    </div>
  );
}
