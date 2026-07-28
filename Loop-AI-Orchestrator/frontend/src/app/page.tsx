"use client";

import { useState, useEffect } from "react";

const AI_MODELS = [
  "Gemini 1.5 Pro",
  "Gemini Ultra",
  "Claude 3.5 Sonnet",
  "Claude 3 Opus",
  "GPT-4o",
  "GPT-4 Turbo",
  "Llama 3 (70B)",
  "Mistral Large"
];

type NodeData = {
  id: string;
  type: "USER_INPUT" | "LLM_PROCESS";
  model?: string;
  prompt: string;
  result?: string;
  tokens?: number;
  latency_ms?: number;
};

type ExecutionMetrics = {
  total_execution_time?: string;
  total_tokens?: number;
  nodes_processed?: number;
};

export default function Home() {
  const [nodes, setNodes] = useState<NodeData[]>([
    { 
      id: "node-1", 
      type: "USER_INPUT", 
      prompt: "Draft an intelligent automated workflow for a multi-model AI pipeline that processes complex prompt chains." 
    },
    { 
      id: "node-2", 
      type: "LLM_PROCESS", 
      model: "Gemini 1.5 Pro", 
      prompt: "Analyze the base prompt and extract key structured action items." 
    },
    { 
      id: "node-3", 
      type: "LLM_PROCESS", 
      model: "Claude 3.5 Sonnet", 
      prompt: "Refine the extracted action items into an articulate technical execution summary." 
    }
  ]);

  const [isRunning, setIsRunning] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [engineStatus, setEngineStatus] = useState<"connecting" | "online" | "offline">("connecting");
  const [metrics, setMetrics] = useState<ExecutionMetrics | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Health check to verify FastAPI engine status on load
  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      const res = await fetch("/api/health");
      if (res.ok) {
        setEngineStatus("online");
        setErrorMessage(null);
      } else {
        setEngineStatus("offline");
      }
    } catch {
      setEngineStatus("offline");
    }
  };

  const addNode = () => {
    setNodes([
      ...nodes,
      { id: `node-${Date.now()}`, type: "LLM_PROCESS", model: "GPT-4o", prompt: "" }
    ]);
  };

  const removeNode = (id: string) => {
    if (nodes.length <= 1) return;
    setNodes(nodes.filter(n => n.id !== id));
  };

  const updateNode = (id: string, field: string, value: string) => {
    setNodes(nodes.map(n => n.id === id ? { ...n, [field]: value } : n));
  };

  const runLoop = async () => {
    setIsRunning(true);
    setErrorMessage(null);
    setMetrics(null);

    // Extract user input prompt
    const userInputNode = nodes.find(n => n.type === "USER_INPUT");
    const llmNodes = nodes.filter(n => n.type === "LLM_PROCESS");

    // Clear previous results
    setNodes(currentNodes => currentNodes.map(n => ({ ...n, result: undefined, tokens: undefined, latency_ms: undefined })));

    try {
      // Simulate real-time active node processing indicators
      for (const node of llmNodes) {
        setActiveNodeId(node.id);
        await new Promise(r => setTimeout(r, 600));
      }

      const response = await fetch("/api/execute-loop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          initial_context: userInputNode?.prompt || "",
          nodes: llmNodes
        })
      });

      if (!response.ok) {
        throw new Error(`Execution error: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.status === "success") {
        setNodes(currentNodes => currentNodes.map(node => {
          const resultObj = data.results.find((r: any) => r.id === node.id);
          if (resultObj) {
            return { 
              ...node, 
              result: resultObj.result,
              tokens: resultObj.tokens,
              latency_ms: resultObj.latency_ms
            };
          }
          return node;
        }));

        if (data.metrics) {
          setMetrics(data.metrics);
        }
      }
    } catch (error: any) {
      console.error("Failed to execute loop:", error);
      setErrorMessage("Could not reach backend engine. Ensure FastAPI server is running.");
      setEngineStatus("offline");
    } finally {
      setIsRunning(false);
      setActiveNodeId(null);
    }
  };

  return (
    <div style={{ padding: "40px 24px", maxWidth: "1200px", margin: "0 auto", color: "var(--on-background)" }}>
      
      {/* App Header */}
      <header style={{ 
        marginBottom: "48px", 
        borderBottom: "3px solid #000", 
        paddingBottom: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 style={{ fontSize: "44px", fontWeight: "900", letterSpacing: "-0.03em" }}>Loop.AI</h1>
            <span className="mono" style={{ 
              backgroundColor: "var(--primary-container)", 
              color: "#000", 
              padding: "4px 10px", 
              borderRadius: "var(--radius-sm)", 
              fontSize: "12px",
              fontWeight: "bold"
            }}>v1.2 MONOREPO</span>
          </div>
          <p className="mono" style={{ color: "var(--outline)", marginTop: "6px", fontSize: "14px" }}>
            MULTI-MODEL LLM WORKFLOW ORCHESTRATOR
          </p>
        </div>

        {/* Engine Status Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={checkHealth}>
          <span style={{ 
            height: "10px", 
            width: "10px", 
            borderRadius: "50%", 
            backgroundColor: engineStatus === "online" ? "#ccf200" : engineStatus === "connecting" ? "#eab308" : "#ef4444",
            boxShadow: engineStatus === "online" ? "0 0 10px #ccf200" : "none"
          }}></span>
          <span className="mono" style={{ fontSize: "12px", textTransform: "uppercase", color: "var(--on-surface-variant)" }}>
            Engine: {engineStatus}
          </span>
        </div>
      </header>

      {/* Error Alert Notification Banner */}
      {errorMessage && (
        <div style={{
          backgroundColor: "#3b0764",
          border: "2px solid #a855f7",
          padding: "16px 20px",
          borderRadius: "var(--radius-md)",
          marginBottom: "32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <p style={{ color: "#f3e8ff", fontWeight: "600" }}>⚠️ {errorMessage}</p>
          <button className="btn btn-secondary" style={{ padding: "4px 12px", fontSize: "12px" }} onClick={runLoop}>Retry</button>
        </div>
      )}

      {/* Main Grid Layout */}
      <main style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "48px" }}>
        
        {/* Left Column: Interactive Chain Nodes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
          
          {nodes.map((node, index) => {
            const isActive = activeNodeId === node.id;

            return (
              <div key={node.id} style={{ position: "relative" }}>
                
                {/* Visual Node Connector Line */}
                {index < nodes.length - 1 && (
                  <div style={{ 
                    position: "absolute", 
                    left: "32px", 
                    top: "100%", 
                    height: "36px", 
                    width: "4px", 
                    backgroundColor: isActive ? "var(--primary-container)" : "#353535",
                    transition: "background-color 0.3s ease",
                    zIndex: 0 
                  }}></div>
                )}

                <div 
                  className="card neo-border" 
                  style={{ 
                    position: "relative", 
                    zIndex: 1,
                    borderColor: isActive ? "var(--primary-container)" : "#000",
                    boxShadow: isActive ? "0 0 16px rgba(204,242,0,0.3)" : "none",
                    transition: "all 0.3s ease"
                  }}
                >
                  {/* Node Header Bar */}
                  <div style={{ 
                    backgroundColor: node.type === "USER_INPUT" ? "var(--primary-container)" : "var(--secondary-container)", 
                    margin: "-24px -24px 20px -24px", 
                    padding: "12px 20px", 
                    borderBottom: "2px solid #000", 
                    borderTopLeftRadius: "var(--radius-md)", 
                    borderTopRightRadius: "var(--radius-md)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <span className="mono" style={{ color: node.type === "USER_INPUT" ? "#000" : "#fff", fontWeight: "bold", fontSize: "13px" }}>
                      {node.type === "USER_INPUT" ? "⚡ INITIAL CONTEXT NODE" : `🤖 NODE ${index}: ${node.model}`}
                    </span>
                    {node.type !== "USER_INPUT" && (
                      <button 
                        onClick={() => removeNode(node.id)} 
                        style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", fontWeight: "bold", fontSize: "14px" }}
                        title="Remove Node"
                      >✕</button>
                    )}
                  </div>

                  {/* Node Body */}
                  {node.type === "USER_INPUT" ? (
                    <>
                      <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>Base System Prompt</h3>
                      <p style={{ fontSize: "13px", marginBottom: "16px", color: "var(--outline)" }}>
                        Define the initial context or payload passed to the first AI processor node.
                      </p>
                      <textarea 
                        className="input" 
                        placeholder="Enter base prompt context..." 
                        style={{ width: "100%", minHeight: "90px", resize: "vertical" }}
                        value={node.prompt}
                        onChange={(e) => updateNode(node.id, "prompt", e.target.value)}
                      />
                    </>
                  ) : (
                    <>
                      <div style={{ marginBottom: "16px" }}>
                        <label className="mono" style={{ fontSize: "11px", display: "block", marginBottom: "6px", color: "var(--outline)" }}>
                          SELECT TARGET LLM MODEL:
                        </label>
                        <select 
                          className="input mono" 
                          style={{ width: "100%", cursor: "pointer", fontSize: "13px" }}
                          value={node.model}
                          onChange={(e) => updateNode(node.id, "model", e.target.value)}
                        >
                          {AI_MODELS.map(m => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>

                      <textarea 
                        className="input" 
                        placeholder="Enter prompt instructions for this execution step..." 
                        style={{ width: "100%", minHeight: "80px", marginBottom: "16px", resize: "vertical", fontSize: "14px" }}
                        value={node.prompt}
                        onChange={(e) => updateNode(node.id, "prompt", e.target.value)}
                      />
                      
                      {/* Node Execution Result Output */}
                      {node.result && (
                        <div style={{ 
                          marginTop: "16px", 
                          padding: "16px", 
                          backgroundColor: "var(--surface-container-low)", 
                          border: "2px dashed var(--primary-container)", 
                          borderRadius: "var(--radius-sm)" 
                        }}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                            <h4 style={{ color: "var(--primary-container)", fontSize: "12px" }} className="mono">EXECUTION OUTPUT</h4>
                            {node.latency_ms && (
                              <span className="mono" style={{ fontSize: "11px", color: "var(--outline)" }}>
                                ⏱️ {node.latency_ms}ms | 📊 {node.tokens} tokens
                              </span>
                            )}
                          </div>
                          <pre style={{ 
                            whiteSpace: "pre-wrap", 
                            fontFamily: "var(--font-mono), monospace", 
                            fontSize: "13px", 
                            color: "var(--on-surface)" 
                          }}>{node.result}</pre>
                        </div>
                      )}
                    </>
                  )}

                </div>
              </div>
            );
          })}

          {/* Add LLM Node Button */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: "12px" }}>
             <button 
               onClick={addNode} 
               className="btn btn-secondary mono" 
               style={{ borderRadius: "var(--radius-full)", padding: "10px 28px", fontSize: "13px" }}
             >
               + ADD NEXT LLM STEP
             </button>
          </div>

        </div>

        {/* Right Column: Execution Panel & Real-Time Metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", position: "sticky", top: "40px", alignSelf: "start" }}>
          
          <div className="card neo-border">
            <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>Execution Control</h3>
            <p style={{ marginBottom: "20px", color: "var(--outline)", fontSize: "14px" }}>
              Sequentially chain {nodes.filter(n => n.type === "LLM_PROCESS").length} LLM nodes with context passing.
            </p>

            <button 
              className="btn btn-primary" 
              style={{ 
                width: "100%", 
                padding: "16px", 
                fontSize: "16px", 
                opacity: isRunning ? 0.7 : 1, 
                cursor: isRunning ? "not-allowed" : "pointer" 
              }} 
              onClick={runLoop}
              disabled={isRunning || engineStatus === "offline"}
            >
              {isRunning ? "⚡ RUNNING PIPELINE..." : "▶ RUN LOOP WORKFLOW"}
            </button>
          </div>

          {/* Real-Time Metrics Summary Card */}
          {metrics && (
            <div className="card neo-border" style={{ backgroundColor: "var(--surface-container-high)" }}>
              <h4 className="mono" style={{ color: "var(--primary-container)", fontSize: "13px", marginBottom: "12px" }}>
                📊 PIPELINE METRICS
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }} className="mono">
                <div style={{ backgroundColor: "var(--surface-container-lowest)", padding: "12px", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "11px", color: "var(--outline)" }}>TOTAL LATENCY</div>
                  <div style={{ fontSize: "18px", fontWeight: "bold", color: "#fff" }}>{metrics.total_execution_time}</div>
                </div>
                <div style={{ backgroundColor: "var(--surface-container-lowest)", padding: "12px", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "11px", color: "var(--outline)" }}>TOKENS PROCESSED</div>
                  <div style={{ fontSize: "18px", fontWeight: "bold", color: "var(--primary-container)" }}>{metrics.total_tokens}</div>
                </div>
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
