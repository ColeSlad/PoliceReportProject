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

  // Fill an element with text, turning ~~words~~ into crossed-out words.
  function writeHand(el, text) {
    text.split(/~~(.+?)~~/).forEach(function (part, i) {
      if (i % 2 === 1) {
        var s = document.createElement("s");
        s.textContent = part;
        el.appendChild(s);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  var list = document.getElementById("lines");
  var counter = document.getElementById("counter");
  var total = CONTENT.lines.length;
  var finalLine = document.getElementById("final-line");
  var turn = document.getElementById("turn");
  finalLine.textContent = CONTENT.finalLine;
  var statement = document.getElementById("statement");

  var st = CONTENT.statement;
  writeHand(document.getElementById("st-name"), st.name);
  writeHand(document.getElementById("st-relation"), st.relation);
  writeHand(document.getElementById("st-present"), st.present);
  writeHand(document.getElementById("st-date"), st.date);
  writeHand(document.getElementById("st-sign"), st.sign);
  st.body.forEach(function (text) {
    var p = document.createElement("p");
    writeHand(p, text);
    document.getElementById("st-body").appendChild(p);
  });

  function update() {
    var opened = list.querySelectorAll('.phrase[aria-expanded="true"]').length;
    counter.textContent = opened + " of " + total + " notes";
    if (opened === total) {
      statement.hidden = false;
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
    if (line.strike !== false) phrase.classList.add("strike");
    // keep the phrase on the same line as the word or mark right after it
    var cut = line.after.indexOf(" ");
    if (cut === -1) cut = line.after.length;
    var keep = document.createElement("span");
    keep.className = "keep";
    keep.appendChild(phrase);
    var rewrite = document.createElement("span");
    rewrite.className = "rewrite hand";
    rewrite.textContent = line.rewrite;
    rewrite.hidden = true;
    keep.appendChild(rewrite);
    keep.appendChild(document.createTextNode(line.after.slice(0, cut)));
    text.appendChild(keep);
    text.appendChild(document.createTextNode(line.after.slice(cut)));
    li.appendChild(text);

    var note = document.createElement("p");
    note.className = "note";
    note.id = "note-" + i;
    writeHand(note, line.note);
    note.hidden = true;
    li.appendChild(note);

    var word = null;
    if (line.word) {
      word = document.createElement("p");
      word.className = "big-word hand";
      word.textContent = line.word;
      word.hidden = true;
      li.appendChild(word);
    }

    phrase.addEventListener("click", function () {
      var open = phrase.getAttribute("aria-expanded") === "true";
      phrase.setAttribute("aria-expanded", open ? "false" : "true");
      note.hidden = open;
      rewrite.hidden = open;
      if (word) word.hidden = open;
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
  document.getElementById("about-title").textContent = CONTENT.about.title;
  var aboutBody = document.getElementById("about-body");
  CONTENT.about.paragraphs.forEach(function (text) {
    var p = document.createElement("p");
    p.textContent = text;
    aboutBody.appendChild(p);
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
