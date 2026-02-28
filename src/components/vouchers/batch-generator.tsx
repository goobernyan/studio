"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";
import { generateVoucherCodes } from "@/ai/flows/generate-voucher-codes";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function BatchGenerator() {
  const { toast } = useToast();
  const [template, setTemplate] = React.useState("8 characters, alphanumeric, uppercase");
  const [quantity, setQuantity] = React.useState(10);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatedCodes, setGeneratedCodes] = React.useState<string[]>([]);
  const [copied, setCopied] = React.useState(false);

  async function handleGenerate() {
    if (quantity < 1 || quantity > 100) return;
    setIsGenerating(true);
    try {
      const result = await generateVoucherCodes({ template, quantity });
      setGeneratedCodes(result.voucherCodes);
      toast({
        title: "Codes Generated Successfully",
        description: `Created ${result.voucherCodes.length} unique codes.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error generating codes. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  function handleCopyAll() {
    navigator.clipboard.writeText(generatedCodes.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      description: "All codes copied to clipboard",
    });
  }

  return (
    <Card className="border-none shadow-lg bg-white overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-primary to-accent" />
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline font-bold">
          <Sparkles className="h-6 w-6 text-primary" />
          Batch Code Generator
        </CardTitle>
        <CardDescription>
          Use AI to generate a batch of unique voucher codes instantly.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="template">Code Style Template</Label>
            <Input
              id="template"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              placeholder="e.g., 10 characters, digits only"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="quantity">Quantity (Max 100)</Label>
            <Input
              id="quantity"
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
            />
          </div>
          <Button onClick={handleGenerate} className="w-full font-semibold" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Batch
              </>
            )}
          </Button>
        </div>

        {generatedCodes.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Results</h3>
              <Button variant="outline" size="sm" onClick={handleCopyAll}>
                {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                Copy All
              </Button>
            </div>
            <ScrollArea className="h-48 rounded-md border border-input p-4 bg-muted/30">
              <div className="grid grid-cols-2 gap-2">
                {generatedCodes.map((code, idx) => (
                  <Badge key={idx} variant="outline" className="py-2 px-3 font-mono text-sm bg-white justify-center border-primary/20">
                    {code}
                  </Badge>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}