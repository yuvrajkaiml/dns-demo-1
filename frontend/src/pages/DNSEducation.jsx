export default function DNSEducation() {
  return (
    <div className="dns-page">
      {/* Hero */}
      <div className="dns-hero">
        <h1>🌐 Understanding DNS Attacks</h1>
        <p>
          Learn how DNS works, how attackers exploit it, and how to protect
          yourself.
        </p>
      </div>

      {/* Section 1 — What is DNS */}
      <div className="dns-section">
        <h2>
          <span className="section-number">1</span>
          What is DNS?
        </h2>
        <div className="dns-card">
          <h3>The Internet's Phonebook</h3>
          <p>
            DNS stands for <strong>Domain Name System</strong>. It translates
            human-friendly domain names (like <code>google.com</code>) into
            machine-readable IP addresses (like <code>142.250.80.46</code>).
          </p>
          <div className="info-box">
            <strong>Analogy:</strong> Imagine you want to call your friend. You
            don't memorise their phone number — you just search their name in
            your contacts. DNS does exactly the same thing for websites.
          </div>
        </div>
      </div>

      {/* Section 2 — How DNS Works */}
      <div className="dns-section">
        <h2>
          <span className="section-number">2</span>
          How DNS Works — Step by Step
        </h2>
        <div className="dns-steps">
          <div className="dns-step">
            <div className="step-number">1</div>
            <div className="step-text">
              <strong>You type a URL</strong> — Your browser checks its local
              cache for the IP address of the domain.
            </div>
          </div>
          <div className="dns-step">
            <div className="step-number">2</div>
            <div className="step-text">
              <strong>Ask the DNS Resolver</strong> — If not cached, your
              computer asks a DNS resolver (usually from your ISP or set to
              8.8.8.8).
            </div>
          </div>
          <div className="dns-step">
            <div className="step-number">3</div>
            <div className="step-text">
              <strong>Root Server</strong> — The resolver asks a Root DNS Server
              which directs it to the correct TLD (Top-Level Domain) server.
            </div>
          </div>
          <div className="dns-step">
            <div className="step-number">4</div>
            <div className="step-text">
              <strong>TLD Server</strong> — The .com TLD server points the
              resolver to the domain's authoritative nameserver.
            </div>
          </div>
          <div className="dns-step">
            <div className="step-number">5</div>
            <div className="step-text">
              <strong>Authoritative Server</strong> — Returns the actual IP
              address (e.g., 142.250.80.46 for google.com).
            </div>
          </div>
          <div className="dns-step">
            <div className="step-number">6</div>
            <div className="step-text">
              <strong>Browser connects</strong> — Your browser connects to the
              IP address and the website loads. The result is cached for faster
              future lookups.
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 — What are DNS Attacks */}
      <div className="dns-section">
        <h2>
          <span className="section-number">3</span>
          What are DNS Attacks?
        </h2>
        <div className="dns-card">
          <p>
            A <strong>DNS attack</strong> is any malicious attempt to exploit
            weaknesses in the DNS system. Since DNS is the backbone of internet
            navigation, attacking it can cause websites to go down, redirect
            users to fake pages, or steal sensitive data.
          </p>
          <div className="warning-box">
            <strong>Analogy:</strong> Imagine someone sneaks into the phone
            company and changes your friend's number so that when you call them,
            you actually reach a scammer who pretends to be your friend. That is
            essentially what a DNS attack does — but for websites.
          </div>
        </div>
      </div>

      {/* Section 4 — Types of Attacks */}
      <div className="dns-section">
        <h2>
          <span className="section-number">4</span>
          Types of DNS Attacks
        </h2>
        <div className="attack-cards">
          <div className="attack-card">
            <h3>1. DNS Hijacking</h3>
            <p>
              Attacker gains control of DNS settings (router, hosts file, or
              registrar) and redirects a domain to a fake IP. Victim types
              "mybank.com" but lands on the attacker's fake login page.
            </p>
          </div>
          <div className="attack-card">
            <h3>2. DNS Spoofing / Cache Poisoning</h3>
            <p>
              Attacker injects a forged DNS response into a resolver's cache.
              All users relying on that resolver get redirected to the
              attacker's server until the TTL expires.
            </p>
          </div>
          <div className="attack-card">
            <h3>3. DNS Amplification (DDoS)</h3>
            <p>
              Attacker sends tiny DNS requests with the victim's spoofed IP.
              DNS servers reply with massive responses, flooding the victim
              with traffic (1 byte → 4000 bytes amplification).
            </p>
          </div>
          <div className="attack-card">
            <h3>4. DNS Tunneling</h3>
            <p>
              Attacker encodes stolen data inside DNS queries. Since DNS
              traffic is usually allowed through firewalls, data is secretly
              exfiltrated without detection.
            </p>
          </div>
          <div className="attack-card">
            <h3>5. NXDOMAIN / DNS Flood</h3>
            <p>
              Attacker floods the DNS server with millions of requests for
              non-existent domains, exhausting server resources and making
              legitimate lookups fail.
            </p>
          </div>
        </div>
      </div>

      {/* Section 5 — Prevention */}
      <div className="dns-section">
        <h2>
          <span className="section-number">5</span>
          How to Prevent DNS Attacks
        </h2>
        <table className="defense-table">
          <thead>
            <tr>
              <th>Attack Type</th>
              <th>Defence / Prevention</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>DNS Hijacking</strong></td>
              <td>
                Use strong passwords on router &amp; registrar. Enable 2FA.
                Restrict hosts file permissions.
              </td>
            </tr>
            <tr>
              <td><strong>DNS Spoofing</strong></td>
              <td>
                Enable DNSSEC to cryptographically verify DNS records. Use
                encrypted DNS (DoH / DoT).
              </td>
            </tr>
            <tr>
              <td><strong>DNS Amplification</strong></td>
              <td>
                Use rate limiting. Block open resolvers. Deploy Cloudflare or
                Akamai DDoS protection.
              </td>
            </tr>
            <tr>
              <td><strong>DNS Tunneling</strong></td>
              <td>
                Monitor DNS query lengths. Block unusual DNS patterns with
                firewall / IDS.
              </td>
            </tr>
            <tr>
              <td><strong>NXDOMAIN Flood</strong></td>
              <td>
                Rate limiting on DNS server. Use Anycast DNS. Deploy traffic
                scrubbing services.
              </td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: "28px" }}>
          <div className="dns-card">
            <h3>🔐 DNSSEC — DNS Security Extensions</h3>
            <p>
              Adds a digital signature to DNS records. When your resolver gets
              a DNS response, it verifies the signature to confirm the record
              is authentic and has not been tampered with.
            </p>
          </div>
          <div className="dns-card">
            <h3>🌐 DNS-over-HTTPS (DoH)</h3>
            <p>
              Encrypts DNS queries inside HTTPS traffic. Attackers monitoring
              your network cannot see what domains you are looking up,
              preventing eavesdropping and manipulation.
            </p>
          </div>
          <div className="dns-card">
            <h3>🔒 DNS-over-TLS (DoT)</h3>
            <p>
              Similar to DoH — encrypts DNS queries using TLS encryption.
              Supported by Android, Linux, and modern routers.
            </p>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="info-box" style={{ marginTop: "20px" }}>
        <strong>⚠️ Educational Purpose Only:</strong> All DNS attack
        demonstrations shown during this presentation run entirely on a local
        machine. No real websites, servers, or users are affected. Understanding
        attacks is the first step to building better defences.
      </div>
    </div>
  );
}