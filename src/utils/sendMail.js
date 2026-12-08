/*
 * Website forms are mailed through FormSubmit (https://formsubmit.co), which
 * needs no account or server. The very first message to a new address only
 * triggers an activation email: click "Activate Form" in it once, and every
 * message after that arrives in the inbox.
 *
 * Change ENQUIRY_EMAIL to change who receives the messages.
 */
export const ENQUIRY_EMAIL = 'careers@udsarch.com'

export async function sendMail(subject, fields) {
    const response = await fetch(`https://formsubmit.co/ajax/${ENQUIRY_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // A field named "email" becomes the reply-to address
        body: JSON.stringify({ _subject: subject, _template: 'table', ...fields }),
        signal: AbortSignal.timeout(20000),
    })

    const result = await response.json().catch(() => null)
    if (!response.ok || String(result?.success) !== 'true') {
        throw new Error(result?.message || `Mail not sent (${response.status})`)
    }
}
