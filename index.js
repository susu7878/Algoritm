const questionbtn = document.querySelectorAll(".question");

questionbtn.forEach((question) => {
  question.addEventListener("click", function () {
    const answer = question.nextElementSibling;
    const tick = question.querySelector(".tick");
    const hide = question.querySelector(".hide");

    answer.classList.toggle("hife-text");
    tick.classList.toggle("hife-text");
    hide.classList.toggle("hife-text");
  });
});
