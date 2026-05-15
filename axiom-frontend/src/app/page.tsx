"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Activity, Database, ShieldAlert, Cpu, Network } from 'lucide-react';
import axios from 'axios';

export default function AxiomDashboard() {
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [agentState, setAgentState] = useState<string | null>(null);
  const [response, setResponse] = useState<any>(null);

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsProcessing(true);
    setAgentState('Query Planner routing intent...');
    setResponse(null);

    try {
      // Simulate LangGraph delay steps
      setTimeout(() => setAgentState('Hybrid Retrieval via Qdrant...'), 800);
      setTimeout(() => setAgentState('ColBERT Contextual Reranking...'), 1600);
      setTimeout(() => setAgentState('Synthesizing & Hallucination Check...'), 2400);

      const res = await axios.post('http://localhost:8000/api/v1/retrieval/query', {
        query
      });

      setTimeout(() => {
        setResponse(res.data);
        setIsProcessing(false);
        setAgentState(null);
      }, 3200);

    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      setAgentState('Error occurred during execution.');
    }
  };

  return (
    <div className="min-h-screen p-8 text-white">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-blue-500 glow-text" />
          <h1 className="text-3xl font-bold tracking-widest glow-text">Axiom Platform</h1>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-sm text-green-400">
            <Activity className="w-4 h-4" /> System Online
          </div>
          <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-2 text-sm text-blue-400">
            <ShieldAlert className="w-4 h-4" /> Zero-Trust Active
          </div>
        </div>
      </header>

      <main className="grid grid-cols-12 gap-8">
        {/* Left Column - Query Interface */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-gray-400" />
              Autonomous Retrieval Engine
            </h2>
            <form onSubmit={handleQuery} className="relative">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter enterprise knowledge query..."
                className="w-full bg-black/40 border border-gray-800 rounded-xl py-4 px-6 text-lg focus:outline-none focus:border-blue-500 transition-colors"
                disabled={isProcessing}
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 px-6 rounded-lg font-medium transition-colors"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Execute'}
              </button>
            </form>

            {agentState && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 rounded-xl border border-blue-900/30 bg-blue-900/10 text-blue-300 font-mono text-sm flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                {agentState}
              </motion.div>
            )}

            {response && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-6 glass-panel rounded-xl"
              >
                <h3 className="text-lg font-medium text-gray-300 mb-2">Synthesis:</h3>
                <p className="text-xl leading-relaxed">{response.answer}</p>
                <div className="mt-6 flex gap-4 text-sm font-mono">
                  <span className="text-green-400 border border-green-900/50 bg-green-900/20 px-3 py-1 rounded-full">
                    Confidence: {(response.confidence_score * 100).toFixed(1)}%
                  </span>
                  <span className="text-gray-400 border border-gray-800 bg-gray-900/50 px-3 py-1 rounded-full">
                    Trace ID: {response.trace_id.split('-')[0]}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Column - System Metrics */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Network className="w-5 h-5 text-gray-400" />
              Graph Observability
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-black/40 border border-gray-800">
                <span className="text-gray-400">Vector Nodes</span>
                <span className="font-mono text-blue-400">12.4M</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-black/40 border border-gray-800">
                <span className="text-gray-400">Embedding Model</span>
                <span className="font-mono text-purple-400">text-embedding-3</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-black/40 border border-gray-800">
                <span className="text-gray-400">Avg Latency (p99)</span>
                <span className="font-mono text-green-400">324ms</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-gray-400" />
              Infrastructure
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-gray-300">Qdrant Vector DB</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-gray-300">Redis Memory</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-gray-300">PostgreSQL Metadata</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
