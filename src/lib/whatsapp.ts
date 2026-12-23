import { academyData } from "@/data/academy";

/** Link that opens a WhatsApp chat with the academy, with the message already typed. */
export function whatsappLink(message: string) {
  const number = academyData.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
