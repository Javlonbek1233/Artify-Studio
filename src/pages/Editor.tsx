import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { 
  Square, 
  Circle, 
  Type, 
  MousePointer2, 
  Eraser, 
  Trash2, 
  Download, 
  Save, 
  Layers as LayersIcon,
  Plus,
  Sparkles,
  Palette,
  Undo2,
  Redo2,
  Image as ImageIcon,
  Pencil,
  Minimize2,
  Maximize2,
  ArrowRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { getSmartPalette } from "../lib/gemini";

export default function Editor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [activeTool, setActiveTool] = useState("select");
  const [color, setColor] = useState("#6366f1");
  const [layers, setLayers] = useState<any[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [brushSize, setBrushSize] = useState(5);

  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: window.innerWidth - 320,
      height: window.innerHeight - 80,
      backgroundColor: "transparent",
      isDrawingMode: false,
    });

    setCanvas(fabricCanvas);

    const updateLayers = () => {
      setLayers([...fabricCanvas.getObjects()].reverse());
    };

    fabricCanvas.on("object:added", updateLayers);
    fabricCanvas.on("object:removed", updateLayers);
    fabricCanvas.on("object:modified", updateLayers);

    const handleResize = () => {
      fabricCanvas.setDimensions({
        width: window.innerWidth - 320,
        height: window.innerHeight - 80,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      fabricCanvas.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!canvas) return;
    canvas.isDrawingMode = activeTool === "pencil";
    if (canvas.isDrawingMode) {
      canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
      canvas.freeDrawingBrush.color = color;
      canvas.freeDrawingBrush.width = brushSize;
    }
  }, [activeTool, canvas, color, brushSize]);

  const addRect = () => {
    if (!canvas) return;
    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      fill: color,
      width: 100,
      height: 100,
      rx: 10,
      ry: 10,
    });
    canvas.add(rect);
    canvas.setActiveObject(rect);
    setActiveTool("select");
  };

  const addCircle = () => {
    if (!canvas) return;
    const circle = new fabric.Circle({
      left: 100,
      top: 100,
      fill: color,
      radius: 50,
    });
    canvas.add(circle);
    canvas.setActiveObject(circle);
    setActiveTool("select");
  };

  const addText = () => {
    if (!canvas) return;
    const text = new fabric.IText("Double click to edit", {
      left: 100,
      top: 100,
      fontFamily: "Inter",
      fill: color,
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    setActiveTool("select");
  };

  const removeActive = () => {
    if (!canvas) return;
    const active = canvas.getActiveObjects();
    canvas.remove(...active);
    canvas.discardActiveObject();
    canvas.renderAll();
  };

  const handleAiPalette = async () => {
    setAiLoading(true);
    const result = await getSmartPalette("A futuristic neon cyberpunk cityscape at night");
    if (result && result.length > 0) {
      setColor(result[0]);
    }
    setAiLoading(false);
  };

  return (
    <div className="fixed inset-0 pt-16 flex bg-[#030303] select-none">
      {/* Left Toolbar */}
      <div className="w-20 glass-dark border-r border-white/5 flex flex-col items-center py-6 gap-6 z-20">
        <ToolButton 
          active={activeTool === "select"} 
          onClick={() => setActiveTool("select")}
          icon={<MousePointer2 size={24} />} 
          label="Cursor" 
        />
        <ToolButton 
          active={activeTool === "pencil"} 
          onClick={() => setActiveTool("pencil")}
          icon={<Pencil size={20} />} 
          label="Sketch" 
        />
        <div className="w-8 h-[1px] bg-white/10" />
        <ToolButton onClick={addRect} icon={<Square size={20} />} label="Rect" />
        <ToolButton onClick={addCircle} icon={<Circle size={20} />} label="Circle" />
        <ToolButton onClick={addText} icon={<Type size={20} />} label="Text" />
        <div className="w-8 h-[1px] bg-white/10" />
        <div 
          className="w-10 h-10 rounded-xl border-2 border-white/20 cursor-pointer overflow-hidden transition-transform active:scale-90"
          style={{ backgroundColor: color }}
        >
          <input 
            type="color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)}
            className="opacity-0 w-full h-full cursor-pointer" 
          />
        </div>
        <ToolButton onClick={removeActive} icon={<Trash2 size={20} />} label="Delete" className="text-red-400 hover:bg-red-500/10" />
      </div>

      {/* Main Content */}
      <div className="flex-1 relative overflow-hidden flex flex-col">
        {/* Top Control Bar */}
        <div className="h-14 glass-dark border-b border-white/5 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4 text-white/50">
            <button className="hover:text-white transition-colors" title="Undo"><Undo2 size={18} /></button>
            <button className="hover:text-white transition-colors" title="Redo"><Redo2 size={18} /></button>
            <div className="w-[1px] h-4 bg-white/10 mx-2" />
            <span className="text-[10px] uppercase tracking-widest font-black text-indigo-500/80">Artify Engine v1.0</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleAiPalette}
              disabled={aiLoading}
              className="flex items-center gap-2 bg-indigo-600/10 text-indigo-400 px-4 py-1.5 rounded-lg text-sm font-bold border border-indigo-500/20 hover:bg-indigo-600/20 transition-all disabled:opacity-50"
            >
              <Sparkles size={16} className={aiLoading ? "animate-spin" : ""} />
              AI Palette
            </button>
            <button 
              className="flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-neutral-200 transition-colors"
              onClick={() => {
                const dataURL = canvas?.toDataURL();
                const link = document.createElement("a");
                link.download = "masterpiece.png";
                link.href = dataURL || "";
                link.click();
              }}
            >
              <Download size={16} />
              Export
            </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 canvas-container flex items-center justify-center p-8 overflow-auto">
          <div className="bg-zinc-900 shadow-[0_0_100px_rgba(0,0,0,0.8)] rounded-sm overflow-hidden ring-1 ring-white/10 relative">
            <canvas ref={canvasRef} />
            {activeTool === "pencil" && (
              <div className="absolute bottom-4 left-4 glass px-4 py-2 rounded-xl flex items-center gap-4 text-xs font-bold border-white/10">
                <span className="text-white/40 uppercase tracking-widest">Brush Size</span>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={brushSize} 
                  onChange={(e) => setBrushSize(parseInt(e.target.value))}
                  className="w-32 accent-indigo-500"
                />
                <span className="w-8 text-indigo-400">{brushSize}px</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Layers & AI */}
      <div className="w-80 glass-dark border-l border-white/5 flex flex-col z-20 shadow-2xl">
        <div className="p-4 border-b border-white/5 bg-white/2">
          <h2 className="text-xs uppercase tracking-widest font-bold text-white/40 flex items-center gap-2">
            <LayersIcon size={14} /> Elements
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <AnimatePresence>
            {layers.length === 0 && (
              <div className="text-center py-20 text-white/20 italic text-sm">
                Canvas is empty. <br /> Initialize your vision.
              </div>
            )}
            {layers.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onMouseEnter={() => {
                   canvas?.setActiveObject(obj);
                   canvas?.renderAll();
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 mb-2 border border-transparent hover:border-indigo-500/30 group transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white/60">
                    {obj.type === "rect" && <Square size={14} />}
                    {obj.type === "circle" && <Circle size={14} />}
                    {obj.type === "i-text" && <Type size={14} />}
                    {obj.type === "path" && <Pencil size={14} />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white/80 capitalize">{obj.type}</p>
                    <p className="text-[10px] text-white/30 font-mono">ID_{Math.floor(Math.random()*1000)}</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    canvas?.remove(obj);
                    canvas?.renderAll();
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:bg-red-400/10 rounded-md transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-6 bg-gradient-to-t from-indigo-900/10 to-transparent border-t border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold flex items-center gap-2 text-indigo-400 uppercase tracking-widest">
              <Sparkles size={16} /> AI Forge
            </h2>
          </div>
          <div className="space-y-3">
            <AiToolItem title="Neural Art Gen" icon={<ImageIcon size={14} />} />
            <AiToolItem title="Sketch Enhancer" icon={<Pencil size={14} />} />
            <AiToolItem title="Bg Synthesizer" icon={<Minimize2 size={14} />} />
            <AiToolItem title="Style Transfer" icon={<Palette size={14} />} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon, label, onClick, active, className }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-12 h-12 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all group relative",
        active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/40 scale-110" : "text-white/40 hover:bg-white/5 hover:text-white",
        className
      )}
    >
      {icon}
      <span className={cn("text-[8px] font-black uppercase tracking-tighter transition-all absolute -bottom-5", active ? "opacity-100" : "opacity-0 group-hover:opacity-100")}>
        {label}
      </span>
    </button>
  );
}

function AiToolItem({ title, icon }: any) {
  return (
    <button className="w-full py-3 px-4 glass border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:border-indigo-500/50 transition-all text-left flex items-center justify-between group">
      <span className="flex items-center gap-3">
        <span className="text-indigo-400">{icon}</span>
        {title}
      </span>
      <ArrowRight size={14} className="text-white/20 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
    </button>
  );
}
