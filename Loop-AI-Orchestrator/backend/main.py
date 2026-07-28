from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import time

app = FastAPI(title="Loop AI Engine")

# Allow requests from Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "online", "engine": "Loop.AI FastAPI v1.2"}

@app.post("/api/execute-loop")
async def execute_loop(request: Request):
    data = await request.json()
    initial_context = data.get("initial_context", "Base Context")
    nodes = data.get("nodes", [])
    
    results = []
    current_context = initial_context if initial_context.strip() else "System Prompt: Analyze user request."
    total_tokens = 0
    start_time = time.time()
    
    for i, node in enumerate(nodes):
        model_name = node.get("model", "Gemini 1.5 Pro")
        instruction = node.get("prompt", "").strip()
        node_id = node.get("id", f"node-{i}")
        
        # Simulate realistic model delay based on complexity
        delay = 1.2
        if any(keyword in model_name.lower() for keyword in ["pro", "4o", "opus", "ultra"]):
            delay = 1.8
            
        await asyncio.sleep(delay)
        
        # Generate intelligent simulated LLM response based on model persona and chained context
        if "gpt-4" in model_name.lower():
            response_text = f"✨ [GPT-4o Reasoning Engine]\nProcessed instruction: '{instruction if instruction else 'Analyze & Synthesize'}'\n\nContext Evaluation:\n→ {current_context[:120]}...\n\nOutput: Successfully optimized logic structure with high reasoning precision."
        elif "claude" in model_name.lower():
            response_text = f"🎨 [Claude 3.5 Sonnet Creative Synthesis]\nRefined direction: '{instruction if instruction else 'Enhance Tone & Style'}'\n\nSynthesized Output:\n\"{current_context[:100]}... Refined with articulate clarity and human-centric tone.\""
        elif "gemini" in model_name.lower():
            response_text = f"⚡ [Gemini 1.5 Pro Multi-Modal Engine]\nApplied task: '{instruction if instruction else 'Structure & Summarize'}'\n\nStructured Breakdown:\n- Primary Focus: Context extraction complete.\n- Result: {current_context[:110]}..."
        else:
            response_text = f"🤖 [{model_name}]\nExecuted step instruction: '{instruction if instruction else 'Execute Workflow'}'\n\nPipeline Output:\nProcessed previous context seamlessly into next execution stage."
        
        # Pass current output as context for the next node in the loop chain!
        current_context = response_text
        tokens_used = len(response_text.split()) * 4 + 120
        total_tokens += tokens_used
        
        results.append({
            "id": node_id,
            "model": model_name,
            "result": response_text,
            "tokens": tokens_used,
            "latency_ms": int(delay * 1000)
        })
        
    execution_time = round(time.time() - start_time, 2)
    
    return {
        "status": "success", 
        "results": results,
        "metrics": {
            "total_execution_time": f"{execution_time}s",
            "total_tokens": total_tokens,
            "nodes_processed": len(nodes)
        }
    }

