export const GA_ID = process.env.NEXT_PUBLIC_GA_ID!;

const isProd = process.env.NODE_ENV === "production";

export const trackHomePageView = () => {
  if (!isProd || typeof window === "undefined" || !window.gtag) return;

  if (window.location.pathname === "/") {
    window.gtag("event", "page_view", {
      page_title: "Home",
      page_location: window.location.href,
      page_path: "/",
    });
  }
};

export const trackResumeDownload = () => {
  if (!isProd || typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "resume_download", {
    event_category: "engagement",
    event_label: "resume_pdf",
  });
};

export const trackEmailClick = () => {
  if (!isProd || typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "email_click", {
    event_category: "contact",
    event_label: "email_me",
  });
};

export const trackSocialClick = (platform: string) => {
  if (!isProd || typeof window === "undefined" || !window.gtag) return;

  window.gtag("event", "social_click", {
    event_category: "social",
    event_label: platform,
  });
};
