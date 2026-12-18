!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
window.fbq('init', '1668956884719281');
window.fbq('track', 'PageView');

const pageUrl = new URL(window.location.href);
const isSuccessfulFormRedirect =
  pageUrl.searchParams.get("form") === "success" &&
  (pageUrl.pathname === "/" ||
    pageUrl.pathname === "/contact" ||
    pageUrl.pathname === "/consultation");

if (isSuccessfulFormRedirect) {
  const formStatus = document.querySelector("[data-form-status]");

  if (formStatus) {
    formStatus.textContent = "Thanks, your enquiry has been sent.";
  }

  window.fbq("track", "Lead");
  pageUrl.searchParams.delete("form");
  window.history.replaceState({}, "", pageUrl.toString());
}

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
