import React, { useState } from "react";
import styles from "./Footer.module.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // small client-side validation
    const re = /\S+@\S+\.\S+/;
    if (!re.test(email)) {
      setMsg({ type: "error", text: "Please enter a valid email." });
      return;
    }
    setMsg({ type: "success", text: "Thanks — you are subscribed!" });
    setEmail("");
    // hook here to call your API if you have one
  };

  // Link groups (customize urls)
  const companyLinks = [
    { label: "About Us", to: "/about" },
    { label: "Careers", to: "/careers" },
    { label: "Press", to: "/press" },
    { label: "Blog", to: "/blog" },
  ];

  const helpLinks = [
    { label: "Contact Us", to: "/contact" },
    { label: "Shipping & Delivery", to: "/shipping" },
    { label: "Returns & Refunds", to: "/returns" },
    { label: "FAQ", to: "/faq" },
  ];

  const quickLinks = [
    { label: "Gift Cards", to: "/giftcards" },
    { label: "Offers", to: "/offers" },
    { label: "Stores", to: "/stores" },
    { label: "Track Order", to: "/track" },
  ];

  const categories = [
    { label: "Phones", to: "/?category=phone" },
    { label: "Laptops", to: "/?category=laptop" },
    { label: "Earphones", to: "/?category=earphone" },
    { label: "Accessories", to: "/?category=accessories" },
  ];

  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logo}>mobiles</div>
          <p className={styles.about}>
            Discover best prices on phones, laptops & accessories. Fast shipping
            across India • 24/7 customer support.
          </p>

          <div className={styles.contactRow}>
            <div className={styles.contactItem}>
              <FaMapMarkerAlt className={styles.icon} />
              <div>
                <div className={styles.contactTitle}>Address</div>
                <div className={styles.contactText}>Mumbai, India</div>
              </div>
            </div>

            <div className={styles.contactItem}>
              <FaPhoneAlt className={styles.icon} />
              <div>
                <div className={styles.contactTitle}>Phone</div>
                <div className={styles.contactText}>+91 87570 38530</div>
              </div>
            </div>

            <div className={styles.contactItem}>
              <FaEnvelope className={styles.icon} />
              <div>
                <div className={styles.contactTitle}>Email</div>
                <div className={styles.contactText}>support@mobiles.example</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.linkGrid}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Company</h4>
            <ul>
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.to}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Help & Support</h4>
            <ul>
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.to}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Quick Links</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.to}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Categories</h4>
            <ul>
              {categories.map((l) => (
                <li key={l.label}>
                  <a href={l.to}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.newsletter}>
          <h4 className={styles.groupTitle}>Join our newsletter</h4>
          <p className={styles.newsText}>
            Get exclusive deals, early access and more — unsubscribe anytime.
          </p>

          <form className={styles.form} onSubmit={handleSubscribe}>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              className={styles.input}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              aria-label="Email address"
              required
            />
            <button className={styles.subscribe} type="submit">
              Subscribe
            </button>
          </form>
          

          {msg && (
            <div
              className={
                msg.type === "error" ? styles.msgError : styles.msgSuccess
              }
              role="status"
            >
              {msg.text}
            </div>
          )}

          <div className={styles.social}>
            <a href="facebook" aria-label="Facebook" className={styles.socialBtn}>
              <FaFacebookF />
            </a>
            <a href="facebook" aria-label="Twitter" className={styles.socialBtn}>
              <FaTwitter />
            </a>
            <a href="facebook" aria-label="Instagram" className={styles.socialBtn}>
              <FaInstagram />
            </a>
            <a href="facebook" aria-label="LinkedIn" className={styles.socialBtn}>
              <FaLinkedinIn />
            </a>
            <a href="facebook" aria-label="YouTube" className={styles.socialBtn}>
              <FaYoutube />
            </a>
          </div>

          <div className={styles.payments} aria-hidden>
            {/* simple placeholders — replace with real images if you prefer */}
            <div className={styles.payItem}>Visa</div>
            <div className={styles.payItem}>Master</div>
            <div className={styles.payItem}>RuPay</div>
            <div className={styles.payItem}>UPI</div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} mobiles. All rights reserved.</span>
          <nav className={styles.legalLinks}>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/sitemap">Sitemap</a>
          </nav>
        </div>

        <div className={styles.smallNote}>
          <span>Secure payments • Easy returns • 24/7 Support</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
