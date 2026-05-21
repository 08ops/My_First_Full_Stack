import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getComponent } from './utils/getComponet.js'


export async function serveStatic(res, req,baseDir){
    const requestPath = req.url === '/' ? 'index.html' : req.url.slice(1)
    const filePath = path.join(baseDir, requestPath)
    try{
        const content = await fs.readFile(filePath)
        const contentType = filePath.endsWith('.css') ? 'text/css' : 'text/html'
        sendResponse(res, 200, contentType, content)
    }
    catch(err){
        console.error('Error reading file:', err)
        sendResponse(res, 404, 'text/plain', 'Not Found')
    }
}