import React, { useState } from "react";

const resources = [
  {
    category: "News report",
    title: "News about Liang Jiecai (Jacky)",
    description:
      "A report on a fatal attack in the New York subway and its impact on Asian American communities. Read the original article for details and updates.",
    source: "The Guardian",
    url: "https://www.theguardian.com/us-news/2026/dec/10/new-york-subway-killing-chef-asian-americans",
  },
  {
    category: "News & legal update",
    title: "News about Huang Shaoling",
    description:
      "An indictment announcement from the Queens District Attorney’s Office. An indictment is an allegation, not a finding of guilt; please refer to the original source for updates.",
    source: "Queens District Attorney’s Office",
    url: "https://queensda.org/defendant-indicted-on-first-degree-murder-charges-for-stabbing-death-of-woman-in-massage-parlor/",
  },
  {
    category: "Research",
    title: "Discrimination experienced by the Dutch Chinese community",
    description:
      "A University of Amsterdam article about research on discrimination experienced by people of Chinese background in the Netherlands.",
    source: "University of Amsterdam",
    url: "https://www.uva.nl/en/news/2024/half-of-dutch-people-of-chinese-background-experience-discrimination?cb",
  },
  {
    category: "Research report",
    title: "Racism against East and Southeast Asians in the Netherlands",
    description:
      "The report Out of the Shadows focuses on racism affecting East and Southeast Asian communities in the Netherlands.",
    source: "Meldpunt Discriminatie Regio Amsterdam (MDRA)",
    url: "https://mdra.nl/en/out-of-the-shadows-racism-in-east-and-south-east-asia/",
  },
];

const participationUrl =
  "https://uva.fra1.qualtrics.com/jfe/form/SV_0iVW4nu2SmsXVl4";

export default function App() {
  const [enteredUrl, setEnteredUrl] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  function generateQr() {
    try {
      const parsedUrl = new URL(enteredUrl.trim());

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Invalid URL");
      }

      setQrUrl(parsedUrl.href);
    } catch {
      window.alert(
        "Please enter your public website address, starting with https://"
      );
    }
  }

  const qrImage = qrUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(qrUrl)}`
    : "";

  return (
    <div className="page">
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .page {
          min-height: 100vh;
          background: #f7f5f0;
          color: #25251f;
          font-family: Arial, Helvetica, sans-serif;
        }
        .topbar {
          padding: 18px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #e6e1d8;
        }
        .brand { font-weight: 700; }
        nav { display: flex; gap: 22px; }
        nav a { color: #555; text-decoration: none; font-size: 14px; }
        .hero { padding: 75px 10%; background: #ece8df; }
        .kicker {
          color: #803e4b;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
        }
        h1 {
          max-width: 800px;
          margin: 18px 0;
          font-size: clamp(38px, 6vw, 66px);
          line-height: 1.1;
        }
        .hero p { max-width: 700px; color: #5d5b55; line-height: 1.8; }
        .button {
          display: inline-block;
          margin: 12px 10px 0 0;
          padding: 13px 17px;
          background: #803e4b;
          color: white;
          border-radius: 4px;
          text-decoration: none;
          border: 0;
          cursor: pointer;
          font-size: 14px;
        }
        .button.light { background: white; color: #333; }
        section.content { padding: 55px 10%; }
        h2 { font-size: 30px; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
        .card {
          padding: 24px;
          background: white;
          border: 1px solid #e7e3dc;
          border-radius: 5px;
        }
        .tag {
          color: #803e4b;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
        }
        .card h3 { font-size: 20px; line-height: 1.4; }
        .card p, .research p { color: #66665f; line-height: 1.7; }
        .source { color: #888; font-size: 12px; }
        .read-link { color: #803e4b; font-weight: 700; }
        .research {
          margin: 0 10% 55px;
          padding: 30px;
          background: #263c37;
          color: white;
          border-radius: 5px;
        }
        .research .kicker { color: #bcd1c6; }
        .research p { color: #e0e5e1; }
        .qr {
          display: grid;
          grid-template-columns: 1fr 220px;
          align-items: center;
          gap: 25px;
          padding: 25px;
          background: white;
          border: 1px solid #e7e3dc;
          border-radius: 5px;
        }
        .qr input {
          width: min(100%, 480px);
          padding: 13px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
        }
        .qr img { width: 180px; height: 180px; }
        footer {
          padding: 24px 10%;
          border-top: 1px solid #e6e1d8;
          color: #777;
          font-size: 12px;
          line-height: 1.6;
        }
        @media (max-width: 700px) {
          .topbar { padding: 16px 5%; }
          nav { gap: 10px; }
          nav a { font-size: 12px; }
          .hero { padding: 52px 7%; }
          section.content { padding: 42px 7%; }
          .grid, .qr { grid-template-columns: 1fr; }
          .research { margin: 0 7% 42px; padding: 24px; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">Asian Stories · Resource Hub</div>
        <nav aria-label="Main navigation">
          <a href="#resources">Resources</a>
          <a href="#research">Research</a>
          <a href="#share">Share</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="kicker">Learn · Listen · Share</div>
          <h1>Make anti-Asian discrimination impossible to ignore.</h1>
          <p>
            A collection of news, research and opportunities related to
            anti-Asian racism and discrimination, with a particular focus on
            East and Southeast Asian communities in the Netherlands. Explore
            the resources, read the original sources and share them with others.
          </p>
          <a className="button" href="#resources">Explore resources</a>
          <a className="button light" href="#research">Research participation</a>
        </section>

        <section className="content" id="resources">
          <div className="kicker">Collected resources</div>
          <h2>News, research & reports</h2>
          <div className="grid">
            {resources.map((item) => (
              <article className="card" key={item.title}>
                <div className="tag">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="source">Source: {item.source}</div>
                <p>
                  <a
                    className="read-link"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read original ↗
                  </a>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="research" id="research">
          <div className="kicker">Research participation</div>
          <h2>Contribute to research on anti-Asian discrimination</h2>
          <p>
            A Research Master’s student is conducting a thesis on Asian
            people’s responses to anti-Asian discrimination in the Netherlands.
            If you are interested in contributing, please read the study
            information and participation details at the link.
          </p>
          <a
            className="button light"
            href={participationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Participation information ↗
          </a>
        </section>

        <section className="content" id="share">
          <div className="qr">
            <div>
              <div className="kicker">Share this page</div>
              <h2>Create a QR code</h2>
              <p>
                After publishing this website, paste its public URL below.
                The QR code will link directly to this page.
              </p>
              <input
                type="url"
                value={enteredUrl}
                onChange={(event) => setEnteredUrl(event.target.value)}
                placeholder="https://your-site.vercel.app"
                aria-label="Public website URL"
              />
              <br />
              <button className="button" onClick={generateQr}>
                Generate QR code
              </button>
              <p className="source">
                The QR image is created by a third-party service. Enter the
                published website URL, not a localhost or preview address.
              </p>
            </div>

            <div>
              {qrImage ? (
                <>
                  <a href={qrImage} target="_blank" rel="noopener noreferrer">
                    <img src={qrImage} alt="QR code for this website" />
                  </a>
                  <br />
                  <a href={qrImage} target="_blank" rel="noopener noreferrer">
                    Open QR image to save
                  </a>
                </>
              ) : (
                <p className="source">Your QR code will appear here.</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer>
        Resources link to external sources. This page is for sharing and does
        not independently verify every report or research finding.
      </footer>
    </div>
  );
}
