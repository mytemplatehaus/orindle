const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (!fullPath.includes('node_modules')) {
                processDir(fullPath);
            }
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Remove huge rounded classes
            let modified = content
              .replace(/rounded-full/g, 'rounded-none')
              .replace(/rounded-3xl/g, 'rounded-sm')
              .replace(/rounded-2xl/g, 'rounded-sm')
              .replace(/rounded-xl/g, 'rounded-sm')
              .replace(/rounded-lg/g, 'rounded-sm')
              .replace(/shadow-2xl/g, 'shadow-sm')
              .replace(/shadow-\[.*?\]/g, '')
              .replace(/text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary/g, 'gold');
              
            if (content !== modified) {
                fs.writeFileSync(fullPath, modified);
                console.log('Modified', fullPath);
            }
        }
    }
}

processDir('./components');
processDir('./app');
