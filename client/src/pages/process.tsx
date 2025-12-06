import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  AlertCircle, 
  FlaskConical,
  CheckCircle2,
  Home
} from "lucide-react";

const SEPARATION_PROCESSES = {
  platinum: [
    {
      title: "Adjust pH and Add Ammonium Chloride",
      description: "Add ammonium chloride (NH₄Cl) to the acidic solution containing platinum. Heat gently to promote precipitation.",
      reagent: "NH₄Cl solution (saturated)",
      expectedResult: "Yellow crystals of (NH₄)₂PtCl₆ form",
      safetyNote: "Maintain temperature below 60°C to prevent decomposition",
    },
    {
      title: "Filter and Wash Precipitate",
      description: "Filter the yellow precipitate using filter paper. Wash with cold water and then with small amounts of ethanol.",
      reagent: "Cold distilled water, ethanol",
      expectedResult: "Pure yellow crystals separated",
      safetyNote: "Handle ethanol in fume hood - flammable",
    },
    {
      title: "Dry and Collect",
      description: "Dry the precipitate at 110°C in a drying oven. Weigh and store in a labeled container.",
      reagent: "None",
      expectedResult: "Dry (NH₄)₂PtCl₆ powder",
      safetyNote: "Allow to cool in desiccator before weighing",
    },
  ],
  palladium: [
    {
      title: "Neutralize Solution",
      description: "Adjust pH to 4-5 using sodium hydroxide solution. Monitor with pH paper.",
      reagent: "NaOH solution (dilute)",
      expectedResult: "pH 4-5 achieved",
      safetyNote: "Add base slowly to prevent localized heating",
    },
    {
      title: "Add Dimethylglyoxime",
      description: "Add dimethylglyoxime solution dropwise with stirring. A red precipitate will form immediately.",
      reagent: "Dimethylglyoxime in ethanol (1% w/v)",
      expectedResult: "Bright red Pd(DMG)₂ precipitate",
      safetyNote: "Ensure complete mixing for quantitative precipitation",
    },
    {
      title: "Filter and Rinse",
      description: "Filter the red precipitate and wash with cold water. Dry at 110-130°C.",
      reagent: "Cold distilled water",
      expectedResult: "Pure palladium dimethylglyoxime complex",
      safetyNote: "Filter paper may stain - dispose properly",
    },
  ],
  rhodium: [
    {
      title: "Adjust to Alkaline pH",
      description: "Add sodium hydroxide solution to raise pH to 10-11. Rhodium will precipitate as hydroxide.",
      reagent: "NaOH solution (6M)",
      expectedResult: "Yellow-green Rh(OH)₃ precipitate",
      safetyNote: "Strong base - wear protective equipment",
    },
    {
      title: "Heat and Age Precipitate",
      description: "Heat the mixture to 80-90°C and maintain for 30 minutes to allow crystallization.",
      reagent: "None",
      expectedResult: "Crystalline rhodium hydroxide",
      safetyNote: "Avoid boiling - may cause loss of product",
    },
    {
      title: "Filter and Process",
      description: "Filter the precipitate, wash with hot water, then dry at 120°C.",
      reagent: "Hot distilled water",
      expectedResult: "Rhodium hydroxide ready for further processing",
      safetyNote: "Hot solutions - use appropriate handling",
    },
  ],
  ruthenium: [
    {
      title: "Oxidize to Ruthenate",
      description: "Add sodium hypochlorite solution to oxidize ruthenium. Heat gently.",
      reagent: "NaOCl solution (household bleach, diluted)",
      expectedResult: "Orange ruthenate solution",
      safetyNote: "Ventilation required - chlorine gas may evolve",
    },
    {
      title: "Precipitate as Hydroxide",
      description: "Add excess sodium hydroxide to precipitate ruthenium as hydroxide.",
      reagent: "NaOH solution (6M)",
      expectedResult: "Dark brown Ru(OH)₄ precipitate",
      safetyNote: "Strong oxidizing conditions - handle carefully",
    },
    {
      title: "Collect and Dry",
      description: "Filter, wash with water, and dry the precipitate at 150°C.",
      reagent: "Distilled water",
      expectedResult: "Ruthenium hydroxide powder",
      safetyNote: "Complete drying required to prevent decomposition",
    },
  ],
  iridium: [
    {
      title: "Add Ammonium Chloride",
      description: "Add saturated ammonium chloride solution to the iridium-containing solution.",
      reagent: "NH₄Cl solution (saturated)",
      expectedResult: "Red-brown (NH₄)₂IrCl₆ begins to form",
      safetyNote: "May require concentration of solution first",
    },
    {
      title: "Evaporate and Crystallize",
      description: "Gently evaporate solution to promote crystallization. Cool slowly.",
      reagent: "None",
      expectedResult: "Dark red crystals of ammonium hexachloroiridate",
      safetyNote: "Avoid overheating - maintain below 100°C",
    },
    {
      title: "Filter and Purify",
      description: "Filter crystals, wash with cold ethanol, and dry at 110°C.",
      reagent: "Cold ethanol",
      expectedResult: "Pure (NH₄)₂IrCl₆ crystals",
      safetyNote: "Handle ethanol in fume hood",
    },
  ],
  osmium: [
    {
      title: "Oxidative Distillation Setup",
      description: "This metal requires distillation. Set up distillation apparatus in fume hood.",
      reagent: "Perchloric acid (70%)",
      expectedResult: "Distillation setup ready",
      safetyNote: "CRITICAL: Osmium tetroxide is highly toxic - expert supervision required",
    },
    {
      title: "Distill as Tetroxide",
      description: "Heat solution to distill osmium as volatile OsO₄. Collect in sodium hydroxide solution.",
      reagent: "NaOH solution (trap solution)",
      expectedResult: "OsO₄ collected in alkaline trap",
      safetyNote: "DANGER: OsO₄ vapor is extremely toxic - sealed system required",
    },
    {
      title: "Reduce and Precipitate",
      description: "Add reducing agent to convert osmium to lower oxidation state and precipitate.",
      reagent: "Sodium bisulfite solution",
      expectedResult: "Black osmium dioxide precipitate",
      safetyNote: "Ensure complete reduction before handling",
    },
  ],
  copper: [
    {
      title: "Adjust pH to Acidic",
      description: "Ensure solution is acidic (pH 2-3). Add dilute sulfuric acid if needed.",
      reagent: "H₂SO₄ (dilute)",
      expectedResult: "pH 2-3 achieved",
      safetyNote: "Add acid to water, never water to acid",
    },
    {
      title: "Bubble Hydrogen Sulfide",
      description: "Pass H₂S gas through the solution. Black copper sulfide will precipitate.",
      reagent: "H₂S gas (from Kipp's apparatus)",
      expectedResult: "Black CuS precipitate forms",
      safetyNote: "TOXIC GAS - use fume hood with gas scrubber",
    },
    {
      title: "Filter and Wash",
      description: "Filter the black precipitate, wash with water containing H₂S, then dry.",
      reagent: "H₂S-saturated water, then distilled water",
      expectedResult: "Pure copper sulfide",
      safetyNote: "Precipitate may be pyrophoric when dry - store under water or inert atmosphere",
    },
  ],
};

