
import React, { useState } from 'react';
import { Trash2, Copy, ArrowRight, CaseSensitive, CaseLower, CaseUpper } from 'lucide-react';

const PlaylistConverter: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const generateSingleLine = () => {
    // Trim each line, remove empty lines, join with spaces
    const lines = input.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    setOutput(lines.join(' '));
  };

  const toUpperCase = () => {
    setOutput(output.toUpperCase());
  };

  const toLowerCase = () => {
    setOutput(output.toLowerCase());
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    alert('DATA_COPIED_TO_CLIPBOARD');
  };

  const clear = () => {
    setInput('');
    setOutput('');
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
        {/* Input section */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500"></span> Raw_Playlist_Input
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="[Paste your playlist here...]"
            className="flex-grow w-full bg-black border border-green-500/50 p-4 text-green-400 font-mono focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 placeholder:opacity-30"
          />
          <div className="flex gap-2">
            <button 
              onClick={generateSingleLine}
              className="flex-grow bg-green-500/20 hover:bg-green-500/30 border border-green-500 py-2 px-4 flex items-center justify-center gap-2 font-bold uppercase tracking-tighter"
            >
              <ArrowRight className="w-4 h-4" /> EXECUTE_REFORMAT
            </button>
            <button 
              onClick={clear}
              className="border border-red-500/50 hover:bg-red-500/10 text-red-500 py-2 px-4 flex items-center justify-center"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Output section */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500"></span> Processed_Output
          </label>
          <div className="flex-grow relative border border-green-500/50 bg-black overflow-hidden flex flex-col">
            <textarea
              readOnly
              value={output}
              className="flex-grow w-full bg-transparent p-4 text-green-300 font-mono focus:outline-none resize-none"
              placeholder="[Generated output will appear here]"
            />
            
            {/* Action Bar */}
            <div className="flex border-t border-green-500/50 bg-green-500/5">
              <button 
                onClick={toUpperCase}
                className="flex-1 py-2 hover:bg-green-500/20 border-r border-green-500/50 flex items-center justify-center gap-2 text-xs font-bold"
              >
                <CaseUpper className="w-3 h-3" /> ALL_CAPS
              </button>
              <button 
                onClick={toLowerCase}
                className="flex-1 py-2 hover:bg-green-500/20 border-r border-green-500/50 flex items-center justify-center gap-2 text-xs font-bold"
              >
                <CaseLower className="w-3 h-3" /> lowercase
              </button>
              <button 
                onClick={copyToClipboard}
                disabled={!output}
                className={`flex-1 py-2 flex items-center justify-center gap-2 text-xs font-bold transition-all ${!output ? 'opacity-30' : 'hover:bg-green-500 text-black'}`}
              >
                <Copy className="w-3 h-3" /> COPY_TEXT
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-500/10 border-l-4 border-green-500 p-3 text-sm italic">
        "Note: This tool removes line breaks and joins all songs into a single continuous stream of text."
      </div>
    </div>
  );
};

export default PlaylistConverter;
