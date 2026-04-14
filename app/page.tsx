export default function Home() {
  return (
    <main>
      <div className="container">
        <h1>Welcome to Next.js</h1>
        <p>
          A simplified, high-performance web application foundation. 
          Built with speed and premium aesthetics in mind.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a 
            href="https://nextjs.org/docs" 
            target="_blank" 
            className="button"
          >
            Read the Docs
          </a>
          <a 
            href="https://github.com/vercel/next.js" 
            target="_blank" 
            className="button"
            style={{ backgroundColor: 'var(--muted)', color: 'var(--foreground)' }}
          >
            Star on GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
