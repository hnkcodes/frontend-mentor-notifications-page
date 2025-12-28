const readButton = document.querySelector(".read-button");
const unreadNumber = document.querySelector(".unread-number");
const listItems = document.querySelectorAll(".notification-list-item");
const unreadMarks = document.querySelectorAll(".unread-mark");

readButton.addEventListener("click", () => {
  listItems.forEach((list) => list.classList.remove("unread"));
  unreadMarks.forEach((mark) => mark.classList.remove("unread"));

  unreadNumber.textContent = 0;
});
