/**
 * Anti-Fesal Dev Server Runner
 * Automatically finds project virtual environment and starts Uvicorn (:8000) + Vite HMR (:5173),
 * or runs the pytest suite with `--test`.
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const isWin = process.platform === 'win32';
const venvPythonWin = path.join(__dirname, '.venv', 'Scripts', 'python.exe');
const venvPythonUnix = path.join(__dirname, '.venv', 'bin', 'python');

let pythonBin = 'python';

if (fs.existsSync(venvPythonWin)) {
  pythonBin = venvPythonWin;
} else if (fs.existsSync(venvPythonUnix)) {
  pythonBin = venvPythonUnix;
}

const isTest = process.argv.includes('--test');

if (isTest) {
  console.log('\n🧪 Running Anti-Fesal Test Suite via pytest...\n');
  const child = spawn(pythonBin, ['-m', 'pytest', 'tests/', '-v'], {
    stdio: 'inherit',
    shell: false,
  });
  child.on('error', (err) => console.error('❌ Failed to start pytest:', err));
  child.on('exit', (code) => {
    if (code !== 0) console.error(`\n⚠️ Process exited with code ${code}`);
    process.exit(code || 0);
  });
} else {
  console.log('\n======================================================');
  console.log('⚡ Starting Anti-Fesal (آنتي فصال) Full-Stack Dev...');
  console.log(`🐍 Python Runtime: ${pythonBin}`);
  console.log('⚛️  Vite HMR Frontend: http://127.0.0.1:5173');
  console.log('🌐 FastAPI Backend:   http://127.0.0.1:8000');
  console.log('📚 API Documentation: http://127.0.0.1:8000/docs');
  console.log('======================================================\n');

  const apiProc = spawn(
    pythonBin,
    ['-m', 'uvicorn', 'backend.main:app', '--host', '127.0.0.1', '--port', '8000', '--reload', '--reload-dir', 'backend'],
    { stdio: 'inherit', shell: false }
  );

  const viteCmd = isWin ? 'npx.cmd' : 'npx';
  const viteProc = spawn(viteCmd, ['vite', '--host', '127.0.0.1', '--port', '5173'], {
    stdio: 'inherit',
    shell: isWin,
  });

  const shutdown = () => {
    try { apiProc.kill(); } catch {}
    try { viteProc.kill(); } catch {}
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  apiProc.on('error', (err) => console.error('❌ FastAPI error:', err));
  viteProc.on('error', (err) => console.error('❌ Vite error:', err));
}
