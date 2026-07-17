function FeatureBox({ label = 'Feature', content }) {
  return (
    <div className="feature-box">
      {content ?? label}
    </div>
  );
}

function Header({ featureContent }) {
  return (
    <header className="header">
      <nav className="header-nav">
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
      <FeatureBox content={featureContent} />
    </header>
  );
}

export default Header;
