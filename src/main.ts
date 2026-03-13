import approuter, { type Approuter } from '@sap/approuter'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const port: number = process.env.PORT ? Number(process.env.PORT) : 5000
const app: Approuter = approuter()

const OLD_HOST = process.env.OLD_HOST

app.beforeRequestHandler.use(async (req, res, next) => {
  const host = req.headers.host
  console.log("Hello Serg, ", req)
  if (OLD_HOST && host === OLD_HOST) {
    try {
      console.log("Hello Serg2")
      const html = await fs.readFile(path.join(__dirname, 'login.html'), 'utf-8')
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(html)
    } catch (error) {
      next(error instanceof Error ? error : new Error(String(error)))
    }
  } else {
    next()
  }
})

app.start({ port })
