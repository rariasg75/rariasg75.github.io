/*
  STORE LINKS
  When Sunk It! is on the App Store, write its Apple ID (only the digits) in appStoreId.
  Every "Coming soon" label on the site then becomes a download button.
  testFlight is optional: a public TestFlight link, shown on the invitation page until the app is on the App Store.
*/
const SUNK_IT = { appStoreId: "", testFlight: "" };

const storeUrl = SUNK_IT.appStoreId && `https://apps.apple.com/app/id${SUNK_IT.appStoreId}`;
for (const place of document.querySelectorAll("[data-store]")) {
  const url = storeUrl || (place.dataset.store === "invite" && SUNK_IT.testFlight);
  if (!url) continue;
  const link = document.createElement("a");
  link.className = "btn";
  link.href = url;
  link.textContent = storeUrl ? "Download on the App Store" : "Get the beta on TestFlight";
  place.replaceChildren(link);
}

const copy = async (button, text) => {
  const label = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied"; }
  catch { button.textContent = "Press and hold the text to copy it"; }
  setTimeout(() => { button.textContent = label; }, 2500);
};
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", () => copy(button, document.querySelector(button.dataset.copy).textContent.trim()));
}
