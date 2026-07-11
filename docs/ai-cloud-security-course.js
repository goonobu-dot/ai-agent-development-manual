document.addEventListener("click", function (event) {
  if (!event.target.matches("[data-grade-quiz]")) {
    return;
  }

  const form = event.target.closest("form");
  const result = form.querySelector("[data-quiz-result]");
  const answers = JSON.parse(form.dataset.answers);
  const explanations = JSON.parse(form.dataset.explanations);
  let score = 0;
  const misses = [];

  Object.keys(answers).forEach(function (key) {
    const selected = form.querySelector("input[name='" + key + "']:checked");
    if (selected && selected.value === answers[key]) {
      score += 1;
    } else {
      misses.push(key.toUpperCase() + ": " + explanations[key]);
    }
  });

  const advice = score === Object.keys(answers).length
    ? "満点です。最後に説明課題で自分の言葉に変換しましょう。"
    : "間違えた問題を復習し、AIに自分の理解を添削してもらいましょう。";

  result.innerHTML = "結果: " + score + " / " + Object.keys(answers).length + "<br>" + advice + (misses.length ? "<br><br>復習:<br>" + misses.join("<br>") : "");
});
