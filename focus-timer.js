// Adjustable focus block for the Pomodoro article.
// Presets are the lengths already named in that guide: 5/5, 25/5, 50/10, 90/20.
(function () {
  var root = document.getElementById("focus-timer");
  if (!root) return;

  var phaseEl = document.getElementById("ft-phase");
  var clockEl = document.getElementById("ft-clock");
  var startBtn = document.getElementById("ft-start");
  var resetBtn = document.getElementById("ft-reset");
  var originalTitle = document.title;

  var workMin = 25;
  var breakMin = 5;
  var phase = "work";
  var remaining = workMin * 60;
  var timerId = null;

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function label() {
    if (phase === "work") return "Work";
    if (phase === "break") return "Break";
    return "Done";
  }

  function render() {
    var m = Math.floor(remaining / 60);
    var s = remaining % 60;
    clockEl.textContent = pad(m) + ":" + pad(s);
    phaseEl.textContent = label();
    if (timerId) document.title = pad(m) + ":" + pad(s) + " " + label() + " · FocusReps";
    else document.title = originalTitle;
  }

  function stop() {
    if (timerId) clearInterval(timerId);
    timerId = null;
    startBtn.textContent = "Start";
    document.title = originalTitle;
  }

  function arm(work, brk) {
    stop();
    workMin = work;
    breakMin = brk;
    phase = "work";
    remaining = workMin * 60;
    render();
  }

  function tick() {
    remaining -= 1;
    if (remaining > 0) {
      render();
      return;
    }
    if (phase === "work") {
      phase = "break";
      remaining = breakMin * 60;
      render();
      return;
    }
    phase = "done";
    remaining = 0;
    stop();
    phaseEl.textContent = "Block done";
    clockEl.textContent = "00:00";
  }

  root.addEventListener("click", function (e) {
    var preset = e.target.closest("[data-work]");
    if (!preset) return;
    root.querySelectorAll("[data-work]").forEach(function (b) { b.classList.remove("is-on"); });
    preset.classList.add("is-on");
    arm(Number(preset.dataset.work), Number(preset.dataset.break));
  });

  startBtn.addEventListener("click", function () {
    if (phase === "done") arm(workMin, breakMin);
    if (timerId) {
      stop();
      render();
      return;
    }
    startBtn.textContent = "Pause";
    timerId = setInterval(tick, 1000);
    render();
  });

  resetBtn.addEventListener("click", function () { arm(workMin, breakMin); });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && timerId) render();
  });

  render();
})();
