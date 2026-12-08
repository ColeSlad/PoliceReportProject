(function () {
  var cover = document.getElementById("cover");
  var report = document.getElementById("report");

  function show(section, focusId) {
    cover.hidden = true;
    report.hidden = true;
    section.hidden = false;
    window.scrollTo(0, 0);
    document.getElementById(focusId).focus();
  }

  document.getElementById("open-file").addEventListener("click", function () {
    show(report, "report-title");
  });
})();
