import http from 'node:http'
import { serveStatic } from './serveStatic.js'


const PORT = 8000
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
  // Handle requests
  await serveStatic(res, req, __dirname)
 
  
})

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}/`))