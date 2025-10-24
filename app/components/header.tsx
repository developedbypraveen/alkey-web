export default function Header() {
  return (
    <header className="text-center py-16 px-4">
      <div className="flex flex-col items-center space-y-4">
        {/* Logo and TEST text */}
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-gray-600 text-sm font-medium">
            <img src="/assets/images/logo.svg" alt="Alkey logo" />
          </span>
        </div>
        
        {/* Main Title */}
        <h1 className="text-6xl font-bold text-gray-800 mb-2">
          alkye
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-600 text-lg">
          The easiest test you will ever do
        </p>
      </div>
    </header>
  );
}
