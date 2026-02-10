import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                about: resolve(__dirname, 'about.html'),
                shop: resolve(__dirname, 'shop.html'),
                retreats: resolve(__dirname, 'retreats.html'),
                fitness: resolve(__dirname, 'fitness.html'),
                volunteer: resolve(__dirname, 'volunteer.html'),
                outreach: resolve(__dirname, 'outreach.html'),
                contact: resolve(__dirname, 'contact.html'),
                vof: resolve(__dirname, 'vof.html'),
                vdrf: resolve(__dirname, 'vdrf.html'),
                vom: resolve(__dirname, 'vom.html'),
                vast: resolve(__dirname, 'vast.html'),
                vswim: resolve(__dirname, 'vswim.html'),
                stoked: resolve(__dirname, 'stoked.html'),
            },
        },
    },
});
