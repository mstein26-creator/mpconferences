(function () {
  var form = document.getElementById("booking-form");
  if (!form) return;

  var nameInput = document.getElementById("name");
  var companyInput = document.getElementById("company");
  var emailInput = document.getElementById("email");
  var phoneInput = document.getElementById("phone");
  var attendeesInput = document.getElementById("attendees");
  var room = document.getElementById("room");
  var half = document.getElementById("rental-half");
  var daily = document.getElementById("rental-daily");
  var weekly = document.getElementById("rental-weekly");
  var start = document.getElementById("start-date");
  var end = document.getElementById("end-date");
  var weeks = document.getElementById("weeks");
  var endWrap = document.getElementById("end-wrap");
  var weeksWrap = document.getElementById("weeks-wrap");
  var schedule = document.getElementById("schedule");
  var summary = document.getElementById("form-error");

  var fields = ["name", "company", "email", "phone", "room", "start-date", "end-date", "weeks", "attendees"];

  function todayInVirginia() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }

  function isRealDate(iso) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!match) return false;
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function addDays(iso, days) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    var date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function inclusiveDays(startIso, endIso) {
    var startUtc = Date.parse(startIso + "T00:00:00Z");
    var endUtc = Date.parse(endIso + "T00:00:00Z");
    return Math.round((endUtc - startUtc) / 86400000) + 1;
  }

  function formatLong(iso) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!match) return iso;
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))));
  }

  function isWeekly() {
    return weekly.checked;
  }

  function isHalf() {
    return half.checked;
  }

  function setError(id, message) {
    var node = document.getElementById(id + "-error");
    var input = document.getElementById(id);
    if (node) node.textContent = message || "";
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
    return Boolean(message);
  }

  function clearErrors() {
    fields.forEach(function (id) {
      setError(id, "");
    });
    summary.hidden = true;
    summary.textContent = "";
  }

  function syncRentalFields() {
    var weeklyRental = isWeekly();
    var halfRental = isHalf();
    endWrap.hidden = weeklyRental || halfRental;
    weeksWrap.hidden = !weeklyRental;
    end.required = !weeklyRental && !halfRental;
    weeks.required = weeklyRental;
    weeks.disabled = !weeklyRental;
    if (halfRental && isRealDate(start.value)) end.value = start.value;
    updateSchedule();
  }

  function updateSchedule() {
    if (!isRealDate(start.value)) {
      schedule.hidden = true;
      schedule.textContent = "";
      return;
    }
    if (isHalf()) {
      end.value = start.value;
      schedule.hidden = false;
      schedule.textContent = "Half day on " + formatLong(start.value) + " (up to 4 hours).";
      return;
    }
    if (isWeekly()) {
      var count = Number(weeks.value);
      if (!Number.isInteger(count) || count < 1) {
        schedule.hidden = true;
        return;
      }
      var weeklyEnd = addDays(start.value, count * 7 - 1);
      end.value = weeklyEnd;
      var noun = count === 1 ? "week" : "weeks";
      schedule.hidden = false;
      schedule.textContent =
        formatLong(start.value) + " through " + formatLong(weeklyEnd) + " (" + count + " " + noun + ").";
      return;
    }
    if (!isRealDate(end.value) || end.value < start.value) {
      schedule.hidden = true;
      return;
    }
    var days = inclusiveDays(start.value, end.value);
    schedule.hidden = false;
    schedule.textContent =
      formatLong(start.value) +
      " through " +
      formatLong(end.value) +
      " (" +
      days +
      (days === 1 ? " day" : " days") +
      ").";
  }

  function digits(value) {
    return (value.match(/\d/g) || []).length;
  }

  function validate() {
    clearErrors();
    var errors = [];
    var today = todayInVirginia();

    function fail(id, message) {
      setError(id, message);
      errors.push({ id: id, message: message });
    }

    if (nameInput.value.trim().length < 2) fail("name", "Enter your name.");
    if (companyInput.value.trim().length < 2) fail("company", "Enter your company or organization.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) fail("email", "Enter a valid email address.");
    if (digits(phoneInput.value) < 10) fail("phone", "Enter a phone number with at least 10 digits.");
    if (room.value !== "The Conference Room" && room.value !== "The Suite") fail("room", "Choose a room.");

    if (!isRealDate(start.value)) {
      fail("start-date", "Choose a start date.");
    } else if (start.value < today) {
      fail("start-date", "Start date cannot be in the past.");
    }

    if (isHalf()) {
      if (isRealDate(start.value)) end.value = start.value;
    } else if (isWeekly()) {
      var count = Number(weeks.value);
      if (!Number.isInteger(count) || count < 1 || count > 26) {
        fail("weeks", "Enter 1 to 26 weeks.");
      } else if (isRealDate(start.value)) {
        end.value = addDays(start.value, count * 7 - 1);
      }
    } else if (!isRealDate(end.value)) {
      fail("end-date", "Choose an end date. The same day is fine for a one-day rental.");
    } else if (isRealDate(start.value) && end.value < start.value) {
      fail("end-date", "End date must be on or after the start date.");
    } else if (isRealDate(start.value) && inclusiveDays(start.value, end.value) > 62) {
      fail("end-date", "Daily requests on this form cover up to 62 days. Choose a weekly rental for a longer stay.");
    }

    var attendees = Number(attendeesInput.value);
    if (!Number.isInteger(attendees) || attendees < 1 || attendees > 500) {
      fail("attendees", "Enter the number of attendees.");
    }

    if (errors.length) {
      summary.hidden = false;
      summary.textContent = errors[0].message;
      summary.scrollIntoView({ block: "center" });
      var first = document.getElementById(errors[0].id);
      if (first) first.focus({ preventScroll: true });
      return false;
    }
    return true;
  }

  var today = todayInVirginia();
  start.min = today;
  end.min = today;
  start.addEventListener("change", function () {
    end.min = start.value || today;
    updateSchedule();
  });
  end.addEventListener("change", updateSchedule);
  weeks.addEventListener("input", updateSchedule);
  half.addEventListener("change", syncRentalFields);
  daily.addEventListener("change", syncRentalFields);
  weekly.addEventListener("change", syncRentalFields);

  var params = new URLSearchParams(window.location.search);
  var requested = params.get("room");
  if (requested === "suite") room.value = "The Suite";
  if (requested === "conference-room") room.value = "The Conference Room";

  syncRentalFields();

  form.addEventListener("submit", function (event) {
    if (!validate()) {
      event.preventDefault();
    }
  });
})();
