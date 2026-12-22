
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    // Run test files in parallel
    fullyParallel: true,

    // Number of parallel workers
    workers: 4,

    // Timeout
    timeout: 30000,

    expect: {
        timeout: 10000
    },

    // Retry failed tests
    retries: 0,

    // Execution report
    reporter: 'html',

    use: {
        baseURL: 'https://rahulshettyacademy.com',

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        }
    ]

});
