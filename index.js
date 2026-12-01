// Root entrypoint for OpenCode v2 directory-form plugin registration.
// V2 hosts require config plugin entries to be directories with an
// index entrypoint; npm/git installs resolve via package.json `main`,
// this file only serves the local directory form.
export { default } from "./.opencode/plugins/agile-pm.js";
