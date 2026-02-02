import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                about: resolve(__dirname, 'about.html'),
                attractions: resolve(__dirname, 'attractions.html'),
                detail: resolve(__dirname, 'attraction-detail.html'),
                map: resolve(__dirname, 'map.html'),
                tickets: resolve(__dirname, 'tickets.html'),
            },
        },
    },
})
