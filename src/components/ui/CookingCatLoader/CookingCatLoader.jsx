export default function CookingCatLoader({ message = 'Mèo đang nấu...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 animate-fade-in space-y-4">
      {/* Cat animation container */}
      <div className="relative w-24 h-24">
        {/* Pot */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-5xl">
          🍲
        </div>
        
        {/* Magic sparkles coming from pot */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-in text-2xl" style={{ animationDelay: '0ms' }}>✨</div>
        <div className="absolute bottom-12 left-4 animate-bounce-in text-xl" style={{ animationDelay: '200ms' }}>⭐</div>
        <div className="absolute bottom-12 right-4 animate-bounce-in text-xl" style={{ animationDelay: '400ms' }}>🌟</div>
        
        {/* Bouncing Cat chef hat */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl animate-bounce z-10">
          👩‍🍳
        </div>
        
        {/* Spinning Cat face */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-4xl animate-pulse-soft z-0">
          🐱
        </div>
      </div>
      
      {/* Loading text with animated dots */}
      <div className="text-primary-600 font-bold text-lg flex items-center group">
        <span>{message}</span>
        <span className="inline-flex w-4 ml-1">
          <span className="animate-[bounce_1s_infinite_0ms]">.</span>
          <span className="animate-[bounce_1s_infinite_200ms]">.</span>
          <span className="animate-[bounce_1s_infinite_400ms]">.</span>
        </span>
      </div>
      <p className="text-sm text-surface-500 text-center max-w-xs">
        Đợi xíu nha! Boss đang lựa công thức ngon nhất chho bạn meo meo~
      </p>
    </div>
  )
}
