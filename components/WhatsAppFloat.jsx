export default function WhatsAppFloat() {
  const phone = "6287802102002"; 
  const message = "Halo, saya mau konsultasi. Bisa dibantu?";
  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      title="Chat via WhatsApp"
      className="
        fixed
        bottom-6 right-6
        z-[9999]
        h-14 w-14
        rounded-full
        bg-green-500
        shadow-xl
        flex items-center justify-center
        hover:bg-green-600
        transition
      "
      style={{
        // biar gak ketiban elemen lain yang kadang punya transform/stacking context
        transform: "translateZ(0)",
      }}
    >
      {/* WhatsApp Logo (SVG) */}
      <svg
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="white"
        aria-hidden="true"
      >
        <path d="M19.11 17.44c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.18.28-.71.9-.87 1.08-.16.18-.32.2-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.63-1.54-1.9-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.28-.46.09-.18.05-.35-.02-.5-.07-.14-.62-1.5-.85-2.06-.22-.53-.45-.46-.62-.47h-.53c-.18 0-.46.07-.71.35-.25.28-.94.92-.94 2.24s.97 2.6 1.11 2.78c.14.18 1.9 2.9 4.61 4.07.64.28 1.14.45 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.64-.67 1.87-1.32.23-.64.23-1.19.16-1.32-.07-.12-.25-.2-.53-.34z" />
        <path d="M26.67 5.33A14.62 14.62 0 0 0 16.02 1C8.1 1 1.67 7.43 1.67 15.35c0 2.53.66 5 1.92 7.18L1.55 31l8.66-2.27a14.3 14.3 0 0 0 5.8 1.25h.01c7.92 0 14.35-6.43 14.35-14.35 0-3.83-1.49-7.42-4.04-10.3zM16.02 27.5h-.01c-1.96 0-3.88-.53-5.56-1.52l-.4-.24-5.14 1.35 1.37-5.01-.26-.41a11.9 11.9 0 0 1-1.82-6.34c0-6.57 5.35-11.92 11.92-11.92 3.18 0 6.17 1.24 8.42 3.49a11.86 11.86 0 0 1 3.5 8.43c0 6.57-5.35 11.92-11.92 11.92z" />
      </svg>
    </a>
  );
}