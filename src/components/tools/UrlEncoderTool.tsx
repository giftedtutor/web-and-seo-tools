"use client";

import { useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";

export function UrlEncoderTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  function process() {
    try {
      if (mode === "encode") {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch {
      setOutput("Error: Invalid encoded string");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>URL Encoder / Decoder</CardTitle>
          <CardDescription>
            Encode special characters for URLs or decode percent-encoded strings.
          </CardDescription>
        </CardHeader>
        <div className="mb-4 flex gap-2">
          <Button
            variant={mode === "encode" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("encode")}
          >
            Encode
          </Button>
          <Button
            variant={mode === "decode" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("decode")}
          >
            Decode
          </Button>
        </div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="url-input">Input</Label>
            <Textarea
              id="url-input"
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === "encode"
                  ? "Hello World & special=chars"
                  : "Hello%20World%20%26%20special%3Dchars"
              }
            />
          </div>
          <Button onClick={process} disabled={!input.trim()}>
            {mode === "encode" ? "Encode" : "Decode"}
          </Button>
        </div>
      </Card>

      {output && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Output</CardTitle>
              <CopyButton text={output} />
            </div>
          </CardHeader>
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100">
            {output}
          </pre>
        </Card>
      )}
    </div>
  );
}
