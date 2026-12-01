"use client";

import { useContent } from "./LanguageProvider";
import WhatsAppIcon from "./WhatsAppIcon";

type WhatsAppChatProps = {
  inline?: boolean;
};

export default function WhatsAppChat({ inline = false }: WhatsAppChatProps) {
  const c = useContent();

  return (
    <a
      className={inline ? "whatsapp-chat whatsapp-chat--inline" : "whatsapp-chat"}
      href={c.whatsapp.chatUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={c.common.chatAria}
      data-or-text={inline ? c.common.orChatWithUs : undefined}
    >
      <span className="whatsapp-chat__label" aria-hidden="true">
        <span className="whatsapp-chat__label-small">{c.common.needHelp}</span>
        <span className="whatsapp-chat__label-main">{c.common.chatWithUs}</span>
      </span>
      <span className="whatsapp-chat__icon" aria-hidden="true">
        <WhatsAppIcon />
      </span>
    </a>
  );
}
