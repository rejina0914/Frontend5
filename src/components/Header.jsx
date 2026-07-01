function Header() {
  return (
    <header className="navbar h-24 bg-cyan-700 text-white shadow-lg px-8">
      <a 
      href="/"
        className="btn btn-ghost text-2xl sm:text-4xl font-bold normal-case text-white hover:bg-cyan-700"
      > Habit Tracker
      </a>
    </header>
  );
}

export default Header;