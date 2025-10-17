import { useState } from "react";
import LiquidCrystalBackground from "@/components/ui/liquid-neon-shader";
import ControlPanel, { themes, ShaderParams } from "@/components/ControlPanel";
import ParticleTrails from "@/components/ParticleTrails";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Zap, Palette, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const defaultParams: ShaderParams = {
  speed: 0.6,
  radii: [0.25, 0.18, 0.3],
  smoothK: [0.2, 0.3],
  theme: "neonBlue",
  interactive: false,
  mindfulMode: false,
  particleTrails: true,
};

const Index = () => {
  const [params, setParams] = useState<ShaderParams>(defaultParams);
  const { toast } = useToast();

  const handleParamsChange = (newParams: Partial<ShaderParams>) => {
    setParams((prev) => ({ ...prev, ...newParams }));
  };

  const handleReset = () => {
    setParams(defaultParams);
    toast({ title: "Reset to defaults" });
  };

  const handleRandomize = () => {
    setParams({
      speed: Math.random() * 1.5 + 0.3,
      radii: [
        Math.random() * 0.3 + 0.15,
        Math.random() * 0.3 + 0.1,
        Math.random() * 0.3 + 0.15,
      ],
      smoothK: [Math.random() * 0.3 + 0.1, Math.random() * 0.3 + 0.15],
      theme: Object.keys(themes)[Math.floor(Math.random() * Object.keys(themes).length)],
      interactive: params.interactive,
      mindfulMode: false,
      particleTrails: params.particleTrails,
    });
    toast({ title: "Parameters randomized!" });
  };

  const handleScreenshot = () => {
    const canvas = document.querySelector("canvas");
    if (canvas) {
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `liquid-crystal-${Date.now()}.png`;
          a.click();
          URL.revokeObjectURL(url);
          toast({ title: "Screenshot saved!" });
        }
      });
    }
  };

  const currentTheme = themes[params.theme as keyof typeof themes];

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Liquid Crystal Shader Background */}
      <div className="absolute inset-0 z-0">
        <LiquidCrystalBackground
          speed={params.speed}
          radii={params.radii}
          smoothK={params.smoothK}
          colorShift={currentTheme.colorShift}
          interactive={params.interactive}
        />
        <ParticleTrails 
          enabled={params.particleTrails}
          interactive={params.interactive}
          colorHue={currentTheme.colorShift[0] * 60}
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col min-h-screen px-4 py-8 md:py-12">
        {/* Hero Section */}
        <section className="text-center space-y-6 animate-float py-12 md:py-20">
          <h1 className="text-5xl md:text-7xl font-bold neon-glow mb-6">
            Liquid Crystal
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto font-light leading-relaxed">
            Where light and emotion flow
          </p>
          <p className="text-base md:text-lg text-foreground/70 max-w-xl mx-auto mt-3">
            Experience the mesmerizing flow of WebGL2-powered neon dreams
          </p>
          <div className="flex gap-4 justify-center flex-wrap pt-4">
            <Button
              size="lg"
              onClick={handleScreenshot}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50"
            >
              <Download className="mr-2 h-5 w-5" />
              Save Scene
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("tech-section")?.scrollIntoView({ behavior: "smooth" })}
              className="border-primary/50 hover:bg-primary/10"
            >
              Learn More
            </Button>
          </div>
        </section>

        {/* Control Panel & Features */}
        <main className="max-w-7xl w-full mx-auto space-y-12">
          {/* Interactive Controls */}
          <section className="flex justify-center">
            <ControlPanel
              params={params}
              onParamsChange={handleParamsChange}
              onReset={handleReset}
              onRandomize={handleRandomize}
            />
          </section>

          {/* Features Grid */}
          <section className="grid md:grid-cols-3 gap-6 pt-12">
            <Card className="glass-panel border-primary/30 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Real-time Shader</h3>
                <p className="text-muted-foreground">
                  Powered by WebGL2 for smooth, high-performance animations that respond in real-time
                </p>
              </CardContent>
            </Card>

            <Card className="glass-panel border-secondary/30 hover:border-secondary/50 transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <Palette className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Dynamic Colors</h3>
                <p className="text-muted-foreground">
                  Shifting color palettes create an ever-evolving visual experience
                </p>
              </CardContent>
            </Card>

            <Card className="glass-panel border-accent/30 hover:border-accent/50 transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Organic Motion</h3>
                <p className="text-muted-foreground">
                  Smooth metaball physics create fluid, organic movements
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Technical Details */}
          <section id="tech-section" className="glass-panel p-8 space-y-4">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary">
              Technical Implementation
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-foreground/80">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-foreground">Signed Distance Fields</h4>
                <p className="text-sm">
                  Uses SDF techniques to render smooth, mathematical shapes with perfect anti-aliasing
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-foreground">Smooth Union Operations</h4>
                <p className="text-sm">
                  Metaball effects achieved through smooth min operations on distance fields
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-foreground">Customizable Parameters</h4>
                <p className="text-sm">
                  Adjust speed, blob radii, and smoothness values for infinite variations
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-foreground">Hardware Accelerated</h4>
                <p className="text-sm">
                  Runs entirely on GPU for buttery smooth 60fps performance
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Index;
