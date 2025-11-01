import { Plane } from "lucide-react";

const FlyingPlane = () => {
  return (
    <div className="w-full flex justify-center py-4">
      <div className="relative">
        <Plane
          className="w-12 h-12 text-blue-400 animate-bounce"
          style={{
            transform: 'rotate(-45deg)',
            animation: 'fly 3s ease-in-out infinite'
          }}
        />
      </div>
      <style>{`
        @keyframes fly {
          0%, 100% {
            transform: rotate(-45deg) translateY(0px);
          }
          50% {
            transform: rotate(-45deg) translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default FlyingPlane;
