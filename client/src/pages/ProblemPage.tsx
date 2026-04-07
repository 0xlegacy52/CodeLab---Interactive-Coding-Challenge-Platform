import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import Editor from "@monaco-editor/react";
import { api } from "../lib/api";
import { useAuth } from "../hooks/useAuth";
import { getDifficultyBgClass, getVerdictClass, renderMarkdown, timeAgo } from "../lib/utils";
import {
  Play, Send, ChevronDown, Clock, HardDrive, CheckCircle2, XCircle,
  AlertTriangle, Lightbulb, ChevronRight, History, RotateCcw,
} from "lucide-react";
import toast from "react-hot-toast";

type Tab = "description" | "submissions";

export default function ProblemPage() {
  const [, params] = useRoute("/problem/:slug");
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const slug = params?.slug || "";

  const [language, setLanguage] = useState<string>("javascript");
  const [code, setCode] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("description");
  const [showHints, setShowHints] = useState<Record<number, boolean>>({});
  const [runResults, setRunResults] = useState<any>(null);
  const [submitResults, setSubmitResults] = useState<any>(null);
  const [outputTab, setOutputTab] = useState<"result" | "output">("result");

  const { data: problem, isLoading } = useQuery({
    queryKey: ["problem", slug],
    queryFn: () => api.problems.get(slug),
    enabled: !!slug,
  });

  const { data: history } = useQuery({
    queryKey: ["submissions", problem?.id],
    queryFn: () => api.submissions.history(problem.id),
    enabled: !!problem?.id && !!user,
  });

  useEffect(() => {
    if (problem?.starterCode) {
      const starter = (problem.starterCode as Record<string, string>)[language];
      if (starter && !code) {
        setCode(starter);
      }
    }
  }, [problem, language]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    if (problem?.starterCode) {
      setCode((problem.starterCode as Record<string, string>)[lang] || "");
    }
    setRunResults(null);
    setSubmitResults(null);
  };

  const runMutation = useMutation({
    mutationFn: () => api.submissions.run({ problemId: problem.id, code, language }),
    onSuccess: (data) => {
      setRunResults(data);
      setSubmitResults(null);
      setOutputTab("result");
    },
    onError: (err: any) => toast.error(err.message),
  });

  const submitMutation = useMutation({
    mutationFn: () => api.submissions.submit({ problemId: problem.id, code, language }),
    onSuccess: (data) => {
      setSubmitResults(data);
      setRunResults(null);
      setOutputTab("result");
      queryClient.invalidateQueries({ queryKey: ["submissions", problem.id] });
      queryClient.invalidateQueries({ queryKey: ["problem", slug] });
      if (data.verdict === "Accepted") {
        toast.success("All test cases passed!");
      }
    },
    onError: (err: any) => toast.error(err.message),
  });

  const handleRun = () => {
    if (!user) { setLocation("/auth"); return; }
    runMutation.mutate();
  };

  const handleSubmit = () => {
    if (!user) { setLocation("/auth"); return; }
    submitMutation.mutate();
  };

  const resetCode = () => {
    if (problem?.starterCode) {
      setCode((problem.starterCode as Record<string, string>)[language] || "");
      setRunResults(null);
      setSubmitResults(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-text-secondary">
        Problem not found
      </div>
    );
  }

  const monacoLang = language === "python" ? "python" : language === "typescript" ? "typescript" : "javascript";
  const results = submitResults || runResults;

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col lg:flex-row">
      <div className="lg:w-[45%] border-r border-border overflow-y-auto">
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "description" ? "text-text border-b-2 border-primary" : "text-text-secondary hover:text-text"
            }`}
          >
            Description
          </button>
          {user && (
            <button
              onClick={() => setActiveTab("submissions")}
              className={`px-4 py-2.5 text-sm font-medium transition-colors flex items-center gap-1.5 ${
                activeTab === "submissions" ? "text-text border-b-2 border-primary" : "text-text-secondary hover:text-text"
              }`}
            >
              <History className="w-3.5 h-3.5" />
              Submissions
            </button>
          )}
        </div>

        <div className="p-5">
          {activeTab === "description" ? (
            <>
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-xl font-bold">{problem.title}</h1>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${getDifficultyBgClass(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
                {problem.solved && (
                  <CheckCircle2 className="w-4.5 h-4.5 text-easy" />
                )}
              </div>

              <div className="flex gap-4 text-xs text-text-secondary mb-6">
                <span>Acceptance: {problem.acceptanceRate}%</span>
                <span>Submissions: {problem.totalSubmissions}</span>
              </div>

              <div
                className="markdown-content text-sm text-text-secondary mb-6"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(problem.description) }}
              />

              <div
                className="markdown-content text-sm text-text-secondary mb-6"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(problem.examples) }}
              />

              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-2">Constraints:</h3>
                <div
                  className="markdown-content text-sm text-text-secondary"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(problem.constraints) }}
                />
              </div>

              {problem.hints && (problem.hints as string[]).length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-medium" />
                    Hints
                  </h3>
                  {(problem.hints as string[]).map((hint: string, i: number) => (
                    <div key={i} className="mb-2">
                      <button
                        onClick={() => setShowHints(prev => ({ ...prev, [i]: !prev[i] }))}
                        className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text transition-colors"
                      >
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showHints[i] ? "rotate-90" : ""}`} />
                        Hint {i + 1}
                      </button>
                      {showHints[i] && (
                        <p className="text-sm text-text-secondary mt-1 ml-5 p-2 rounded-lg bg-surface">
                          {hint}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {(problem.tags as string[])?.map((tag: string) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-surface-hover text-text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div>
              <h2 className="text-base font-semibold mb-4">Submission History</h2>
              {!history || history.length === 0 ? (
                <p className="text-sm text-text-secondary">No submissions yet</p>
              ) : (
                <div className="space-y-2">
                  {history.map((s: any) => (
                    <button
                      key={s.id}
                      onClick={() => { setCode(s.code); setLanguage(s.language); setActiveTab("description"); }}
                      className="w-full text-left p-3 rounded-lg bg-surface border border-border hover:border-border-hover transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm font-semibold ${getVerdictClass(s.verdict)}`}>
                          {s.verdict}
                        </span>
                        <span className="text-xs text-text-muted">{timeAgo(s.createdAt)}</span>
                      </div>
                      <div className="flex gap-3 text-xs text-text-secondary">
                        <span>{s.language}</span>
                        <span>{s.testCasesPassed}/{s.totalTestCases} passed</span>
                        {s.runtime && <span>{s.runtime}ms</span>}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-surface">
          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="px-2.5 py-1 rounded-md bg-surface-hover border border-border text-sm focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
            </select>
          </div>
          <button
            onClick={resetCode}
            className="p-1.5 rounded-md text-text-muted hover:text-text hover:bg-surface-hover transition-colors"
            title="Reset code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 min-h-0">
          <Editor
            height="100%"
            language={monacoLang}
            value={code}
            onChange={(val) => setCode(val || "")}
            theme="vs-dark"
            options={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 12 },
              lineNumbersMinChars: 3,
              glyphMargin: false,
              folding: true,
              lineDecorationsWidth: 0,
              renderLineHighlight: "line",
              tabSize: 2,
              automaticLayout: true,
            }}
          />
        </div>

        {results && (
          <div className="border-t border-border bg-surface max-h-[40%] overflow-y-auto">
            <div className="p-4">
              {submitResults && (
                <div className="flex items-center gap-3 mb-3">
                  {submitResults.verdict === "Accepted" ? (
                    <CheckCircle2 className="w-5 h-5 text-easy" />
                  ) : submitResults.verdict === "Time Limit Exceeded" ? (
                    <AlertTriangle className="w-5 h-5 text-medium" />
                  ) : (
                    <XCircle className="w-5 h-5 text-hard" />
                  )}
                  <span className={`text-base font-bold ${getVerdictClass(submitResults.verdict)}`}>
                    {submitResults.verdict}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {submitResults.totalPassed}/{submitResults.totalTestCases} test cases passed
                  </span>
                </div>
              )}

              {runResults && (
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-semibold">
                    Run Result: {runResults.totalPassed}/{runResults.total} passed
                  </span>
                </div>
              )}

              <div className="space-y-2">
                {(results.results || results.submission?.results || []).map((r: any, i: number) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg border ${r.passed ? "border-easy/20 bg-easy/5" : "border-hard/20 bg-hard/5"}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {r.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-easy" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-hard" />
                      )}
                      <span className="text-xs font-semibold">
                        Test Case {i + 1} {r.isHidden ? "(Hidden)" : ""}
                      </span>
                      {r.runtime !== undefined && (
                        <span className="text-xs text-text-muted ml-auto flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {r.runtime}ms
                        </span>
                      )}
                    </div>
                    {!r.isHidden && r.input !== undefined && (
                      <div className="mt-2 space-y-1 text-xs font-mono">
                        {r.error ? (
                          <div className="text-hard">{r.error}</div>
                        ) : (
                          <>
                            <div className="text-text-muted">Input: <span className="text-text-secondary">{r.input}</span></div>
                            <div className="text-text-muted">Expected: <span className="text-text-secondary">{r.expectedOutput}</span></div>
                            <div className="text-text-muted">Output: <span className={r.passed ? "text-easy" : "text-hard"}>{r.actualOutput}</span></div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-surface">
          <div className="text-xs text-text-muted">
            {problem.testCases?.length || 0} sample / {problem.totalTestCases || 0} total test cases
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRun}
              disabled={runMutation.isPending || !code.trim()}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-surface-hover border border-border hover:border-border-hover text-sm font-medium transition-colors disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              {runMutation.isPending ? "Running..." : "Run"}
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitMutation.isPending || !code.trim()}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {submitMutation.isPending ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
