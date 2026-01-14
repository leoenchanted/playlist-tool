
import React, { useState } from 'react';
import { Layers, Copy, Zap, Trash2, HelpCircle } from 'lucide-react';

const SubtitleMerger: React.FC = () => {
  const [timelineInput, setTimelineInput] = useState('');
  const [playlistInput, setPlaylistInput] = useState('');
  const [mergedOutput, setMergedOutput] = useState('');

  const processMerge = () => {
    // 1. Extract timestamps from timelineInput
    // Regex matches HH:MM:SS:FF or HH:MM:SS at start of lines
    // We only want the first timestamp of each block (HH:MM:SS)
    const timestampRegex = /(\d{2}:\d{2}:\d{2}):\d{2}/g;
    const timestamps: string[] = [];
    let match;
    
    // We want the first timestamp in each sequence.
    // Let's refine the parsing: split by double newline blocks first.
    const blocks = timelineInput.split(/\n\s*\n/).filter(b => b.trim().length > 0);
    blocks.forEach(block => {
      const tsMatch = block.match(/(\d{2}:\d{2}:\d{2})/);
      if (tsMatch) {
        timestamps.push(tsMatch[1]);
      }
    });

    // 2. Extract song list from playlistInput
    const songs = playlistInput.split('\n').map(s => s.trim()).filter(s => s.length > 0);

    // 3. Merge based on index
    const result = timestamps.map((ts, index) => {
      const song = songs[index] || `[SONG_MISSING_${index + 1}]`;
      return `${ts} ${song}`;
    });

    setMergedOutput(result.join('\n'));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(mergedOutput);
    alert('MERGED_DATA_COPIED');
  };

  const clear = () => {
    setTimelineInput('');
    setPlaylistInput('');
    setMergedOutput('');
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
        {/* Timeline Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500"></span> Sub_Timeline_Data
          </label>
          <textarea
            value={timelineInput}
            onChange={(e) => setTimelineInput(e.target.value)}
            placeholder="00:00:02:00 - 00:04:25:02..."
            className="flex-grow bg-black border border-green-500/50 p-3 text-xs text-green-400 font-mono focus:border-green-500 focus:outline-none h-48 lg:h-auto"
          />
        </div>

        {/* Playlist Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500"></span> Full_Song_List
          </label>
          <textarea
            value={playlistInput}
            onChange={(e) => setPlaylistInput(e.target.value)}
            placeholder="1. Song Name - Artist..."
            className="flex-grow bg-black border border-green-500/50 p-3 text-xs text-green-400 font-mono focus:border-green-500 focus:outline-none h-48 lg:h-auto"
          />
        </div>

        {/* Merged Result */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500"></span> Final_Merged_Result
          </label>
          <div className="flex-grow relative border border-green-500/50 bg-black overflow-hidden flex flex-col h-48 lg:h-auto">
            <textarea
              readOnly
              value={mergedOutput}
              className="flex-grow w-full bg-transparent p-3 text-xs text-green-300 font-mono focus:outline-none resize-none"
              placeholder="[Merged result will be shown here]"
            />
            <div className="p-2 border-t border-green-500/50 bg-green-500/5 flex gap-2">
              <button 
                onClick={copyToClipboard}
                disabled={!mergedOutput}
                className={`flex-1 py-1 flex items-center justify-center gap-2 text-xs font-bold border border-green-500/50 transition-all ${!mergedOutput ? 'opacity-30' : 'hover:bg-green-500 hover:text-black'}`}
              >
                <Copy className="w-3 h-3" /> COPY
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-t border-green-500/30 pt-4 mt-2">
        <div className="flex items-center gap-4 text-xs opacity-50">
          <div className="flex items-center gap-1">
            <HelpCircle className="w-3 h-3" />
            <span>Expected Pattern: [Timestamp] [Line Item]</span>
          </div>
        </div>
        
        <div className="flex gap-2 w-full md:w-auto">
          <button 
            onClick={clear}
            className="px-6 py-2 border border-red-500 text-red-500 hover:bg-red-500/10 flex items-center gap-2 uppercase font-bold text-sm tracking-tighter"
          >
            <Trash2 className="w-4 h-4" /> RESET_BUFFER
          </button>
          <button 
            onClick={processMerge}
            className="flex-grow md:flex-none px-12 py-2 bg-green-500 text-black hover:bg-green-400 flex items-center justify-center gap-2 uppercase font-black text-sm tracking-tighter shadow-[0_0_15px_rgba(0,255,65,0.4)]"
          >
            <Zap className="w-4 h-4" /> INITIATE_MERGE
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubtitleMerger;
