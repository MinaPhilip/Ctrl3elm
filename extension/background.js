// اول ما يفتح ايه اللي يظهر 
const POMODORO_ALARM_NAME = "ctrl3elmFocusAlarm";
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    durationMinutes: 25,
    remainingSeconds: 25 * 60,
    isRunning: false,
    endTime: null,
    justFinished: false,
    swElapsedSeconds: 0,
    swIsRunning: false,
    swStartTimestamp: null
  });
});

// بتاع الصوت
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === POMODORO_ALARM_NAME) {
    chrome.storage.local.get(["durationMinutes"], (data) => {
      const resetSeconds = (data.durationMinutes || 25) * 60;

      chrome.storage.local.set({
        isRunning: false,
        endTime: null,
        remainingSeconds: resetSeconds,
        justFinished: true
      });

      // إظهار إشعار عند انتهاء الوقت
      chrome.notifications.create({
  type: "basic",
  iconUrl: chrome.runtime.getURL("ctrl3elmicon.png"),
  title: "Ctrl3elm Timer",
  message: "انت ازاي تحفة كده؟",
  priority: 2
});
    });
  }
});