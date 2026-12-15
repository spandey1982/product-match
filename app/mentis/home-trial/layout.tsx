import type { Metadata } from "next";
import "./home-trial.css";

const TITLE = "Mentis: creative sessions at home, share your feedback";
const DESCRIPTION =
  "Mentis is exploring guided creative sessions at home for ages 6–14. We're gathering feedback to shape our first local trial. Sessions aren't open for booking yet.";

// Flyer destination: kept out of search results and overriding the site-wide
// root metadata so the page stands alone.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  openGraph: { type: "website", siteName: "Mentis", locale: "en_IN", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function HomeTrialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ht">
      {children}
    </div>
  );
}
