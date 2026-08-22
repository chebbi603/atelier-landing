/**
 * Site Configuration
 * Environment-configurable variables for contact links, social URLs, and location labels.
 */

export const siteConfig = {
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || "hello@atelier.studio",
  calendarUrl: import.meta.env.VITE_CALENDAR_URL || "",
  contactDestination:
    import.meta.env.VITE_CONTACT_DESTINATION ||
    import.meta.env.VITE_CALENDAR_URL ||
    (import.meta.env.VITE_CONTACT_EMAIL
      ? `mailto:${import.meta.env.VITE_CONTACT_EMAIL}`
      : "mailto:hello@atelier.studio"),
  linkedinUrl:
    import.meta.env.VITE_LINKEDIN_URL ||
    "https://www.linkedin.com/company/atelier-ai",
  locationLabel: import.meta.env.VITE_LOCATION_LABEL || "ATELIER - EUROPE",
};

export default siteConfig;
