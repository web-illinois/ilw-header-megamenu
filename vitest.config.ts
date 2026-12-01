import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'


export default defineConfig({
    test: {
        browser: {
            provider: playwright(),            
            enabled: true,
            // https://vitest.dev/guide/browser/playwright
            instances: [{ browser: "firefox" }, { browser: "webkit" }],
        },
        exclude: [
            "**/node_modules/**",
            "**/dist/**",
            "**/.{idea,git,cache,output,temp}/**",
            "/*.config.*",
            "**/test-axe/**",
        ],
    },
});