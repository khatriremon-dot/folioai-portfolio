"use client";

import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/lib/store";

export default function PaywallModal() {
  const showPaywall = useAppStore((s) => s.showPaywall);
  const setShowPaywall = useAppStore((s) => s.setShowPaywall);

  return (
    <Dialog open={showPaywall} onOpenChange={setShowPaywall}>
      <DialogContent className="sm:max-w-md" showCloseButton>
        <DialogHeader>
          <DialogTitle className="text-xl">
            Ready to{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Publish
            </span>
            ?
          </DialogTitle>
          <DialogDescription className="text-sm">
            Your portfolio looks great! Sign up to save, publish, and get your
            custom domain.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          {/* Starter Plan */}
          <div className="rounded-lg border p-4 hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Starter</h3>
                <p className="text-xs text-muted-foreground">
                  Publish + custom domain + analytics
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold">$7</span>
                <span className="text-xs text-muted-foreground">/mo</span>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {[
                "Publish your portfolio",
                "Custom domain",
                "Analytics dashboard",
                "15 premium templates",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="sm"
              onClick={() => setShowPaywall(false)}
            >
              Get Starter
            </Button>
          </div>

          {/* Pro Plan */}
          <div className="rounded-lg border-2 border-primary/20 p-4 bg-primary/5 cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm">Pro</h3>
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground">
                    Best Value
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Everything + AI writer + blog
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold">$15</span>
                <span className="text-xs text-muted-foreground">/mo</span>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {[
                "Everything in Starter",
                "AI content writer",
                "Blog section",
                "Custom CSS & code",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="w-full mt-3 bg-primary hover:bg-primary/90 text-primary-foreground"
              size="sm"
              onClick={() => setShowPaywall(false)}
            >
              Go Pro
            </Button>
          </div>
        </div>

        <Separator />

        <DialogFooter className="sm:justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowPaywall(false)}
            className="text-muted-foreground"
          >
            Continue with Free Preview
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
