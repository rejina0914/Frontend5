function Header() {
  return (
    <header className="navbar h-24 bg-cyan-700 text-white shadow-lg px-8">
      <div className="flex w-full items-center justify-between">
        <a href="/" className="btn btn-ghost text-2xl md:text-3xl font-bold normal-case text-white hover:bg-cyan-700"
        > Habit Tracker
        </a>

      </div>
    </header>
  );
}

export default Header;