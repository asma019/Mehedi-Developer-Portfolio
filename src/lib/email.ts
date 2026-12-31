// Build-time email obfuscation. The address never appears in the HTML or the
// JS bundle: templates print the XOR-91 hex, and the browser decodes it at
// runtime before wiring up links and the contact form.
const KEY = 91;

export function enc(str: string): string {
  let out = "";
  for (let i = 0; i < str.length; i++) {
    out += (str.charCodeAt(i) ^ KEY).toString(16).padStart(2, "0");
  }
  return out;
}
