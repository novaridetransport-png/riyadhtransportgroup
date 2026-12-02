import { Mail, MessageCircle, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/config/site";

/** Contact strip above the main header. Hidden entirely when contact details are switched off. */
export function TopBar() {
  const { phone, phoneDisplay, email } = site.contact;
  const wa = whatsappUrl("Hello, I would like a quote for a private transfer.");
  if (!phone && !email && !wa) return null;
  const item = "inline-flex min-h-9 items-center gap-2 whitespace-nowrap text-white/85 hover:text-white";
  return (
    <div className="on-dark border-b border-white/10 bg-[#0b1324] text-sm">
      <div className="shell flex items-center justify-between gap-4">
        <p className="hidden text-white/70 lg:block">{site.positioning}</p>
        <ul className="flex w-full items-center justify-between gap-x-3 sm:gap-x-5 lg:w-auto lg:justify-end">
          {email && (
            <li>
              <a href={`mailto:${email}`} className={item} aria-label={`Email ${email}`}>
                <Mail className="size-4 text-gold" aria-hidden="true" />
                <span className="hidden sm:inline">{email}</span>
                <span className="hidden min-[380px]:inline sm:hidden">Email</span>
              </a>
            </li>
          )}
          {phone && (
            <li>
              <a href={`tel:${phone}`} className={item} aria-label={`Call ${phoneDisplay}`}>
                <Phone className="size-4 text-gold" aria-hidden="true" />
                <span>{phoneDisplay}</span>
              </a>
            </li>
          )}
          {wa && (
            <li>
              <a href={wa} target="_blank" rel="noopener noreferrer" className={`${item} rounded-md bg-[#25D366] px-2.5 font-semibold text-[#0b1324] hover:bg-[#1ebe5b] hover:text-[#0b1324]`} aria-label="Chat on WhatsApp">
                <MessageCircle className="size-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
