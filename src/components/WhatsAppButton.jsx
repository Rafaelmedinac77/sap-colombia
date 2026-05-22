export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/34631604879?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20los%20cursos%20SAP"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-green-500 px-6 py-4 font-bold text-white shadow-2xl transition hover:scale-105 hover:bg-green-600"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M20.52 3.48A11.79 11.79 0 0 0 12.05 0C5.42 0 .05 5.37.05 12c0 2.11.55 4.18 1.59 6L0 24l6.16-1.61A11.95 11.95 0 0 0 12.05 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.2-3.53-8.52zM12.05 21.8c-1.82 0-3.61-.49-5.18-1.42l-.37-.22-3.66.96.98-3.57-.24-.37a9.74 9.74 0 1 1 8.47 4.62zm5.37-7.32c-.29-.15-1.73-.85-2-.95-.27-.1-.47-.15-.67.15-.2.29-.77.95-.94 1.15-.17.2-.35.22-.64.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.11 3.22 5.11 4.52.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.73-.71 1.97-1.4.24-.69.24-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      </svg>
      WhatsApp
    </a>
  );
}
