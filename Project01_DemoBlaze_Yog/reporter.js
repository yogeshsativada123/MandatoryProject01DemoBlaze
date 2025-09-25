const { CucumberJSAllureFormatter, AllureRuntime } = require('allure-cucumberjs');
const path = require('path');
const fs = require('fs');

const resultsDir = path.join(__dirname, 'allure-results');
if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
}

const reportsDir = path.join(__dirname, 'reports');
if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
}

class Reporter extends CucumberJSAllureFormatter {
  constructor(options) {
    super(
      options,
      new AllureRuntime({
        resultsDir: resultsDir,
      }),
      {}
    );
  }
}

module.exports = Reporter;