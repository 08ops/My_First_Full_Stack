import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getComponent } from './utils/getComponet.js'


export async function serveStatic(res, req,baseDir){
    const requestPath = req.url === '/' ? 'index.html' : req.url
    const filePath = path.join(baseDir, requestPath)
    try{
        const content = await fs.readFile(filePath)
        const ext = path.extname(filePath)
        const contentType = getComponent(ext)
        sendResponse(res, 200, contentType, content)
    }
    catch(err){
        if (err.code === 'ENOENT') {
            const content = await fs.readFile(path.join(baseDir, '404.html'))
            sendResponse(res, 404, 'text/plain', content)
        }
        console.error('Error reading file:', err)
        sendResponse(res, 404, 'text/plain', 'Not Found')
    }
}