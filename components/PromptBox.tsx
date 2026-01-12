import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface PromptBoxProps {
  label: string;
  content: string;
}

const PromptBox: React.FC<PromptBoxProps> = ({ label, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group my-8"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-accent-hover rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      <div className="relative bg-code-bg border border-border rounded-lg overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center bg-gray-900/50 px-4 py-2 border-b border-border">
          <span className="text-xs font-bold text-accent tracking-wider uppercase bg-accent/10 px-2 py-1 rounded">{label}</span>
          <button 
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>
        </div>
        <div className="p-5 overflow-x-auto">
          <pre className="text-sm font-mono text-gray-200 leading-relaxed whitespace-pre-wrap">{content.trim()}</pre>
        </div>
      </div>
    </motion.div>
  );
};

export default PromptBox;
