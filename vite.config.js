import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pageMeta } from './src/data/projects.js'

const SITE = 'https://mxbilal.vercel.app'
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * LinkedIn and others read a link's preview without running the app, so every page gets its own
 * copy of index.html (dist/manzar/index.html and so on) with its own title, text and picture.
 */
const pagePreviews = () => ({
  name: 'page-previews',
  apply: 'build',
  closeBundle() {
    const home = readFileSync('dist/index.html', 'utf8')
    for (const { path, title, description, image } of pageMeta) {
      const url = SITE + path
      const tags = [
        [/<title>.*?<\/title>/, `<title>${escape(title)}</title>`],
        [/(<meta name="description" content=")[^"]*/, escape(description)],
        [/(<link rel="canonical" href=")[^"]*/, url],
        [/(<meta property="og:url" content=")[^"]*/, url],
        [/(<meta property="og:title" content=")[^"]*/, escape(title)],
        [/(<meta property="og:description" content=")[^"]*/, escape(description)],
        ...(image
          ? [
              [/(<meta property="og:image" content=")[^"]*/, SITE + image],
              [/(<meta name="twitter:image" content=")[^"]*/, SITE + image],
            ]
          : []),
      ]
      const html = tags.reduce((page, [pattern, value]) => {
        if (!pattern.test(page)) throw new Error(`index.html has no match for ${pattern}`)
        return page.replace(pattern, (_, before = '') => before + value)
      }, home)
      mkdirSync(join('dist', path), { recursive: true })
      writeFileSync(join('dist', path, 'index.html'), html)
    }
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), pagePreviews()],
})
