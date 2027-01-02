// Track intentional contact clicks only. Never read form fields or message content.
(() => {
  const events = new Map([
    ['tel:+13529491688', 'phone_click'],
    ['sms:+13529491688', 'text_click'],
    ['mailto:clarkelectricalsolutionsfl@gmail.com', 'email_click']
  ]);
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    const url = new URL(link.href, location.href);
    let name = events.get(url.protocol + url.pathname);
    if (url.origin === location.origin && url.pathname === '/' && url.hash === '#contact') {
      name = link.closest('nav') ? 'contact_nav_click' : 'quote_click';
    } else if (url.origin === 'https://clienthub.getjobber.com' &&
               url.pathname.endsWith('/embedded_work_request_form')) {
      name = 'jobber_form_click';
    }
    if (!name) return;
    window.gtag('event', name, {
      send_to: 'G-4LQL8NJ04S',
      source_page: location.pathname,
      link_area: link.closest('header,main,footer')?.tagName.toLowerCase() || 'other',
      transport_type: 'beacon'
    });
  }, true);
})();
