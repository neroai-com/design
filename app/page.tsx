"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useTheme } from "next-themes";
import { Moon, Sun, Palette, Component, Layers } from "lucide-react";

const COMPONENTS = [
  "Accordion", "Alert", "Alert Dialog", "Aspect Ratio", "Avatar",
  "Badge", "Breadcrumb", "Button", "Button Group", "Calendar",
  "Card", "Carousel", "Chart", "Checkbox", "Collapsible",
  "Combobox", "Command", "Context Menu", "Dialog", "Direction",
  "Drawer", "Dropdown Menu", "Empty", "Field", "Hover Card",
  "Input", "Input Group", "Input OTP", "Item", "Kbd",
  "Label", "Menubar", "Native Select", "Navigation Menu", "Pagination",
  "Popover", "Progress", "Radio Group", "Resizable", "Scroll Area",
  "Select", "Separator", "Sheet", "Sidebar", "Skeleton",
  "Slider", "Sonner", "Spinner", "Switch", "Table",
  "Tabs", "Textarea", "Toggle", "Toggle Group", "Tooltip",
];

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [search, setSearch] = useState("");

  const filtered = COMPONENTS.filter((c) =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Palette size={18} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Nero Design System</h1>
              <p className="text-xs text-muted-foreground">v1.0 &mdash; 55 components</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun size={14} className="rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon size={14} className="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6 flex items-center gap-3">
              <Component size={20} className="text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">55</p>
                <p className="text-xs text-muted-foreground">Components</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-3">
              <Layers size={20} className="text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">OKLCH</p>
                <p className="text-xs text-muted-foreground">Color space</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-3">
              <Palette size={20} className="text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-xs text-muted-foreground">Themes (light/dark)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <Tabs defaultValue="components">
          <TabsList>
            <TabsTrigger value="components">Components</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
          </TabsList>

          <TabsContent value="components" className="space-y-4">
            <Input
              placeholder="Search components..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-sm"
            />
            <div className="flex flex-wrap gap-2">
              {filtered.map((c) => (
                <Badge key={c} variant="secondary">{c}</Badge>
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="text-sm text-muted-foreground">No components match your search.</p>
            )}
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
                <CardDescription>All button styles available in the system.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Form Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="demo-input">Email</Label>
                  <Input id="demo-input" placeholder="you@example.com" />
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="demo-switch" />
                  <Label htmlFor="demo-switch">Enable notifications</Label>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Badges</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tokens" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Design Tokens</CardTitle>
                <CardDescription>OKLCH color variables used across the system.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { name: "Background", var: "var(--background)" },
                    { name: "Foreground", var: "var(--foreground)" },
                    { name: "Primary", var: "var(--primary)" },
                    { name: "Secondary", var: "var(--secondary)" },
                    { name: "Muted", var: "var(--muted)" },
                    { name: "Accent", var: "var(--accent)" },
                    { name: "Destructive", var: "var(--destructive)" },
                    { name: "Border", var: "var(--border)" },
                    { name: "Card", var: "var(--card)" },
                    { name: "Popover", var: "var(--popover)" },
                    { name: "Ring", var: "var(--ring)" },
                    { name: "Input", var: "var(--input)" },
                  ].map((token) => (
                    <div key={token.name} className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded border border-border shrink-0" style={{ backgroundColor: token.var }} />
                      <div>
                        <p className="text-xs font-medium">{token.name}</p>
                        <p className="text-[10px] text-muted-foreground font-mono">{token.var}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Chart Colors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="flex-1 h-12 rounded" style={{ backgroundColor: `var(--chart-${n})` }} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
