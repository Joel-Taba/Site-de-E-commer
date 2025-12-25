// ===================================
// E-COMMERCE - FOOTER COMPONENT
// Footer functionality
// ===================================

const Footer = {
    // Initialize footer
    init() {
        this.createFooter();
    },

    // Create footer HTML
    createFooter() {
        const footer = document.querySelector('footer');
        if (!footer) return;

        const currentYear = new Date().getFullYear();

        footer.innerHTML = `
      <div class="footer">
        <div class="container">
          <div class="footer-content">
            <!-- About Section -->
            <div class="footer-col">
              <h3 class="footer-title">StyleShop</h3>
              <p class="footer-text">
                Votre destination mode pour toute la famille. Des vêtements de qualité pour homme, femme et enfant.
              </p>
              <div class="footer-social">
                <a href="#" class="social-link" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 0C4.477 0 0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.879V12.89h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.989C16.343 19.128 20 14.991 20 10c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 0C7.284 0 6.944.012 5.878.06 4.813.11 4.086.278 3.45.525a4.92 4.92 0 00-1.772 1.153A4.92 4.92 0 00.525 3.45C.278 4.086.109 4.813.06 5.878.012 6.944 0 7.284 0 10s.012 3.056.06 4.122c.05 1.065.218 1.792.465 2.428a4.92 4.92 0 001.153 1.772 4.92 4.92 0 001.772 1.153c.636.247 1.363.416 2.428.465 1.066.048 1.406.06 4.122.06s3.056-.012 4.122-.06c1.065-.05 1.792-.218 2.428-.465a4.92 4.92 0 001.772-1.153 4.92 4.92 0 001.153-1.772c.247-.636.416-1.363.465-2.428.048-1.066.06-1.406.06-4.122s-.012-3.056-.06-4.122c-.05-1.065-.218-1.792-.465-2.428a4.92 4.92 0 00-1.153-1.772A4.92 4.92 0 0016.55.525C15.914.278 15.187.109 14.122.06 13.056.012 12.716 0 10 0zm0 1.802c2.67 0 2.987.01 4.041.059.976.045 1.505.207 1.858.344.466.182.8.398 1.15.748.35.35.566.684.748 1.15.137.353.3.882.344 1.857.048 1.055.058 1.37.058 4.04 0 2.671-.01 2.987-.058 4.042-.045.975-.207 1.504-.344 1.857a3.097 3.097 0 01-.748 1.15c-.35.35-.684.566-1.15.748-.353.137-.882.3-1.857.344-1.054.048-1.37.058-4.041.058-2.67 0-2.987-.01-4.04-.058-.976-.045-1.505-.207-1.858-.344a3.097 3.097 0 01-1.15-.748 3.098 3.098 0 01-.748-1.15c-.137-.353-.3-.882-.344-1.857-.048-1.055-.058-1.37-.058-4.041 0-2.67.01-2.986.058-4.04.045-.976.207-1.505.344-1.858.182-.466.399-.8.748-1.15.35-.35.684-.566 1.15-.748.353-.137.882-.3 1.857-.344 1.055-.048 1.37-.058 4.041-.058z"/>
                    <path d="M10 13.333a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666zm0-8.468a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zm6.538-.203a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z"/>
                  </svg>
                </a>
                <a href="#" class="social-link" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84"/>
                  </svg>
                </a>
              </div>
            </div>

            <!-- Quick Links -->
            <div class="footer-col">
              <h4 class="footer-heading">Navigation</h4>
              <ul class="footer-links">
                <li><a href="/index.html">Accueil</a></li>
                <li><a href="/pages/catalog.html">Catalogue</a></li>
                <li><a href="/pages/catalog.html?category=homme">Homme</a></li>
                <li><a href="/pages/catalog.html?category=femme">Femme</a></li>
                <li><a href="/pages/catalog.html?category=enfant">Enfant</a></li>
              </ul>
            </div>

            <!-- Customer Service -->
            <div class="footer-col">
              <h4 class="footer-heading">Service Client</h4>
              <ul class="footer-links">
                <li><a href="#contact">Contact</a></li>
                <li><a href="#">Livraison</a></li>
                <li><a href="#">Retours</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Guide des tailles</a></li>
              </ul>
            </div>

            <!-- Contact Info -->
            <div class="footer-col">
              <h4 class="footer-heading">Contact</h4>
              <ul class="footer-contact">
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 0C5.243 0 3 2.243 3 5c0 3.188 5 11 5 11s5-7.812 5-11c0-2.757-2.243-5-5-5zm0 7.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
                  </svg>
                  <span>123 Rue de la Mode, 75001 Paris</span>
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M3.654 1.328a.678.678 0 00-.95-.063L1.4 2.427c-.509.509-.509 1.333 0 1.842.509.509 1.333.509 1.842 0l1.162-1.162a.678.678 0 00.063-.95l-.813-.829zM11.4 9.6l2.894 2.894a1.5 1.5 0 010 2.121l-.707.707a1.5 1.5 0 01-2.121 0L8.572 12.43a6.5 6.5 0 111.828-2.83z"/>
                  </svg>
                  <span>+33 1 23 45 67 89</span>
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M0 4a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H2a2 2 0 01-2-2V4zm2-1a1 1 0 00-1 1v.217l7 4.2 7-4.2V4a1 1 0 00-1-1H2zm13 2.383l-4.758 2.855L15 11.114v-5.73zm-.034 6.878L9.271 8.82 8 9.583 6.728 8.82l-5.694 3.44A1 1 0 002 13h12a1 1 0 00.966-.739zM1 11.114l4.758-2.876L1 5.383v5.73z"/>
                  </svg>
                  <span>contact@styleshop.fr</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Footer Bottom -->
          <div class="footer-bottom">
            <p class="footer-copyright">
              © ${currentYear} StyleShop. Tous droits réservés.
            </p>
            <div class="footer-legal">
              <a href="#">Mentions légales</a>
              <a href="#">Politique de confidentialité</a>
              <a href="#">CGV</a>
            </div>
          </div>
        </div>
      </div>
    `;
    }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Footer.init());
} else {
    Footer.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Footer;
}
