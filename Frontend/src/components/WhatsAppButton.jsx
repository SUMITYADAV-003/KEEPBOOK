import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a href="https://wa.me/919073323070" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600">
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppButton;
