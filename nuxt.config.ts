export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    modules: [
        "@nuxt/fonts",
        "@nuxt/icon",
        "@pinia/nuxt",
        "@pinia-plugin-persistedstate/nuxt",
        "@formkit/auto-animate/nuxt",
    ],
    autoAnimate: {
        duration: 300,
        easing: "ease-in-out",
    },
    pinia: {
        storesDirs: ["./stores/**"],
    },
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData:
                        '@use "~/assets/scss/main.scss" as *; @use "~/assets/scss/_variables.scss" as *; @use "~/assets/scss/_mixins.scss" as *;',
                },
            },
        },
    },
    ssr: false,
});
