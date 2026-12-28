// Uruchomienie: node Backend/tests/validation.test.mjs
import { readFileSync } from 'node:fs'
import { sanitizeText, validateField, ALLOWED_PACKAGES } from '../../Frontend/src/utils/validators.js'
import { PACKAGE_OPTIONS } from '../../Frontend/src/data/contactData.js'

const cases = JSON.parse(readFileSync(new URL('./validation-cases.json', import.meta.url), 'utf8'))
let failed = 0

for (const { field, value, valid } of cases) {
  const error = validateField(field, { [field]: sanitizeText(value) })
  if ((error === undefined) !== valid) {
    failed++
    console.error(`BŁĄD ${field} ${JSON.stringify(value)}: oczekiwano valid=${valid}, wynik: ${error}`)
  }
}
if (JSON.stringify(PACKAGE_OPTIONS.map((p) => p.value)) !== JSON.stringify(ALLOWED_PACKAGES)) {
  failed++
  console.error('BŁĄD kafelki pakietów różnią się od listy dozwolonych')
}
console.log(`JS: ${cases.length} przypadków, błędów: ${failed}`)
process.exit(failed ? 1 : 0)
