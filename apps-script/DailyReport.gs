// 입사지원 통합 이후 메일 발송 서비스 종료. 과거 트리거 호출은 안전하게 종료한다.
const DAILY_REPORT_HANDLER = 'sendDailyJobReport';
function sendDailyJobReport() { console.log('입사지원 이메일 발송 종료'); }
function sendDailyJobReportTest() { return sendDailyJobReport(); }
function sendWeekdayReportTest() { return sendDailyJobReport(); }
function sendFridayReportTest() { return sendDailyJobReport(); }
function setupDailyReportSettings() { return {enabled:false}; }
function createDailyReportTrigger() { deleteDailyReportTriggers(); }
function deleteDailyReportTriggers() {
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === DAILY_REPORT_HANDLER) ScriptApp.deleteTrigger(trigger);
  });
}