const METAL_INFO = {
  platinum: { name: "Platinum", symbol: "Pt", color: "from-gray-300 to-gray-400" },
  palladium: { name: "Palladium", symbol: "Pd", color: "from-zinc-300 to-zinc-500" },
  rhodium: { name: "Rhodium", symbol: "Rh", color: "from-slate-400 to-slate-600" },
  ruthenium: { name: "Ruthenium", symbol: "Ru", color: "from-gray-500 to-gray-700" },
  iridium: { name: "Iridium", symbol: "Ir", color: "from-slate-300 to-slate-500" },
  osmium: { name: "Osmium", symbol: "Os", color: "from-blue-300 to-blue-500" },
  copper: { name: "Copper", symbol: "Cu", color: "from-orange-400 to-orange-600" },
};

export default function Process() {
  const [location, setLocation] = useLocation();
  const [currentMetalIndex, setCurrentMetalIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [sessionData, setSessionData] = useState<{ name: string; metals: string[] } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("name");
    const metalsParam = params.get("metals");
    
    if (!name || !metalsParam) {
      setLocation("/");
      return;
    }

    const metals = metalsParam.split(",");
    setSessionData({ name, metals });
  }, [location, setLocation]);

  if (!sessionData) return null;

  const currentMetal = sessionData.metals[currentMetalIndex];
  const metalInfo = METAL_INFO[currentMetal as keyof typeof METAL_INFO];
  const steps = SEPARATION_PROCESSES[currentMetal as keyof typeof SEPARATION_PROCESSES];
  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const overallProgress = ((currentMetalIndex * totalSteps + currentStep + 1) / (sessionData.metals.length * totalSteps)) * 100;

  const markStepComplete = () => {
    const stepKey = `${currentMetal}-${currentStep}`;
    if (!completedSteps.includes(stepKey)) {
      setCompletedSteps([...completedSteps, stepKey]);
    }
    
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else if (currentMetalIndex < sessionData.metals.length - 1) {
      setCurrentMetalIndex(currentMetalIndex + 1);
      setCurrentStep(0);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else if (currentMetalIndex > 0) {
      setCurrentMetalIndex(currentMetalIndex - 1);
      const prevMetal = sessionData.metals[currentMetalIndex - 1];
      const prevSteps = SEPARATION_PROCESSES[prevMetal as keyof typeof SEPARATION_PROCESSES];
      setCurrentStep(prevSteps.length - 1);
    }
  };

  const isLastStep = currentMetalIndex === sessionData.metals.length - 1 && currentStep === totalSteps - 1;
  const isFirstStep = currentMetalIndex === 0 && currentStep === 0;
  const currentStepKey = `${currentMetal}-${currentStep}`;
  const isCurrentStepComplete = completedSteps.includes(currentStepKey);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FlaskConical className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <div>
                <h1 className="text-3xl font-bold">{sessionData.name}</h1>
                <p className="text-sm text-muted-foreground">
                  Metal {currentMetalIndex + 1} of {sessionData.metals.length}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              data-testid="button-home"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-semibold">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </div>

        <div className="grid gap-6">
          <Card className="p-6 border-2 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${metalInfo.color} shadow-lg flex items-center justify-center text-white text-lg font-bold`}>
                {metalInfo.symbol}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{metalInfo.name}</h2>
                <p className="text-muted-foreground">Step {currentStep + 1} of {totalSteps}</p>
              </div>
              <div className="ml-auto">
                <Progress value={progress} className="w-32 h-2" />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">{steps[currentStep].title}</h3>
                  {isCurrentStepComplete && (
                    <Badge variant="default" className="gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Complete
                    </Badge>
                  )}
                </div>
                <p className="text-foreground leading-relaxed mb-4">
                  {steps[currentStep].description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-accent/50 rounded-lg border border-accent-border">
                    <p className="text-sm font-semibold text-accent-foreground mb-1">Reagent Required</p>
                    <p className="text-sm text-foreground font-mono">{steps[currentStep].reagent}</p>
                  </div>
                  <div className="p-4 bg-accent/50 rounded-lg border border-accent-border">
                    <p className="text-sm font-semibold text-accent-foreground mb-1">Expected Result</p>
                    <p className="text-sm text-foreground">{steps[currentStep].expectedResult}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-destructive/10 border-2 border-destructive/30 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-destructive mb-1">Safety Note</p>
                    <p className="text-sm text-foreground">{steps[currentStep].safetyNote}</p>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-semibold mb-2">
                  Step Notes & Observations
                </label>
                <Textarea
                  id="notes"
                  data-testid="textarea-notes"
                  placeholder="Record any observations, measurements, or deviations from expected results..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          </Card>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={goToPreviousStep}
              disabled={isFirstStep}
              data-testid="button-previous"
              size="lg"
              className="flex-1"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous Step
            </Button>
            <Button
              onClick={markStepComplete}
              data-testid="button-next"
              size="lg"
              className="flex-1"
            >
              {isCurrentStepComplete ? (
                <>
                  {isLastStep ? "Complete Session" : "Next"}
                  {!isLastStep && <ChevronRight className="w-4 h-4 ml-2" />}
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Mark Complete & {isLastStep ? "Finish" : "Continue"}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
