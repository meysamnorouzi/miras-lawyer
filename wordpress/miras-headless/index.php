<?php
/**
 * Visitors never see WordPress pages: send them to the Next.js front end.
 * The admin (/wp-admin) and the REST API (/wp-json) keep working normally.
 */
if (defined('MIRAS_FRONTEND_URL') && MIRAS_FRONTEND_URL) {
    wp_redirect(untrailingslashit(MIRAS_FRONTEND_URL) . '/', 302);
    exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>><head><meta charset="utf-8"><title><?php bloginfo('name'); ?></title></head>
<body style="font-family:Tahoma;padding:3rem;text-align:center">
<p>این وردپرس به‌صورت Headless استفاده می‌شود. برای مدیریت محتوا به <a href="<?php echo esc_url(admin_url()); ?>">پیشخوان</a> بروید.</p>
</body></html>
