/*
  Editable demo content. Changing these values updates every matching field.
  This is a visual mockup only and does not check a real Microsoft credential.
*/
const credential = {
  name: "Mohitha Venugopal",
  issuedDate: "14 December 2026",
  earnedDate: "14 December 2026",
  expiresDate: "15 December 2028",
  credentialId: "15F4926455E9697F",
  certificationNumber: "58523F-6F519A"
};

const initials = credential.name
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part[0] || "")
  .join("")
  .toUpperCase();

document.querySelectorAll("[data-field]").forEach((element) => {
  const key = element.dataset.field;
  if (key === "initials") {
    element.textContent = initials;
  } else if (Object.prototype.hasOwnProperty.call(credential, key)) {
    element.textContent = credential[key];
  }
});
