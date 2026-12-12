import pdf from "../Assets/Mihir_Raj.pdf";

export const EMAIL = "mihirraj779@gmail.com";
export const RESUME_URL = pdf;
export const RESUME_FILENAME = "Mihir_Raj_Resume.pdf";

// Triggers a real file download instead of opening the PDF viewer.
export function downloadResume() {
  const link = document.createElement("a");
  link.href = pdf;
  link.download = RESUME_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function copyEmail() {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(EMAIL);
  }
  // Fallback for non-secure contexts (e.g. opening the dev server over a LAN IP)
  const area = document.createElement("textarea");
  area.value = EMAIL;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  return ok ? Promise.resolve() : Promise.reject(new Error("copy failed"));
}

// mailto silently does nothing when no mail app is configured, so the address
// is copied too and callers can tell the visitor it is on their clipboard.
export function emailMe() {
  // Copy first: once the mail app takes focus, the clipboard write can be rejected
  const copied = copyEmail();
  window.location.href = `mailto:${EMAIL}`;
  return copied;
}
