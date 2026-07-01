function Footer() {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-cyan-800 text-white p-4">
      <aside>
        <p>Copyright ©{new Date().getFullYear()} Habit Tracker| All rights reserved.</p>
      </aside>
    </footer>
  );
}

export default Footer;