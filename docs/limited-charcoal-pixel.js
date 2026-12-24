// Shopify管理画面 → 設定 → お客様のイベント → カスタムピクセルを追加、に貼り付ける。
// 送るのは newcolor_ で始まる3イベントだけ（page_view や add_to_cart は既存の設定が送る）。
const GA_ID = 'G-TX2BKL7Y5H';

const script = document.createElement('script');
script.async = true;
script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
document.head.appendChild(script);

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());

let configured = false;
async function configure(event) {
  if (configured) return;
  configured = true;
  const options = { send_page_view: false, page_location: event.context.document.location.href,
                    page_referrer: event.context.document.referrer };
  const ga = await browser.cookie.get('_ga'); // 例: GA1.1.123456.789012
  if (ga) options.client_id = ga.split('.').slice(-2).join('.');
  gtag('config', GA_ID, options);
}

['newcolor_view', 'newcolor_add_to_cart', 'newcolor_notify_request'].forEach((name) => {
  analytics.subscribe(name, async (event) => {
    await configure(event);
    gtag('event', name, { ...event.customData, send_to: GA_ID });
  });
});
