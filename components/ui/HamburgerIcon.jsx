function HamburgerButton({ open, onClick }) {
  return (
    <button className="md:hidden mr-4 text-2xl" onClick={onClick}>
      {open ? "✕" : "☰"}
    </button>
  );
}

export default HamburgerButton;