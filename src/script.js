// ---------- Cities for the From / To dropdowns ----------
const CITIES = [
    "New Delhi", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad",
    "Goa", "Jaipur", "Kochi", "Lucknow", "Pune", "Ahmedabad",
  ];
  
  // Date n days from today as yyyy-mm-dd
  function inDays(n) {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  }
  
  // ---------- Mobile menu ----------
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".menu-toggle");
  
  menuToggle.addEventListener("click", () => {
    const open = navbar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
  
  // ---------- Tabs (Flights / Buses / Bills) ----------
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");
  
  function openTab(name) {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${name}`));
  }
  
  tabs.forEach((tab) => tab.addEventListener("click", () => openTab(tab.dataset.tab)));
  
  document.querySelectorAll("[data-open-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      openTab(link.dataset.openTab);
      navbar.classList.remove("open");
    });
  });
  
  // ---------- From / To dropdowns + swap button ----------
  function fillCities(select, selected, exclude) {
    select.innerHTML = CITIES.filter((c) => c !== exclude)
      .map((c) => `<option${c === selected ? " selected" : ""}>${c}</option>`)
      .join("");
  }
  
  document.querySelectorAll(".from-to").forEach((group, i) => {
    const fromSel = group.querySelector(".city-from");
    const toSel = group.querySelector(".city-to");
    let from = "New Delhi";
    let to = i === 0 ? "Mumbai" : "Jaipur";
  
    function render() {
      fillCities(fromSel, from, to);
      fillCities(toSel, to, from);
    }
    render();
  
    fromSel.addEventListener("change", () => { from = fromSel.value; render(); });
    toSel.addEventListener("change", () => { to = toSel.value; render(); });
  
    group.querySelector(".swap-btn").addEventListener("click", () => {
      [from, to] = [to, from];
      render();
    });
  });
  
  // ---------- Flights: one way / round trip + dates ----------
  const flightForm = document.getElementById("panel-flights");
  const departInput = flightForm.elements.depart;
  const returnInput = flightForm.elements.return;
  const returnField = flightForm.querySelector(".return-field");
  const datesBox = flightForm.querySelector(".dates");
  
  departInput.value = inDays(5);
  departInput.min = inDays(0);
  returnInput.value = inDays(8);
  returnInput.min = departInput.value;
  
  departInput.addEventListener("change", () => {
    returnInput.min = departInput.value;
    if (returnInput.value < departInput.value) returnInput.value = departInput.value;
  });
  
  flightForm.querySelectorAll('input[name="trip"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const round = flightForm.elements.trip.value === "round";
      returnField.hidden = !round;
      datesBox.classList.toggle("round", round);
      flightForm.querySelector(".flight-grid").classList.toggle("round", round);
    });
  });
  
  flightForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = flightForm.elements;
    const round = f.trip.value === "round";
    // TODO: replace with your flight search API
    alert(
      `Searching ${round ? "round-trip" : "one-way"} flights\n` +
      `${f.from.value} → ${f.to.value}\n` +
      `${f.depart.value}${round ? " – " + f.return.value : ""}\n` +
      `${f.adults.value} Adult(s), ${f.cabin.value}`
    );
  });
  
  // ---------- Buses ----------
  const busForm = document.getElementById("panel-buses");
  busForm.elements.date.value = inDays(1);
  busForm.elements.date.min = inDays(0);
  
  busForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = busForm.elements;
    // TODO: replace with your bus search API
    alert(`Searching buses\n${f.from.value} → ${f.to.value} on ${f.date.value}`);
  });
  
  // ---------- Bills & Utilities ----------
  const billForm = document.getElementById("panel-bills");
  const billTypes = billForm.querySelectorAll(".bill-type");
  const billLabel = billForm.querySelector(".bill-label");
  const billInput = billForm.querySelector(".bill-input");
  const billIcon = billForm.querySelector(".bill-icon use");
  const billBtnText = billForm.querySelector(".bill-btn-text");
  let billType = "Mobile Recharge";
  
  billTypes.forEach((btn) => {
    btn.addEventListener("click", () => {
      billTypes.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      billType = btn.textContent.trim();
      const field = btn.dataset.field;
      billLabel.textContent = field;
      billInput.placeholder = `Enter ${field.toLowerCase()}`;
      billInput.inputMode = btn.dataset.icon === "smartphone" ? "numeric" : "text";
      billIcon.setAttribute("href", `#i-${btn.dataset.icon}`);
      billBtnText.textContent = btn.dataset.icon === "smartphone" ? "Proceed to Recharge" : "Fetch Bill";
      billInput.value = "";
      billInput.focus();
    });
  });
  
  billForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // TODO: replace with your bill-fetch / recharge API
    alert(`Fetching ${billType} bill for ${billInput.value}`);
  });
  
  // ---------- Footer year ----------
  document.getElementById("year").textContent = new Date().getFullYear();