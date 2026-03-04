import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

function serveEditorAssetsPlugin() {
    return {
        name: 'serve-editor-assets',
        configureServer(server) {
            server.middlewares.use('/api/editor-assets', (req, res) => {
                const baseDir = path.resolve(__dirname, 'public/editor-assets');
                const categories = ['sehir', 'dag', 'zindan', 'harabe', 'arma', 'mekan'];
                const result = {};

                categories.forEach(cat => {
                    const dirPath = path.join(baseDir, cat);
                    result[cat] = [];
                    if (fs.existsSync(dirPath)) {
                        const files = fs.readdirSync(dirPath);
                        // Only include image files
                        files.forEach(file => {
                            if (file.match(/\.(png|jpe?g|gif|webp)$/i)) {
                                // Return path relative to public folder for frontend consumption
                                result[cat].push(`/editor-assets/${cat}/${file}`);
                            }
                        });
                    }
                });

                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(result));
            });
        }
    };
}

export default defineConfig({
    root: '.',
    publicDir: 'public',
    server: {
        port: 5173,
        open: false
    },
    build: {
        outDir: 'dist',
        assetsDir: 'assets'
    },
    plugins: [serveEditorAssetsPlugin()]
});
