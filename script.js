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

  var list = document.getElementById("lines");

  CONTENT.lines.forEach(function (line, i) {
    var li = document.createElement("li");
    li.className = "line";

    var text = document.createElement("p");
    text.className = "line-text";
    text.appendChild(document.createTextNode(line.before));

    var phrase = document.createElement("button");
    phrase.type = "button";
    phrase.className = "phrase";
    phrase.textContent = line.phrase;
    text.appendChild(phrase);

    text.appendChild(document.createTextNode(line.after));
    li.appendChild(text);
    list.appendChild(li);
  });

  document.getElementById("open-file").addEventListener("click", function () {
    show(report, "report-title");
  });
})();
