// Serves the white label Video Introductions page hosted by Hello By Video,
// with its "Book Your Call" buttons swapped for the checkout and our own
// colors, logo and menu applied so it matches the rest of the site.
const PAGE = 'https://www.hellobyvideo.com/gfoli/';
const CHECKOUT = 'https://api.givetech.co/payment-link/6b36da062904a980b888d426';
const CALL_BUTTON = /<a\b([^>]*?)href="https:\/\/calendly\.com\/[^"]*"([^>]*)>[\s\S]*?<\/a>/g;

function swapButtons(html) {
  return html.replace(CALL_BUTTON, (match, before, after) =>
    '<a' + before + 'href="' + CHECKOUT + '"' + after + '>Get Started &rarr;</a>');
}

function applyBrand(html) {
  return html
    .replace(/href="(?!https?:)[^"]*styles\.css[^"]*"/g, 'href="/styles.css"')
    .replace(/src="(?!https?:)[^"]*assets\/image\.png[^"]*"/g, 'src="/assets/image.png"')
    .replace(/\s*<a\b[^>]*href="[^"]*extreme-video-authority[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/(&copy;|\u00A9)\s*20\d\d/g, '$1 ' + new Date().getFullYear())
    .replace('</head>', '<link rel="stylesheet" href="/video-theme.css">\n</head>');
}

module.exports = async function handler(req, res) {
  try {
    const page = await fetch(PAGE);
    if (!page.ok) throw new Error('Page returned ' + page.status);
    const html = applyBrand(swapButtons(await page.text()));
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
    res.status(200).send(html);
  } catch (err) {
    console.error(err);
    res.setHeader('Cache-Control', 'no-store');
    res.redirect(302, '/services.html#video-introductions');
  }
};
