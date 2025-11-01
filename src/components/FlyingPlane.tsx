import { motion } from 'framer-motion';

export const FlyingPlane = () => {
  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        width: '60px',
        height: '60px',
      }}
      initial={{
        x: '100vw',
        y: '20vh',
      }}
      animate={{
        x: '-100px',
        y: ['20vh', '30vh', '15vh', '25vh', '20vh'],
      }}
      transition={{
        x: {
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
        },
        y: {
          duration: 8,
          ease: 'easeInOut',
          repeat: Infinity,
        },
      }}
    >
      <motion.svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          rotate: [0, -2, 2, -1, 0],
          y: [0, -3, 0, -2, 0],
        }}
        transition={{
          duration: 3,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      >
        {/* Hand-drawn style paper plane */}
        <g transform="translate(5, 15)">
          {/* Main body of the plane */}
          <path
            d="M 2 15 Q 3 14.5 5 13 L 45 2 Q 46 1.5 46.5 2.5 Q 47 3.5 46 4 L 25 23 L 20 28"
            stroke="#4A90E2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#E3F2FD"
            style={{
              filter: 'drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.1))',
            }}
          />

          {/* Top wing */}
          <path
            d="M 20 10 Q 22 9.5 24 10 L 38 5 Q 39 4.8 38.5 6 L 24 15 Q 22 14 20 14 Z"
            stroke="#5BA3F5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#BBDEFB"
          />

          {/* Bottom wing */}
          <path
            d="M 18 16 Q 19 15.5 20 16 L 35 24 Q 36 24.5 35 25 L 20 21 Q 18.5 20 18 18 Z"
            stroke="#5BA3F5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#BBDEFB"
          />

          {/* Center fold line */}
          <path
            d="M 5 13 L 25 23"
            stroke="#2979FF"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
            strokeDasharray="1,2"
          />

          {/* Tail */}
          <path
            d="M 2 15 Q 1 16 2 17 L 8 18 Q 9 17.5 8 16 Z"
            stroke="#4A90E2"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#90CAF9"
          />

          {/* Motion lines for effect */}
          <path
            d="M 0 12 Q -2 12.5 -3 13"
            stroke="#B0BEC5"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M 0 18 Q -2 18.5 -4 19"
            stroke="#B0BEC5"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>
      </motion.svg>
    </motion.div>
  );
};
