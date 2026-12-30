module.exports = {
  default: '--require-module tsx/cjs --require "src/test/**/*.ts" --publish-quiet',
};


//npx cucumber-js --tags "@Regression" --parallel 2 --exit --format html:cucumber-report.html            