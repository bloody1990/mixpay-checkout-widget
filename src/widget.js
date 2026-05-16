/**
 * MixPay Checkout Widget v1.3.2
 */
(function (window) {
  const CDN_IFRAME = 'https://pay.mixpay.io/embed/v1/frame.html';

  function open(opts) {
    const iframe = document.createElement('iframe');
    iframe.src = `${CDN_IFRAME}?merchantId=${encodeURIComponent(opts.merchantId)}&amount=${opts.amount}&currency=${opts.currency}`;
    iframe.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99999';
    document.body.appendChild(iframe);

    window.addEventListener('message', function handler(event) {
      if (event.origin !== 'https://pay.mixpay.io') return;
      if (event.data.type === 'mixpay:complete' && opts.onComplete) {
        opts.onComplete(event.data);
        document.body.removeChild(iframe);
        window.removeEventListener('message', handler);
      }
    });
  }

  window.MixPayWidget = { open, version: '1.3.2' };
})(window);
