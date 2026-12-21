import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const modeArg = process.argv.indexOf('--mode')
const mode = modeArg >= 0 ? process.argv[modeArg + 1] : 'public'
if (!['public', 'private'].includes(mode)) {
  throw new Error('--mode must be public or private')
}

const runPnpm = script => new Promise((resolve, reject) => {
  const child = process.platform === 'win32'
    ? spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', 'pnpm.cmd', 'run', script], { cwd: root, stdio: 'inherit' })
    : spawn('pnpm', ['run', script], { cwd: root, stdio: 'inherit' })
  child.on('error', reject)
  child.on('exit', code => code === 0 ? resolve() : reject(new Error(`pnpm ${script} exited ${code}`)))
})

await runPnpm(`build:${mode}`)

const astroCli = path.join(root, 'node_modules', 'astro', 'bin', 'astro.mjs')
const preview = spawn(process.execPath, [astroCli, 'preview', '--host', '127.0.0.1', '--port', '4321'], {
  cwd: root,
  stdio: 'inherit',
})

const url = 'http://127.0.0.1:4321/'
let ready = false
for (let attempt = 0; attempt < 60; attempt++) {
  await new Promise(resolve => setTimeout(resolve, 500))
  try {
    const response = await fetch(url)
    if (response.ok) {
      ready = true
      break
    }
  } catch {}
}

if (!ready) {
  preview.kill()
  throw new Error(`Astro preview did not become ready at ${url}`)
}

console.log(`Build complete. Preview ready at ${url}`)

const openBrowser = () => {
  if (process.platform === 'win32') {
    spawn('rundll32', ['url.dll,FileProtocolHandler', url], { detached: true, stdio: 'ignore' }).unref()
  } else if (process.platform === 'darwin') {
    spawn('open', [url], { detached: true, stdio: 'ignore' }).unref()
  } else {
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref()
  }
}
openBrowser()

const shutdown = () => preview.kill()
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
