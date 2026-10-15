import { delay, makeCounter } from "./utils.js";

const nextConfirmation = makeCounter();

document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-day]");

  if (!button) return;

  const row = button.closest("tr");
  if (!row) return;

  const status = document.querySelector("#booking-status");
  if (!status) return;

  row.classList.toggle("selected");

  const isBooked = row.classList.contains("selected");

  button.textContent = isBooked ? "Booked" : "Book";

  const bookedRows = document.querySelectorAll(
    "#schedule tbody tr.selected",
  ).length;

  const confirmationNumber = nextConfirmation();

  status.textContent = "Processing your request...";

  await delay(1000);

  status.textContent = isBooked
    ? `Confirmation #${confirmationNumber}: ${button.dataset.day} selected. Total booked rows: ${bookedRows}.`
    : `Confirmation #${confirmationNumber}: ${button.dataset.day} deselected. Total booked rows: ${bookedRows}.`;
});
