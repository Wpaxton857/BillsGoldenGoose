import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Beaker, ArrowRight, FlaskConical, Info } from "lucide-react";

const METALS = [
  {
    id: "platinum",
    name: "Platinum",
    symbol: "Pt",
    color: "from-gray-300 to-gray-400",
    description: "Precipitates as ammonium hexachloroplatinate",
  },
  {
    id: "palladium",
    name: "Palladium",
    symbol: "Pd",
    color: "from-zinc-300 to-zinc-500",
    description: "Forms dimethylglyoxime complex",
  },
  {
    id: "rhodium",
    name: "Rhodium",
    symbol: "Rh",
    color: "from-slate-400 to-slate-600",
    description: "Precipitates as rhodium hydroxide",
  },
  {
    id: "ruthenium",
    name: "Ruthenium",
    symbol: "Ru",
    color: "from-gray-500 to-gray-700",
    description: "Forms ruthenium tetroxide",
  },
  {
    id: "iridium",
    name: "Iridium",
    symbol: "Ir",
    color: "from-slate-300 to-slate-500",
    description: "Precipitates as ammonium hexachloroiridate",
  },
  {
    id: "osmium",
    name: "Osmium",
    symbol: "Os",
    color: "from-blue-300 to-blue-500",
    description: "Forms osmium tetroxide",
  },
  {
    id: "copper",
    name: "Copper",
    symbol: "Cu",
    color: "from-orange-400 to-orange-600",
    description: "Precipitates as copper sulfide",
  },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [sessionName, setSessionName] = useState("");
  const [selectedMetals, setSelectedMetals] = useState<string[]>([]);

  const toggleMetal = (metalId: string) => {
    setSelectedMetals((prev) =>
      prev.includes(metalId)
        ? prev.filter((id) => id !== metalId)
        : [...prev, metalId]
    );
  };

  const startProcess = () => {
    if (sessionName && selectedMetals.length > 0) {
      const params = new URLSearchParams({
        name: sessionName,
        metals: selectedMetals.join(","),
      });
      setLocation(`/process?${params}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FlaskConical className="w-12 h-12 text-primary" strokeWidth={1.5} />
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-cyan-600 bg-clip-text text-transparent">
              Metal Separation Assistant
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional wet chemistry precipitation process for separating platinum group metals and copper from nitric acid solutions
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 border-2 shadow-lg animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Beaker className="w-6 h-6 text-primary" />
                Select Target Metals
              </h2>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {METALS.map((metal, index) => (
                  <div
                    key={metal.id}
                    className="animate-in fade-in slide-in-from-bottom-2 duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <label
                      className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                        selectedMetals.includes(metal.id)
                          ? "border-primary bg-accent/50 shadow-sm"
                          : "border-border hover:border-primary/50"
                      }`}
                      data-testid={`checkbox-metal-${metal.id}`}
                    >
                      <Checkbox
                        checked={selectedMetals.includes(metal.id)}
                        onCheckedChange={() => toggleMetal(metal.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${metal.color} shadow-sm flex items-center justify-center text-white text-xs font-bold`}
                          >
                            {metal.symbol}
                          </div>
                          <span className="font-semibold text-foreground">
                            {metal.name}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {metal.description}
                        </p>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-2 shadow-lg animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
              <Label htmlFor="session-name" className="text-lg font-semibold mb-2 block">
                Session Name
              </Label>
              <Input
                id="session-name"
                data-testid="input-session-name"
                placeholder="e.g., Batch 2024-12-06"
                value={sessionName}
                onChange={(e) => setSessionName(e.target.value)}
                className="text-lg"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Give this separation session a name for tracking purposes
              </p>
            </Card>

            <Button
              data-testid="button-start-process"
              onClick={startProcess}
              disabled={!sessionName || selectedMetals.length === 0}
              size="lg"
              className="w-full text-lg h-14 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
            >
              Start Separation Process
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="space-y-6">
            <Card className="p-6 border-2 border-accent bg-accent/20 shadow-lg animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                Safety Information
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  Always wear appropriate PPE including gloves, lab coat, and safety goggles
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  Work in a well-ventilated fume hood
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  Handle nitric acid solutions with extreme care
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">•</span>
                  Dispose of waste according to local regulations
                </li>
              </ul>
            </Card>

            <Card className="p-6 border-2 shadow-lg animate-in fade-in slide-in-from-right-4 duration-700 delay-250">
              <h3 className="font-semibold text-lg mb-3">Process Overview</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                    1
                  </div>
                  <p>Select metals to separate from solution</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                    2
                  </div>
                  <p>Follow step-by-step precipitation procedures</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                    3
                  </div>
                  <p>Record observations and collect precipitates</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs flex-shrink-0">
                    4
                  </div>
                  <p>Complete session documentation</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
