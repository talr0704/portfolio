import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

// Preserve the sibling filenames Pyodide resolves at runtime.
const files = [
  'pyodide.js',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
]
const read = (file: string) => readFileSync('node_modules/pyodide/' + file)
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    {
      name: 'local-python',
      configureServer(server) {
        server.middlewares.use('/python', (req, res, next) => {
          const file = req.url?.slice(1).split('?')[0] || ''
          if (!files.includes(file)) return next()
          res.setHeader(
            'Content-Type',
            file.endsWith('.js')
              ? 'application/javascript'
              : file.endsWith('.wasm')
                ? 'application/wasm'
                : 'application/octet-stream',
          )
          res.end(read(file))
        })
      },
      generateBundle() {
        for (const file of files)
          this.emitFile({
            type: 'asset',
            fileName: 'python/' + file,
            source: read(file),
          })
      },
    },
  ],
})
