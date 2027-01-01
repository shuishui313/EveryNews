/* 由 工具/make-index.mjs 自动生成 */
(function () {
  var issues = [{"file":"20270101.html","date":"2027-01-01","issueNo":"053"},{"file":"20261231.html","date":"2026-12-31","issueNo":"052"},{"file":"20261230.html","date":"2026-12-30","issueNo":"051"},{"file":"20261229.html","date":"2026-12-29","issueNo":"050"},{"file":"20261228.html","date":"2026-12-28","issueNo":"049"},{"file":"20261227.html","date":"2026-12-27","issueNo":"048"},{"file":"20261226.html","date":"2026-12-26","issueNo":"047"},{"file":"20261225.html","date":"2026-12-25","issueNo":"046"},{"file":"20261224.html","date":"2026-12-24","issueNo":"045"},{"file":"20261223.html","date":"2026-12-23","issueNo":"044"},{"file":"20261222.html","date":"2026-12-22","issueNo":"043"},{"file":"20261221.html","date":"2026-12-21","issueNo":"042"},{"file":"20261220.html","date":"2026-12-20","issueNo":"041"},{"file":"20261219.html","date":"2026-12-19","issueNo":"040"},{"file":"20261218.html","date":"2026-12-18","issueNo":"039"},{"file":"20261217.html","date":"2026-12-17","issueNo":"038"},{"file":"20261216.html","date":"2026-12-16","issueNo":"037"},{"file":"20261215.html","date":"2026-12-15","issueNo":"036"},{"file":"20261214.html","date":"2026-12-14","issueNo":"035"},{"file":"20261213.html","date":"2026-12-13","issueNo":"034"},{"file":"20261212.html","date":"2026-12-12","issueNo":"033"},{"file":"20261211.html","date":"2026-12-11","issueNo":"032"},{"file":"20261210.html","date":"2026-12-10","issueNo":"031"},{"file":"20261209.html","date":"2026-12-09","issueNo":"030"},{"file":"20261208.html","date":"2026-12-08","issueNo":"029"},{"file":"20261207.html","date":"2026-12-07","issueNo":"028"},{"file":"20261206.html","date":"2026-12-06","issueNo":"027"},{"file":"20261205.html","date":"2026-12-05","issueNo":"026"},{"file":"20261204.html","date":"2026-12-04","issueNo":"025"},{"file":"20261203.html","date":"2026-12-03","issueNo":"024"},{"file":"20261202.html","date":"2026-12-02","issueNo":"023"},{"file":"20261201.html","date":"2026-12-01","issueNo":"022"},{"file":"20261130.html","date":"2026-11-30","issueNo":"021"},{"file":"20261129.html","date":"2026-11-29","issueNo":"020"},{"file":"20261128.html","date":"2026-11-28","issueNo":"019"},{"file":"20261127.html","date":"2026-11-27","issueNo":"018"},{"file":"20261126.html","date":"2026-11-26","issueNo":"017"},{"file":"20261125.html","date":"2026-11-25","issueNo":"016"},{"file":"20261124.html","date":"2026-11-24","issueNo":"015"},{"file":"20261123.html","date":"2026-11-23","issueNo":"014"},{"file":"20261122.html","date":"2026-11-22","issueNo":"013"},{"file":"20261121.html","date":"2026-11-21","issueNo":"012"},{"file":"20261119.html","date":"2026-11-19","issueNo":"011"},{"file":"20261118.html","date":"2026-11-18","issueNo":"010"},{"file":"20261117.html","date":"2026-11-17","issueNo":"009"},{"file":"20261116.html","date":"2026-11-16","issueNo":"008"},{"file":"20261109.html","date":"2026-11-09","issueNo":"007"},{"file":"20261108.html","date":"2026-11-08","issueNo":"006"},{"file":"20261107.html","date":"2026-11-07","issueNo":"005"},{"file":"20261106.html","date":"2026-11-06","issueNo":"004"},{"file":"20261105.html","date":"2026-11-05","issueNo":"003"},{"file":"20261104.html","date":"2026-11-04","issueNo":"002"},{"file":"20261103.html","date":"2026-11-03","issueNo":"001"}];
  window.EVERYNEWS_ISSUES = issues;
  var nav = document.querySelector(".issue-nav");
  var sel = document.getElementById("issue-select");
  if (!sel) return;
  var current = (nav && nav.getAttribute("data-current")) || (issues[0] && issues[0].file) || "";
  sel.innerHTML = issues
    .map(function (it, idx) {
      var no = it.issueNo ? "No." + it.issueNo + " · " : "";
      var label = no + it.date + (idx === 0 ? "（最新）" : "");
      return '<option value="' + it.file + '"' + (it.file === current ? " selected" : "") + ">" + label + "</option>";
    })
    .join("") + '<option value="archive.html">往期刊物架 · 搜尋與篩選</option>';
  var hint = document.getElementById("issue-nav-hint");
  if (hint) hint.textContent = "ARCHIVE · 共 " + issues.length + " 期";
  sel.addEventListener("change", function () {
    if (this.value) location.href = this.value;
  });
})();
