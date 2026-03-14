
"use client";

import { useState } from "react";
import { aiTreatmentAdvisor } from "@/ai/flows/ai-treatment-advisor-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AIAdvisorPage() {
  const [goals, setGoals] = useState("");
  const [concerns, setConcerns] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await aiTreatmentAdvisor({
        aestheticGoals: goals,
        skinConcerns: concerns,
      });
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-32 min-h-screen bg-brand-cream/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-brand-rose text-xs uppercase tracking-[0.3em] font-medium mb-6 block">Personalized Suggestions</span>
          <h1 className="text-4xl md:text-6xl font-headline mb-8 leading-tight">AI Treatment Advisor</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            Share your aesthetic goals and skin concerns, and our AI specialist will suggest the most suitable treatments for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Card className="border-brand-gold/10 bg-white shadow-xl p-8 rounded-none">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest font-bold text-brand-burgundy">Your Aesthetic Goals</label>
                <Textarea 
                  placeholder="e.g. Reduce fine lines around my eyes, improve skin brightness..."
                  className="min-h-[120px] rounded-none focus-visible:ring-brand-gold"
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-4">
                <label className="text-xs uppercase tracking-widest font-bold text-brand-burgundy">Current Skin Concerns</label>
                <Textarea 
                  placeholder="e.g. Occasional dryness, uneven texture, sun spots..."
                  className="min-h-[120px] rounded-none focus-visible:ring-brand-gold"
                  value={concerns}
                  onChange={(e) => setConcerns(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full py-8 bg-brand-burgundy text-white rounded-none uppercase tracking-[0.2em] hover:bg-brand-gold transition-all"
                disabled={loading}
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 w-4 h-4" />}
                Get Personalized Advice
              </Button>
            </form>
          </Card>

          <div className="space-y-8">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-20">
                <Loader2 className="w-12 h-12 animate-spin text-brand-gold" />
                <p className="text-sm font-headline italic">Consulting our experts...</p>
              </div>
            )}

            {!loading && !result && (
              <div className="bg-white/50 border border-dashed border-brand-gold/30 p-12 flex flex-col items-center justify-center text-center">
                <Sparkles className="w-12 h-12 text-brand-gold/20 mb-6" />
                <p className="text-sm italic text-muted-foreground font-headline">Fill out the form to see your tailored treatment roadmap.</p>
              </div>
            )}

            {!loading && result && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-headline text-3xl mb-8 border-b border-brand-gold/20 pb-4">Your Suggested Plan</h3>
                {result.suggestions.map((s: any, i: number) => (
                  <Card key={i} className="border-none bg-white shadow-sm rounded-none border-l-4 border-l-brand-gold overflow-hidden">
                    <CardHeader className="p-6">
                      <CardTitle className="font-headline text-xl text-brand-burgundy">{s.treatmentName}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed mt-2 text-muted-foreground">
                        {s.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-6 pb-6">
                      <Link 
                        href={s.linkToServicePage} 
                        className="text-[10px] uppercase tracking-widest font-bold text-brand-rose flex items-center gap-2 hover:text-brand-burgundy"
                      >
                        Learn More <ArrowRight className="w-3 h-3" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
                
                <div className="bg-brand-burgundy/5 p-6 border-l-2 border-brand-burgundy">
                  <p className="text-[10px] leading-relaxed italic opacity-70">
                    {result.disclaimer}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
