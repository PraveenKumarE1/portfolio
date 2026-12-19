// The portfolio is a static export. Preserve the relative URLs, script order
// and prebuilt chunks, including the directory names that start with "_".
import { copyFileSync, cpSync, existsSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const path = relative => fileURLToPath(new URL(relative, root))

for (const file of ['index.html', 'public/.nojekyll', 'public/assets/local.js',
  'public/praveen-portrait.webp', 'public/portrait-mask.png',
  'public/projects.html', 'public/certificates.html', 'public/app-development.html',
  'public/ai-solutions.html', 'public/content.js', 'public/details.js']) {
  if (!existsSync(path(file))) throw new Error('Missing portfolio file ' + file)
}

rmSync(path('dist'), { recursive: true, force: true })
cpSync(path('public'), path('dist'), { recursive: true })
copyFileSync(path('index.html'), path('dist/index.html'))
