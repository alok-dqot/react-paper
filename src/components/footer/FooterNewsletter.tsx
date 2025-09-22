export default function FooterNewsletter() {
  return (
    <div className="footer-newsletter">
      <h3>Subscribe to Our Newsletter</h3>
      <p>Get weekly updates, articles, and CA student resources straight to your inbox.</p>

      <form className="footer-newsletter__form">
        <input type="email" placeholder="Enter your email" />
        <button type="submit">Subscribe</button>
      </form>
    </div>
  );
}
