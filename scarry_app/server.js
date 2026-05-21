import http from 'node:http'
import path from 'node:path'
import { serveStatic } from './serveStatic.js'


const PORT = 8000
const __dirname = import.meta.dirname
const main_filePath = path.join(__dirname, 'public')


const server = http.createServer(async (req, res) => {
  // Handle requests
  await serveStatic(res, req, __dirname)
 
  
})

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/`))
//console.log(__dirname)