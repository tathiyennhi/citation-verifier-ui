import React, { useEffect, useMemo, useState } from "react";

/* ===================== utils ===================== */
function cn(...cls: Array<string | undefined | false>) {
  return cls.filter(Boolean).join(" ");
}

type IconSize = "sm" | "md" | "lg";
const ICON_PX: Record<IconSize, number> = { sm: 16, md: 20, lg: 24 };
type IconProps = React.SVGProps<SVGSVGElement> & { size?: IconSize };

/* ===================== SVG Icons ===================== */
const Upload = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7,10 12,5 17,10" />
      <line x1="12" x2="12" y1="5" y2="15" />
    </svg>
  );
};

const Cpu = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2" />
      <path d="M15 20v2" />
      <path d="M2 15h2" />
      <path d="M2 9h2" />
      <path d="M20 15h2" />
      <path d="M20 9h2" />
      <path d="M9 2v2" />
      <path d="M9 20v2" />
    </svg>
  );
};

const Settings = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v6m0 6v6" />
      <path d="M17.56 12.34L13.5 10.5l-4.06 1.84" />
      <path d="M6.44 12.34L10.5 10.5l4.06 1.84" />
    </svg>
  );
};

const Download = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7,10 12,15 17,10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
};

const FileText = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17v-2a2 2 0 0 0-2-2H8" />
    </svg>
  );
};

const Link2 = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M9 17H7A5 5 0 0 1 7 7h2" />
      <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
      <path d="M11 13h2" />
    </svg>
  );
};

const ExternalLink = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
};

const Search = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
};

const Trash2 = ({ className, size = "sm", ...props }: IconProps) => {
  const px = ICON_PX[size];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ width: px, height: px }}
      {...props}
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c-1 0-2 1-2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
};

/* ===================== UI stubs ===================== */
type DivProps = React.HTMLAttributes<HTMLDivElement>;
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "sm" | "icon" | "md";
};

const Button = ({
  className = "",
  variant = "default",
  size = "md",
  ...props
}: BtnProps) => {
  const base =
    "inline-flex items-center justify-center rounded-xl text-sm transition border font-medium";
  const v =
    variant === "secondary"
      ? "bg-neutral-100 border-neutral-200 hover:bg-neutral-200"
      : variant === "outline"
      ? "bg-transparent border-neutral-300 hover:bg-neutral-100"
      : variant === "ghost"
      ? "bg-transparent border-transparent hover:bg-neutral-100"
      : "bg-black text-white border-black hover:opacity-90";
  const s =
    size === "sm" ? "h-8 px-2" : size === "icon" ? "h-8 w-8 p-0" : "h-9 px-3";
  return <button className={cn(base, v, s, className)} {...props} />;
};

const Card = ({ className = "", ...props }: DivProps) => (
  <div
    className={cn(
      "rounded-2xl border border-neutral-200 bg-white shadow-sm",
      className
    )}
    {...props}
  />
);

const CardHeader = ({ className = "", ...props }: DivProps) => (
  <div className={cn("px-4 py-3", className)} {...props} />
);

const CardTitle = ({ className = "", ...props }: DivProps) => (
  <div className={cn("text-sm font-medium", className)} {...props} />
);

const CardContent = ({ className = "", ...props }: DivProps) => (
  <div className={cn("px-4 pb-4", className)} {...props} />
);

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className="h-9 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-neutral-300"
    {...props}
  />
);

const Badge = ({
  children,
  className = "",
  variant = "default",
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "default" | "secondary";
}) => {
  const v =
    variant === "secondary"
      ? "bg-neutral-200 text-neutral-800"
      : "bg-black text-white";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2 py-1 text-xs font-medium",
        v,
        className
      )}
    >
      {children}
    </span>
  );
};

const Separator = ({ className = "" }: { className?: string }) => (
  <div className={cn("h-px w-full bg-neutral-200", className)} />
);

const Progress = ({
  value = 0,
  className = "",
}: {
  value?: number;
  className?: string;
}) => (
  <div className={cn("w-full rounded-full bg-neutral-200 h-2", className)}>
    <div
      className="h-full rounded-full bg-black transition-all duration-300"
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    />
  </div>
);

/* ===================== Types ===================== */
type VerifyRow = {
  key: string;
  cite: string;
  location: string;
  type: "method" | "background" | "quote" | "dataset" | "result" | "other";
  claim: string;
  ref: string;
  status: "Supported" | "Contradicted" | "Imprecise" | "Unverified";
  score: number;
  issues: string[];
};

/* ===================== Toast ===================== */
const showToast = (
  message: string,
  type: "success" | "error" | "info" = "info"
) => {
  const toast = document.createElement("div");
  toast.className = `fixed top-4 right-4 px-4 py-2 rounded-lg text-white z-50 ${
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-blue-500"
  }`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => document.body.removeChild(toast), 2500);
};

