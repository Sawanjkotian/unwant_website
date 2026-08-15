import { spawn } from 'child_process';

const rawArgs = process.argv.slice(2);
const nextArgs = [];

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '--host') {
    // If next arg is a host value, convert to -H <host>
    if (rawArgs[i + 1] && !rawArgs[i + 1].startsWith('-')) {
      nextArgs.push('-H', rawArgs[i + 1]);
      i++;
    } else {
      nextArgs.push('-H', '0.0.0.0');
    }
  } else if (arg.startsWith('--host=')) {
    const hostVal = arg.split('=')[1];
    nextArgs.push('-H', hostVal || '0.0.0.0');
  } else {
    nextArgs.push(arg);
  }
}

// Make sure port 3000 and hostname 0.0.0.0 are set if missing
if (!nextArgs.includes('-p') && !nextArgs.includes('--port')) {
  nextArgs.push('-p', '3000');
}
if (!nextArgs.includes('-H') && !nextArgs.includes('--hostname')) {
  nextArgs.push('-H', '0.0.0.0');
}

const child = spawn('npx', ['next', 'dev', ...nextArgs], {
  stdio: 'inherit',
  shell: true,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
