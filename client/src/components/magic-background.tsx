export default function MagicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute top-10 left-10 w-4 h-4 bg-sunrise-orange rounded-full animate-bounce-gentle opacity-60"></div>
      <div className="absolute top-32 right-20 w-3 h-3 bg-mint-green rounded-full animate-float opacity-50"></div>
      <div className="absolute bottom-40 left-1/4 w-5 h-5 bg-magic-purple-light rounded-full animate-pulse-slow opacity-40"></div>
      <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-sunrise-orange-light rounded-full animate-bounce-gentle opacity-70"></div>
      <div className="absolute top-1/2 left-10 w-3 h-3 bg-magic-purple rounded-full animate-float opacity-45" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-20 right-1/3 w-4 h-4 bg-mint-green-light rounded-full animate-bounce-gentle opacity-55" style={{animationDelay: '0.5s'}}></div>
    </div>
  );
}
