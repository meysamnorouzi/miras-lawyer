# Yekan Bakh webfonts

Yekan Bakh is a commercial font, so it is not bundled. Copy your licensed
`.woff2` files here using these names (FaNum variants also work):

    YekanBakh-Regular.woff2     (400)
    YekanBakh-Medium.woff2      (500; or YekanBakh-SemiBold.woff2)
    YekanBakh-Bold.woff2        (700)
    YekanBakh-ExtraBold.woff2   (800; or YekanBakh-Heavy.woff2)

Then rebuild (`npm run build`). Each weight is detected automatically; any
missing weight falls back to the bundled Vazirmatn (OFL) with Persian digits.
