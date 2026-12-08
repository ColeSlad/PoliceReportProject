(function () {
  var cover = document.getElementById("cover");
  var report = document.getElementById("report");
  var outside = document.getElementById("outside");

  function show(section, focusId) {
    cover.hidden = true;
    report.hidden = true;
    outside.hidden = true;
    section.hidden = false;
    window.scrollTo(0, 0);
    document.getElementById(focusId).focus();
  }

  var list = document.getElementById("lines");
  var counter = document.getElementById("counter");
  var total = CONTENT.lines.length;
  var finalLine = document.getElementById("final-line");
  var turn = document.getElementById("turn");
  finalLine.textContent = CONTENT.finalLine;

  function update() {
    var opened = list.querySelectorAll('.phrase[aria-expanded="true"]').length;
    counter.textContent = opened + " of " + total + " notes";
    if (opened === total) {
      finalLine.hidden = false;
      turn.hidden = false;
    }
  }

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
    phrase.setAttribute("aria-expanded", "false");
    phrase.setAttribute("aria-controls", "note-" + i);
    text.appendChild(phrase);

    text.appendChild(document.createTextNode(line.after));
    li.appendChild(text);

    var note = document.createElement("p");
    note.className = "note";
    note.id = "note-" + i;
    note.textContent = line.note;
    note.hidden = true;
    li.appendChild(note);

    phrase.addEventListener("click", function () {
      var open = phrase.getAttribute("aria-expanded") === "true";
      phrase.setAttribute("aria-expanded", open ? "false" : "true");
      note.hidden = open;
      update();
    });

    list.appendChild(li);
  });

  update();

  document.getElementById("outside-title").textContent = CONTENT.outside.title;
  var outsideBody = document.getElementById("outside-body");
  CONTENT.outside.paragraphs.forEach(function (text) {
    var p = document.createElement("p");
    p.textContent = text;
    outsideBody.appendChild(p);
  });
  var sources = document.getElementById("sources");
  CONTENT.outside.sources.forEach(function (html) {
    var li = document.createElement("li");
    li.innerHTML = html; // allows <i> for titles
    sources.appendChild(li);
  });

  document.getElementById("open-file").addEventListener("click", function () {
    show(report, "report-title");
  });

  document.getElementById("turn-page").addEventListener("click", function (e) {
    e.preventDefault();
    show(outside, "outside-title");
  });
})();
