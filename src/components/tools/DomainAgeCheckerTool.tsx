"use client";

import { useState } from "react";
import { Loader2, Calendar, Globe, Building2 } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

type DomainInfo = {
  domain: string;
  createdDate: string | null;
  updatedDate: string | null;
  expiresDate: string | null;
  registrar: string | null;
  ageYears: number | null;
  ageDays: number | null;
  status: string[];
};

export function DomainAgeCheckerTool() {
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<DomainInfo | null>(null);
  const [error, setError] = useState("");

  async function lookup() {
    const input = domain.trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!input) return;

    setLoading(true);
    setError("");
    setInfo(null);

    try {
      const res = await fetch(
        `/api/domain-age?domain=${encodeURIComponent(input)}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to lookup domain");
      }

      setInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Domain Name</CardTitle>
          <CardDescription>
            Look up domain registration date and estimated domain age.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <Label htmlFor="domain">Domain</Label>
            <Input
              id="domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
              onKeyDown={(e) => e.key === "Enter" && lookup()}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={lookup} disabled={!domain.trim() || loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Looking up...
                </>
              ) : (
                "Check Domain Age"
              )}
            </Button>
          </div>
        </div>
        {error && (
          <p className="mt-3 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
      </Card>

      {info && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                <Globe className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Domain</p>
                <p className="font-semibold text-slate-900">{info.domain}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
                <Calendar className="h-5 w-5 text-violet-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Domain Age</p>
                <p className="font-semibold text-slate-900">
                  {info.ageYears !== null
                    ? `${info.ageYears} years (${info.ageDays?.toLocaleString()} days)`
                    : "Unknown"}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Calendar className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Created</p>
                <p className="font-semibold text-slate-900">
                  {info.createdDate
                    ? new Date(info.createdDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Unknown"}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
                <Building2 className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Registrar</p>
                <p className="font-semibold text-slate-900">
                  {info.registrar || "Unknown"}
                </p>
              </div>
            </div>
          </Card>

          {(info.updatedDate || info.expiresDate) && (
            <Card className="sm:col-span-2">
              <CardHeader>
                <CardTitle>Additional Details</CardTitle>
              </CardHeader>
              <dl className="grid gap-3 sm:grid-cols-2">
                {info.updatedDate && (
                  <div>
                    <dt className="text-sm text-slate-500">Last Updated</dt>
                    <dd className="font-medium text-slate-900">
                      {new Date(info.updatedDate).toLocaleDateString()}
                    </dd>
                  </div>
                )}
                {info.expiresDate && (
                  <div>
                    <dt className="text-sm text-slate-500">Expires</dt>
                    <dd className="font-medium text-slate-900">
                      {new Date(info.expiresDate).toLocaleDateString()}
                    </dd>
                  </div>
                )}
                {info.status.length > 0 && (
                  <div className="sm:col-span-2">
                    <dt className="text-sm text-slate-500">Status</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {info.status.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
