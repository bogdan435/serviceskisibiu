export default function WhatsAppButton() {
  const phone = "407XXXXXXXX"; // pui peste 2 zile

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      className="fixed bottom-6 left-6 z-50 rounded-full bg-white px-5 py-3 text-sm text-black shadow-lg hover:scale-105"
    >
      WhatsApp
    </a>
  );
}