/* ===================== App ===================== */
export default function App() {
  const [model, setModel] = useState("Llama-3-8B-Instruct");
  const [file, setFile] = useState<File | null>(null);
  const [pdfURL, setPdfURL] = useState<string | null>(null); // NEW: URL xem PDF
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [rows, setRows] = useState<VerifyRow[]>([]);
  const [summary, setSummary] = useState({
    citations: 0,
    references: 0,
    mapped: 0,
    accuracy: 0,
  });

  const [statusFilter, setStatusFilter] = useState<"All" | VerifyRow["status"]>(
    "All"
  );
  const [q, setQ] = useState("");

  // mock demo rows — replace with real BE output
  const mockRows: VerifyRow[] = [
    {
      key: "c1",
      cite: "[1]",
      location: "p.3 ¶2",
      type: "method",
      claim: "Self-attention replaces recurrence",
      ref: "Vaswani 2017",
      status: "Supported",
      score: 0.93,
      issues: [],
    },
    {
      key: "c2",
      cite: "[2]",
      location: "p.5 Fig.2",
      type: "background",
      claim: "Transformer uses CNN layers",
      ref: "Vaswani 2017",
      status: "Contradicted",
      score: 0.22,
      issues: ["Architecture mismatch"],
    },
    {
      key: "c3",
      cite: "[3]",
      location: "p.1 ¶1",
      type: "dataset",
      claim: "GROBID is a journal paper (not software report)",
      ref: "Lopez 2009",
      status: "Imprecise",
      score: 0.61,
      issues: ["Venue/format unclear in text"],
    },
    {
      key: "c4",
      cite: "[4]",
      location: "p.7 ¶4",
      type: "quote",
      claim: "Exact quote spans lines 14–16",
      ref: "Smith 2020",
      status: "Unverified",
      score: 0.48,
      issues: ["No matching phrase in reference"],
    },
  ];

  // Tính summary
  useEffect(() => {
    const citations = rows.length;
    const references = 25; // demo
    const mapped = rows.filter((r) => r.status !== "Unverified").length;
    const correct = rows.filter((r) => r.status === "Supported").length;
    const accuracy = citations ? Math.round((correct / citations) * 100) : 0;
    setSummary({ citations, references, mapped, accuracy });
  }, [rows]);

  // Progress giả lập
  useEffect(() => {
    if (!uploading) {
      setProgress(0);
      return;
    }
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.random() * 10);
      });
    }, 200);
    return () => clearInterval(interval);
  }, [uploading]);

  // Khi chọn file → tạo ObjectURL để preview
  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.name.toLowerCase().endsWith(".pdf")) {
      showToast("Chỉ hỗ trợ PDF", "error");
      return;
    }

    // Clean URL cũ
    if (pdfURL) {
      URL.revokeObjectURL(pdfURL);
      setPdfURL(null);
    }

    const url = URL.createObjectURL(f);
    setFile(f);
    setPdfURL(url); // NEW: hiển thị ngay
    setRows([]);
    setProgress(0);
  };

  // Cleanup khi unmount hoặc đổi file
  useEffect(() => {
    return () => {
      if (pdfURL) URL.revokeObjectURL(pdfURL);
    };
  }, [pdfURL]);

  const handleUpload = async () => {
    if (!file) {
      showToast("Chọn 1 PDF trước đã", "error");
      return;
    }
    setUploading(true);
    setProgress(0);

    // TODO: gọi BE upload
    setTimeout(() => {
      setUploading(false);
      setProgress(100);
      showToast("Tải lên xong (demo)", "success");
    }, 1200);
  };

  const handleAnalyze = async () => {
    if (!file) {
      showToast("Chọn 1 PDF trước đã", "error");
      return;
    }
    setUploading(true);
    setProgress(0);

    // TODO: gọi BE analyze -> setRows(data.rows)
    setTimeout(() => {
      setRows(mockRows);
      setUploading(false);
      setProgress(100);
      showToast("Analyze done (demo)", "success");
    }, 1500);
  };

  const filtered = useMemo(
    () =>
      rows
        .filter((r) =>
          statusFilter === "All" ? true : r.status === statusFilter
        )
        .filter((r) =>
          (r.cite + r.claim + r.ref).toLowerCase().includes(q.toLowerCase())
        ),
    [rows, statusFilter, q]
  );

  const exportJSON = () => {
    const safe = (file?.name || "paper").replace(/[^A-Za-z0-9_.-]+/g, "_");
    const data = { model, file: file?.name, rows };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `verification_${safe}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const header = [
      "cite",
      "location",
      "type",
      "claim",
      "ref",
      "status",
      "score",
      "issues",
    ];
    const escapeCSV = (str: string) => {
      if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return '"' + str.replace(/"/g, '""') + '"';
      }
      return str;
    };
    const csvContent = [
      header.join(","),
      ...rows.map((r) =>
        [
          escapeCSV(r.cite),
          escapeCSV(r.location),
          escapeCSV(r.type),
          escapeCSV(r.claim),
          escapeCSV(r.ref),
          escapeCSV(r.status),
          r.score.toFixed(2),
          escapeCSV(r.issues.join("; ")),
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "verification.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetFile = () => {
    if (pdfURL) {
      URL.revokeObjectURL(pdfURL);
      setPdfURL(null);
    }
    setFile(null);
    setRows([]);
    setProgress(0);
    setUploading(false);
  };

  const openFull = () => {
    if (!pdfURL) return;
    window.open(pdfURL, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    if (!pdfURL) return;
    try {
      await navigator.clipboard.writeText(pdfURL);
      showToast(
        "Đã copy Object URL (chỉ dùng trong phiên hiện tại)",
        "success"
      );
    } catch {
      showToast("Không copy được", "error");
    }
  };

  const getStatusBadgeColor = (status: VerifyRow["status"]) => {
    switch (status) {
      case "Supported":
        return "bg-emerald-600 text-white";
      case "Contradicted":
        return "bg-red-600 text-white";
      case "Imprecise":
        return "bg-amber-600 text-white";
      default:
        return "bg-neutral-600 text-white";
    }
  };

  return (
    <div className="min-h-screen w-full bg-neutral-50 text-neutral-900 p-4">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="text-xl font-semibold">Thesis — Citation Verifier</div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="appearance-none bg-neutral-100 border border-neutral-200 rounded-xl py-2 pl-9 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-300"
            >
              {[
                "Llama-3-8B-Instruct",
                "Llama-3-70B-Instruct",
                "Gemma-2-9B",
                "Qwen-2.5-7B",
              ].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <Cpu className="text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => showToast("Model settings (demo)")}
          >
            <Settings />
          </Button>
        </div>
      </div>

      {/* Upload & actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload />
                Upload PDF
              </CardTitle>
            </CardHeader>
            <CardContent>
              <label className="block rounded-2xl border border-dashed border-neutral-300 p-6 text-center cursor-pointer hover:bg-neutral-50 transition-colors">
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={onPick}
                />
                <div className="flex flex-col items-center gap-2">
                  <FileText size="lg" className="text-neutral-500" />
                  <div className="text-sm font-medium">
                    {file ? file.name : "Kéo-thả hoặc chọn 1 file .pdf"}
                  </div>
                  {file && (
                    <div className="text-xs text-neutral-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  )}
                </div>
              </label>

              <div className="mt-4 flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleUpload}
                  disabled={!file || uploading}
                >
                  Upload
                </Button>
                <Button
                  size="sm"
                  onClick={handleAnalyze}
                  disabled={!file || uploading}
                >
                  Analyze
                </Button>
                {file && (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={resetFile}
                    disabled={uploading}
                    aria-label="Clear file"
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>

              {uploading && (
                <div className="mt-3">
                  <Progress value={progress} />
                  <div className="text-xs text-neutral-500 mt-1 text-center">
                    {Math.round(progress)}%
                  </div>
                </div>
              )}

              <p className="text-xs text-neutral-500 mt-3">
                Flow: Detect citations → Parse References → Align → Score.
              </p>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>PDF Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {/* NEW: hiển thị PDF nếu có */}
              {pdfURL ? (
                <iframe
                  title="PDF preview"
                  src={`${pdfURL}#toolbar=0&navpanes=0`}
                  className="w-full aspect-[3/4] rounded-2xl border border-neutral-200 bg-neutral-100"
                />
              ) : (
                <div className="aspect-[3/4] rounded-2xl bg-neutral-100 flex flex-col items-center justify-center text-neutral-500 border border-neutral-200">
                  <FileText size="lg" className="mb-2" />
                  <div className="text-xs text-center">
                    PDF.js viewer sẽ được tích hợp ở đây
                    <br />
                    (jump-to page/paragraph)
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 mt-3">
                <Button
                  variant="secondary"
                  size="sm"
                  className="gap-2"
                  onClick={openFull}
                  disabled={!pdfURL}
                >
                  <ExternalLink />
                  Open full
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={copyLink}
                  disabled={!pdfURL}
                >
                  <Link2 />
                  Copy link
                </Button>
              </div>
              {pdfURL && (
                <p className="mt-2 text-[11px] text-neutral-500">
                  Lưu ý: Object URL chỉ hợp lệ trong phiên hiện tại (tab này).
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-xl p-4 border bg-neutral-50">
                  <div className="text-xs text-neutral-500 mb-1">
                    Citations detected
                  </div>
                  <div className="text-2xl font-bold">{summary.citations}</div>
                </div>
                <div className="rounded-xl p-4 border bg-neutral-50">
                  <div className="text-xs text-neutral-500 mb-1">
                    References parsed
                  </div>
                  <div className="text-2xl font-bold">{summary.references}</div>
                </div>
                <div className="rounded-xl p-4 border bg-neutral-50">
                  <div className="text-xs text-neutral-500 mb-1">Mapped</div>
                  <div className="text-2xl font-bold">{summary.mapped}</div>
                </div>
                <div className="rounded-xl p-4 border bg-neutral-50">
                  <div className="text-xs text-neutral-500 mb-1">Accuracy</div>
                  <div className="text-2xl font-bold">{summary.accuracy}%</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Verification Table</span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {(
                      [
                        "All",
                        "Supported",
                        "Contradicted",
                        "Imprecise",
                        "Unverified",
                      ] as const
                    ).map((s) => (
                      <Button
                        key={s}
                        size="sm"
                        variant={statusFilter === s ? "default" : "secondary"}
                        onClick={() => setStatusFilter(s as any)}
                      >
                        {s}
                      </Button>
                    ))}
                  </div>
                  <div className="relative">
                    <Input
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="Search..."
                      className="pr-8"
                    />
                    <Search className="text-neutral-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-xl border">
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50">
                    <tr className="text-left">
                      <th className="px-3 py-2 font-medium">Marker</th>
                      <th className="px-3 py-2 font-medium">Location</th>
                      <th className="px-3 py-2 font-medium">Type</th>
                      <th className="px-3 py-2 font-medium">Claim</th>
                      <th className="px-3 py-2 font-medium">Reference</th>
                      <th className="px-3 py-2 font-medium">Status</th>
                      <th className="px-3 py-2 font-medium">Score</th>
                      <th className="px-3 py-2 font-medium">Issues</th>
                      <th className="px-3 py-2 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((r, idx) => (
                      <tr
                        key={r.key}
                        className={cn(
                          "border-t",
                          idx % 2 === 0 ? "bg-white" : "bg-neutral-50"
                        )}
                      >
                        <td className="px-3 py-3 font-mono font-medium">
                          {r.cite}
                        </td>
                        <td className="px-3 py-3 text-xs text-neutral-600">
                          {r.location}
                        </td>
                        <td className="px-3 py-3">
                          <Badge variant="secondary">{r.type}</Badge>
                        </td>
                        <td className="px-3 py-3 max-w-xs">
                          <div className="truncate" title={r.claim}>
                            {r.claim}
                          </div>
                        </td>
                        <td className="px-3 py-3 font-medium">{r.ref}</td>
                        <td className="px-3 py-3">
                          <Badge className={getStatusBadgeColor(r.status)}>
                            {r.status}
                          </Badge>
                        </td>
                        <td className="px-3 py-3 font-mono">
                          {Math.round(r.score * 100)}%
                        </td>
                        <td className="px-3 py-3 text-xs text-amber-700 max-w-xs">
                          <div className="truncate" title={r.issues.join("; ")}>
                            {r.issues.join("; ") || "—"}
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="gap-1"
                              onClick={openFull}
                              disabled={!pdfURL}
                            >
                              <ExternalLink />
                              PDF
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1"
                              onClick={copyLink}
                              disabled={!pdfURL}
                            >
                              <Link2 />
                              Ref
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td
                          className="px-3 py-8 text-center text-neutral-500"
                          colSpan={9}
                        >
                          {rows.length === 0
                            ? "No data yet. Upload a PDF and click Analyze."
                            : "No results match your filters."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="text-xs text-neutral-500">
                  Showing {filtered.length} of {rows.length} citations
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportCSV}
                    className="gap-2"
                    disabled={rows.length === 0}
                  >
                    <Download />
                    Export CSV
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={exportJSON}
                    className="gap-2"
                    disabled={rows.length === 0}
                  >
                    <Download />
                    Export JSON
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-6" />

      <div className="text-xs text-neutral-500">
        <div className="font-medium mb-2">Backend Integration Suggestions</div>
        <ul className="list-disc ml-5 space-y-1">
          <li>
            <code className="bg-neutral-100 px-2 py-1 rounded">
              POST /api/verify/upload
            </code>
            : Receive PDF → Store → Return paper_id
          </li>
          <li>
            <code className="bg-neutral-100 px-2 py-1 rounded">
              POST /api/verify/analyze
            </code>
            : {"{"} paper_id, model {"}"} → Return{" "}
            <code>rows: VerifyRow[]</code> + <code>references_count</code>
          </li>
          <li>
            Pipeline: PDF → GROBID → Inline citations & References → Marker
            Linker → Claim extraction → Rerank/Score
          </li>
        </ul>
      </div>
    </div>
  );
}
