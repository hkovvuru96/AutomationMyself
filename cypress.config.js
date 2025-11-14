const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    beseUrl:"https://www.makemytrip.com/",
    video: true,
    screenshotOnRunFailure: true,
    reporter: "mochawesome",
    reporterOptions:{
      reportDir: 'cypress/reports/html',
      overwrite: false,
      html: true,
      JSON: true
    },

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
