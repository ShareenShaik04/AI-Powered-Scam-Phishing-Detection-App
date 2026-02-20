export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-red-600" />
          <span className="font-bold text-lg text-gray-900">AI Scam Detector</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <a className="hover:text-red-600" href="#">Home</a>
          <a className="hover:text-red-600" href="#">History</a>
          <a className="hover:text-red-600" href="#">About</a>
        </nav>

        <button className="text-sm bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
          Report a Scam
        </button>
      </div>
    </header>
  );
}
