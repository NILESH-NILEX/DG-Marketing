!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
const leadMatchStorageKey = "meta_lead_match";
const pageUrl = new URL(window.location.href);
const isSuccessfulFormRedirect =
  pageUrl.searchParams.get("form") === "success" &&
  (pageUrl.pathname === "/" ||
    pageUrl.pathname === "/contact" ||
    pageUrl.pathname === "/consultation");

let leadMatch = null;

if (isSuccessfulFormRedirect) {
  const storedLeadMatch = window.sessionStorage.getItem(leadMatchStorageKey);
  window.sessionStorage.removeItem(leadMatchStorageKey);

  if (storedLeadMatch) {
    try {
      leadMatch = JSON.parse(storedLeadMatch);
    } catch (error) {
      console.error("Unable to read Meta lead matching data.", error);
    }
  }
}

const userData = {};

["em", "fn", "ln"].forEach((key) => {
  if (leadMatch && typeof leadMatch[key] === "string" && leadMatch[key].trim()) {
    userData[key] = leadMatch[key].trim().toLowerCase();
  }
});

if (Object.keys(userData).length) {
  window.fbq("init", "1668956884719281", userData);
} else {
  window.fbq('init', '1668956884719281');
}
window.fbq('track', 'PageView');

if (isSuccessfulFormRedirect) {
  const formStatus = document.querySelector("[data-form-status]");

  if (formStatus) {
    formStatus.textContent = "Thanks, your enquiry has been sent.";
  }

  window.fbq("track", "Lead");
  pageUrl.searchParams.delete("form");
  window.history.replaceState({}, "", pageUrl.toString());
}

document.addEventListener("submit", (event) => {
  const form = event.target;

  if (!(form instanceof HTMLFormElement) || form.action !== "https://script.google.com/macros/s/AKfycbwH0nBerObQAessWnD5CYv1-eO-qsRpmtCKYrH4FYnDhtuPcjMAfHHhz3TE8RpdOdeYeg/exec") {
    return;
  }

  const fields = Array.from(form.elements);
  const getValue = (...names) => {
    const field = fields.find((item) =>
      names.includes(item.name.trim().toLowerCase().replace(/[\s-]+/g, "_"))
    );

    return field ? field.value.trim().toLowerCase() : "";
  };
  const email = getValue("email");
  const firstName = getValue("first_name");
  const lastName = getValue("last_name");
  const fullName = getValue("name", "full_name");
  const [fullNameFirst = "", ...fullNameLast] = fullName.split(/\s+/);
  const leadMatch = {
    em: email,
    fn: firstName || fullNameFirst,
    ln: lastName || fullNameLast.join(" "),
  };
  const normalizedLeadMatch = Object.fromEntries(
    Object.entries(leadMatch).filter(([, value]) => value)
  );

  if (Object.keys(normalizedLeadMatch).length) {
    window.sessionStorage.setItem(leadMatchStorageKey, JSON.stringify(normalizedLeadMatch));
  } else {
    window.sessionStorage.removeItem(leadMatchStorageKey);
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  const emailLink = target instanceof Element && target.closest('a[href^="mailto:"]');

  if (emailLink) {
    window.fbq("track", "Contact");
  }
});

const planSelect = document.getElementById("consult-plan");

if (planSelect) {
  document.querySelectorAll(".pricing-button[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      planSelect.value = button.dataset.plan;
    });
  });
}
