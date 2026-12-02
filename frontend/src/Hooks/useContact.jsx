export const apiBaseUrl = import.meta.env.VITE_BASE_URL?.trim().replace(/\/+$/, "") ||
  (import.meta.env.DEV ? "http://localhost:5000" : "");

export async function sendContact(submission) {
  let response;
  try {
    response = await fetch(apiBaseUrl + "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
      // A free Render API service can take about a minute to wake up.
      signal: AbortSignal.timeout(import.meta.env.PROD ? 75000 : 12000),
    });
  } catch {
    throw new Error("Could not reach the contact service. Please try again.");
  }

  if (response.status === 429) {
    throw new Error("Too many attempts. Please try again in a few minutes.");
  }
  if (response.status === 400 || response.status === 413) {
    throw new Error("Please check your email address and keep your message within the field limits.");
  }
  if (response.status !== 201) {
    throw new Error("Your message could not be sent. Please try again.");
  }
}
