import { Cpu, Activity, Share2, Globe, ScanFace } from 'lucide-react'

export default function Overlay() {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-white select-none">
            {/* Header */}
            <div className="absolute top-0 w-full p-8 flex justify-between items-center opacity-70">
                <div className="flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                    <span className="font-mono text-xs tracking-widest">SYSTEM: ACTIVE</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="font-mono text-xs tracking-widest">V 1.0.4</span>
                </div>
            </div>

            {/* Main Title */}
            <div className="relative text-center mix-blend-overlay">
                <h1 className="
          text-7xl md:text-9xl font-black tracking-tighter 
          bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-200 to-gray-600
          drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]
        ">
                    NEURAL
                    <br />
                    CORE
                </h1>

                <div className="mt-8 flex items-center justify-center gap-4">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-400"></div>
                    <p className="font-mono text-cyan-400 text-sm tracking-[0.5em] uppercase glow-text">
                        Interactive Tracking
                    </p>
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-400"></div>
                </div>
            </div>

            {/* Footer Interface */}
            <div className="absolute bottom-0 w-full p-8 flex justify-between items-end text-gray-400">
                <div className="flex flex-col gap-1 font-mono text-[10px] tracking-wider">
                    <div className="flex items-center gap-2">
                        <Activity className="w-3 h-3 text-green-400" />
                        <span>RENDER_ENGINE // R3F_FIBER</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ScanFace className="w-3 h-3 text-purple-400" />
                        <span>TRACKING_MODE // PARALLAX_ENABLED</span>
                    </div>
                </div>

                <div className="flex gap-6 pointer-events-auto">
                    <Globe className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                    <Share2 className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                </div>
            </div>

            {/* Decorative corners */}
            <div className="absolute top-8 left-8 w-32 h-32 border-l border-t border-white/10 rounded-tl-3xl"></div>
            <div className="absolute top-8 right-8 w-32 h-32 border-r border-t border-white/10 rounded-tr-3xl"></div>
            <div className="absolute bottom-8 left-8 w-32 h-32 border-l border-b border-white/10 rounded-bl-3xl"></div>
            <div className="absolute bottom-8 right-8 w-32 h-32 border-r border-b border-white/10 rounded-br-3xl"></div>
        </div>
    )
}
