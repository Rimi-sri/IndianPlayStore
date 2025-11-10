import Head from 'next/head'

export default function Home() {
  return (
    <div style={{fontFamily: 'Inter, system-ui, -apple-system, Roboto, "Helvetica Neue", Arial', padding: 24}}>
      <Head>
        <title>Indian Play Store - Prototype</title>
      </Head>

      <main>
        <h1>Indian Play Store (Prototype)</h1>
        <p>A curated platform for Indian apps — demo frontend.</p>

        <section style={{marginTop: 24}}>
          <h2>Quick links</h2>
          <ul>
            <li>App listing: <code>/apps</code> (to be implemented)</li>
            <li>Developer dashboard: <code>/developer</code> (to be implemented)</li>
            <li>Chat: <code>/chat</code> (to be implemented)</li>
          </ul>
        </section>

        <section style={{marginTop: 24}}>
          <h2>API</h2>
          <p>Backend API (sample): <code>http://localhost:4000/apps</code></p>
        </section>

        <footer style={{marginTop: 48, color: '#666'}}>
          <small>Starter created by project skeleton script</small>
        </footer>
      </main>
    </div>
  )
}
