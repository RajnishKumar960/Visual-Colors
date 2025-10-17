import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Settings, Palette, Zap, Sparkles } from "lucide-react";

export interface ShaderParams {
  speed: number;
  radii: [number, number, number];
  smoothK: [number, number];
  theme: string;
  interactive: boolean;
  mindfulMode: boolean;
  particleTrails: boolean;
}

interface ControlPanelProps {
  params: ShaderParams;
  onParamsChange: (params: Partial<ShaderParams>) => void;
  onReset: () => void;
  onRandomize: () => void;
}

export const themes = {
  neonBlue: { name: "Neon Blue", colorShift: [0, 1, 2] as [number, number, number] },
  lavaGlow: { name: "Lava Glow", colorShift: [0, 0.5, 0] as [number, number, number] },
  cosmicGreen: { name: "Cosmic Green", colorShift: [2, 3, 1] as [number, number, number] },
  aurora: { name: "Aurora", colorShift: [1, 2, 4] as [number, number, number] },
  magenta: { name: "Magenta Dream", colorShift: [5, 2, 4] as [number, number, number] },
};

export default function ControlPanel({ params, onParamsChange, onReset, onRandomize }: ControlPanelProps) {
  return (
    <Card className="glass-panel border-primary/30 w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Settings className="h-5 w-5" />
          Control Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Speed Control */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              Speed
            </label>
            <span className="text-xs text-muted-foreground">{params.speed.toFixed(2)}</span>
          </div>
          <Slider
            value={[params.speed]}
            onValueChange={([value]) => onParamsChange({ speed: value })}
            min={0.1}
            max={2}
            step={0.1}
            className="w-full"
          />
        </div>

        {/* Blob Size Controls */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Blob Sizes</label>
          {params.radii.map((radius, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Blob {i + 1}</span>
                <span className="text-xs text-muted-foreground">{radius.toFixed(2)}</span>
              </div>
              <Slider
                value={[radius]}
                onValueChange={([value]) => {
                  const newRadii: [number, number, number] = [...params.radii];
                  newRadii[i] = value;
                  onParamsChange({ radii: newRadii });
                }}
                min={0.1}
                max={0.5}
                step={0.01}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Smoothness Controls */}
        <div className="space-y-3">
          <label className="text-sm font-medium">Smoothness</label>
          {params.smoothK.map((k, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Level {i + 1}</span>
                <span className="text-xs text-muted-foreground">{k.toFixed(2)}</span>
              </div>
              <Slider
                value={[k]}
                onValueChange={([value]) => {
                  const newK: [number, number] = [...params.smoothK];
                  newK[i] = value;
                  onParamsChange({ smoothK: newK });
                }}
                min={0.05}
                max={0.5}
                step={0.01}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Theme Selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Palette className="h-4 w-4 text-secondary" />
            Color Theme
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(themes).map(([key, theme]) => (
              <Button
                key={key}
                variant={params.theme === key ? "default" : "outline"}
                size="sm"
                onClick={() => onParamsChange({ theme: key })}
                className="text-xs"
              >
                {theme.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Interactive Mode */}
        <div className="space-y-2">
          <Button
            variant={params.interactive ? "default" : "outline"}
            size="sm"
            onClick={() => onParamsChange({ interactive: !params.interactive })}
            className="w-full"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            {params.interactive ? "Interactive: ON" : "Interactive: OFF"}
          </Button>
          {params.interactive && (
            <p className="text-xs text-muted-foreground text-center">
              Move your mouse to interact
            </p>
          )}
        </div>

        {/* Particle Trails */}
        <div className="space-y-2">
          <Button
            variant={params.particleTrails ? "default" : "outline"}
            size="sm"
            onClick={() => onParamsChange({ particleTrails: !params.particleTrails })}
            className="w-full"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            {params.particleTrails ? "Sparkle Trails: ON" : "Sparkle Trails: OFF"}
          </Button>
        </div>

        {/* Mindful Mode */}
        <div className="space-y-2">
          <Button
            variant={params.mindfulMode ? "secondary" : "outline"}
            size="sm"
            onClick={() => {
              if (!params.mindfulMode) {
                onParamsChange({ 
                  mindfulMode: true,
                  speed: 0.2,
                  theme: 'aurora',
                  interactive: false
                });
              } else {
                onParamsChange({ mindfulMode: false });
              }
            }}
            className="w-full"
          >
            🧘 {params.mindfulMode ? "Mindful Mode: ON" : "Mindful Mode: OFF"}
          </Button>
          {params.mindfulMode && (
            <p className="text-xs text-muted-foreground text-center">
              Calm and soothing flow
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onReset} className="flex-1">
            Reset
          </Button>
          <Button variant="secondary" size="sm" onClick={onRandomize} className="flex-1">
            Randomize
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
