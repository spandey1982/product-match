import type { ReactNode } from "react";
import { enquiryUrl, getWhatsappNumber, type EnquiryTopic } from "@/lib/mentis-home/config";

/**
 * Every call to action on the page. There is no booking system, so each one
 * is an early-access enquiry: WhatsApp with a prefilled message when an
 * approved number is configured, otherwise a jump to the on-page enquiry
 * section, which states plainly that the channel is not open yet.
 */
export function EnquireLink({
  topic = "area",
  className,
  children,
}: {
  topic?: EnquiryTopic;
  className?: string;
  children: ReactNode;
}) {
  const url = enquiryUrl(getWhatsappNumber(), topic);
  if (!url) {
    return (
      <a href="#enquire" className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="mh-sr"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
