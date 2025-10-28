import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
// https://vitejs.dev/config/
export default {
    plugins: [vue()],
    server: {
        host: '0.0.0.0',
        port: 5174,
        strictPort: true
    },
    preview: {
        port: 5174
    }
}
