import vm from "node:vm";

interface ExecutionResult {
  output: string;
  error: string | null;
  runtime: number;
  passed: boolean;
}

function normalizeOutput(output: string): string {
  return output.trim().replace(/\s+/g, ' ');
}

export function executeJavaScript(code: string, input: string, expectedOutput: string, timeLimitMs: number = 2000): ExecutionResult {
  const startTime = performance.now();
  
  try {
    const parsedInput = JSON.parse(input);
    const paramNames = Object.keys(parsedInput);
    const paramValues = Object.values(parsedInput);
    
    const funcMatch = code.match(/function\s+(\w+)\s*\(/);
    if (!funcMatch) {
      return { output: "", error: "No function found in code", runtime: 0, passed: false };
    }
    const funcName = funcMatch[1];
    
    const wrappedCode = `
      ${code}
      const __result = ${funcName}(${paramValues.map(v => JSON.stringify(v)).join(', ')});
      __result;
    `;
    
    const context = vm.createContext({
      console: { log: () => {} },
      Math,
      Array,
      Object,
      String,
      Number,
      Boolean,
      Map,
      Set,
      JSON,
      parseInt,
      parseFloat,
      isNaN,
      isFinite,
      Infinity,
      NaN,
      undefined,
    });
    
    const script = new vm.Script(wrappedCode, { timeout: timeLimitMs });
    const result = script.runInContext(context, { timeout: timeLimitMs });
    
    const runtime = performance.now() - startTime;
    const outputStr = typeof result === 'object' ? JSON.stringify(result) : String(result);
    const passed = normalizeOutput(outputStr) === normalizeOutput(expectedOutput);
    
    return { output: outputStr, error: null, runtime: Math.round(runtime * 100) / 100, passed };
  } catch (err: any) {
    const runtime = performance.now() - startTime;
    
    if (err.message?.includes('Script execution timed out')) {
      return { output: "", error: "Time Limit Exceeded", runtime: timeLimitMs, passed: false };
    }
    
    return { output: "", error: err.message || "Runtime Error", runtime: Math.round(runtime * 100) / 100, passed: false };
  }
}

export function executeTypeScript(code: string, input: string, expectedOutput: string, timeLimitMs: number = 2000): ExecutionResult {
  const jsCode = code
    .replace(/:\s*\w+(\[\])*(\s*[,)\{=])/g, '$2')
    .replace(/:\s*\w+(\[\])*\s*$/gm, '')
    .replace(/<\w+>/g, '');
  
  return executeJavaScript(jsCode, input, expectedOutput, timeLimitMs);
}

export function executePython(_code: string, _input: string, _expectedOutput: string, _timeLimitMs: number = 2000): ExecutionResult {
  return {
    output: "",
    error: "Python execution is not available in this environment. Please use JavaScript or TypeScript.",
    runtime: 0,
    passed: false
  };
}

export function executeCode(code: string, language: string, input: string, expectedOutput: string, timeLimitMs: number = 2000): ExecutionResult {
  switch (language) {
    case 'javascript':
      return executeJavaScript(code, input, expectedOutput, timeLimitMs);
    case 'typescript':
      return executeTypeScript(code, input, expectedOutput, timeLimitMs);
    case 'python':
      return executePython(code, input, expectedOutput, timeLimitMs);
    default:
      return { output: "", error: `Unsupported language: ${language}`, runtime: 0, passed: false };
  }
}
