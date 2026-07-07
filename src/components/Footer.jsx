function Footer() {
  return (
     <footer className="footer footer-center bg-cyan-700 text-white p-4 shadow-md">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} Habit Tracker | All rights reserved.
        </p>
      </aside>
    </footer>
  );
}

export default Footer;