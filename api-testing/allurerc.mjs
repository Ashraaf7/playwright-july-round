const date = new Date
const reportName = `API Test Report ${date.toISOString()}`;
export default {
  name: reportName,
  historyPath: "./allure-history/summary.json",
  appendHistory: true,
  output: "./allure3-report",
  open: true, // Let your finalize script rename & open the single file
  plugins: {
    awesome: {
      options: {
        reportName: reportName,
        singleFile: true,
        reportLanguage: "en",
        groupBy: ["parentSuite", "suite", "subSuite"],
      },
    },
  },
};
