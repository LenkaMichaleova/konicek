// PostToolUse hook: po každé úpravě souboru ho Claude Code prožene Prettierem.
// Vstup (JSON na stdin) obsahuje tool_input.file_path upraveného souboru.
import { execFileSync } from 'node:child_process'
import { relative } from 'node:path'

const FORMATOVAT = /\.(ts|tsx|js|jsx|mjs|cjs|json|css|html|md)$/

let vstup = ''
for await (const kus of process.stdin) vstup += kus

const soubor = JSON.parse(vstup || '{}')?.tool_input?.file_path
const projekt = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()

if (soubor && FORMATOVAT.test(soubor) && !relative(projekt, soubor).startsWith('..')) {
  try {
    execFileSync('npx', ['--no-install', 'prettier', '--write', '--ignore-unknown', soubor], {
      cwd: projekt,
      stdio: 'ignore',
    })
  } catch {
    // Formátování nesmí zablokovat práci; chybu jen ohlásíme.
    console.error(`Prettier nezvládl naformátovat ${soubor}`)
  }
}
