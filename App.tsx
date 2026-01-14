
import React, { useState } from 'react';
import { Terminal as TerminalIcon, ListMusic, FileText, Settings, Cpu } from 'lucide-react';
import PlaylistConverter from './components/PlaylistConverter';
import SubtitleMerger from './components/SubtitleMerger';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'playlist' | 'subtitle'>('playlist');

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col gap-6 max-w-6xl mx-auto relative z-10">
      {/* Header */}
      <header className="pixel-border p-4 flex flex-col md:flex-row justify-between items-center gap-4 bg-black/80">
        <div className="flex items-center gap-3">
          <div className="bg-green-500/20 p-2 border border-green-500">
            <Cpu className="w-8 h-8 text-glow" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tighter text-glow uppercase">Retro-Tech Command Center</h1>
            <p className="text-sm opacity-70 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 animate-pulse rounded-full"></span>
              SYSTEM STATUS: ONLINE | USER: OPERATOR_01
            </p>
          </div>
        </div>
        
        <nav className="flex gap-2">
          <button 
            onClick={() => setActiveTab('playlist')}
            className={`px-4 py-2 flex items-center gap-2 transition-all ${activeTab === 'playlist' ? 'bg-green-500 text-black font-bold' : 'border border-green-500 hover:bg-green-500/10'}`}
          >
            <ListMusic className="w-4 h-4" />
            PLAYLIST_CONVERT
          </button>
          <button 
            onClick={() => setActiveTab('subtitle')}
            className={`px-4 py-2 flex items-center gap-2 transition-all ${activeTab === 'subtitle' ? 'bg-green-500 text-black font-bold' : 'border border-green-500 hover:bg-green-500/10'}`}
          >
            <FileText className="w-4 h-4" />
            SUB_TIMELINE_MERGE
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col gap-6">
        <div className="flex-grow bg-black/40 pixel-border p-6 backdrop-blur-sm relative overflow-hidden">
          {/* Subtle background text */}
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none select-none text-xs leading-tight font-mono whitespace-pre">
            {`0x48 0x65 0x6c 0x6c 0x6f 0x20 0x57 0x6f 0x72 0x6c 0x64\nSYSTEM_BOOT_SEQUENCE_OK\nMEMORY_DUMP_00239\nLOADING_MODULES...`}
          </div>

          <div className="relative z-10 h-full">
            {activeTab === 'playlist' ? <PlaylistConverter /> : <SubtitleMerger />}
          </div>
        </div>
      </main>

      {/* Footer / Terminal Output */}
      <footer className="pixel-border p-2 text-xs font-mono bg-black/80 flex justify-between items-center opacity-60">
        <div className="flex gap-4">
          <span>PORT: 8080</span>
          <span>BAUD: 9600</span>
          <span>PROTOCOL: VT100</span>
        </div>
        <div>
          DESIGNED FOR OPERATOR USE ONLY. (C) 1984 RETRO-TOOLS INC.
        </div>
      </footer>
    </div>
  );
};

export default App;
