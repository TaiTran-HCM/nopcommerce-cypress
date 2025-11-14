const {defineConfig} = require("cypress");

module.exports = defineConfig({
    reporter: 'cypress-mochawesome-reporter',
    e2e: {
        setupNodeEvents(on, config) {
            require('cypress-mochawesome-reporter/plugin')(on);
            config.baseUrl = config.env.baseUrl || 'https://demo.nopcommerce.com';
            return config
        },
        viewportWidth: 1280,
        chromeWebSecurity: false,
        defaultCommandTimeout: 10000,
        modifyObstructiveCode: false,
        viewportHeight: 720,
        userAgent:
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
    },
});
