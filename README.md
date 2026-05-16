# checkout widget

embed script we gave merchants in 2022-2024. cdn path was `cdn.mixpay.io/widget/v1.x.js`. sunset emails went out may 2024; a dozen stragglers migrated by december.

use payment links from payments-api now.

```html
<script src="https://cdn.mixpay.io/widget/v1.3.2.js"></script>
<script>
  MixPayWidget.open({
    merchantId: 'merch_abc',
    amount: '250.00',
    currency: 'USDT',
    onComplete: function (e) { console.log(e); }
  });
</script>
```

v1.3 fixed postMessage origin check. if you see `postMessage('*')` in older tags, that's the security ticket from 2022.

source: widget.js + iframe-bridge.js. styles are pre-rebrand purple.

— jana (integrations)
