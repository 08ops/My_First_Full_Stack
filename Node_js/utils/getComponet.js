export function getComponent(ext){
    const component_dict = {
        ".js": "text/javascript", 
        ".css": "text/css",
        ".html": "text/html",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".svg": "image/svg+xml",
        ".ico": "image/x-icon",
    }

    return component_dict[ext.toLowerCase()] || "text/html";
}