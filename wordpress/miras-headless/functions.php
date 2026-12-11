<?php
/**
 * Miras Headless: WordPress as a content API for the Next.js front end.
 *
 * Add to wp-config.php:
 *   define('MIRAS_FRONTEND_URL', 'https://miraslawyer.ir');
 *   define('MIRAS_REVALIDATE_SECRET', 'same value as REVALIDATE_SECRET in Next.js');
 *
 * Content model (all core WordPress, no plugins):
 *   - Posts            → /blog/{slug}
 *   - Pages            → /services/{category}/{slug}   (page slug = service slug)
 *   - Lawyers (CPT)    → /team/{slug}   REST: /wp-json/wp/v2/lawyers
 *   - Consultations    → private inbox for the website form (CPT, not public)
 *
 * FAQ: add a core "Details" block to any post/page, the summary is the
 * question and the content is the answer. The front end turns them into the
 * FAQ accordion (with FAQPage structured data).
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function () {
    add_theme_support('post-thumbnails');
    add_theme_support('title-tag');
    add_post_type_support('page', 'excerpt');
});

add_action('init', function () {
    register_post_type('lawyer', [
        'labels' => [
            'name' => 'تیم وکلا',
            'singular_name' => 'وکیل',
            'add_new_item' => 'افزودن عضو جدید',
            'edit_item' => 'ویرایش عضو',
            'featured_image' => 'عکس پرسنلی',
        ],
        'public' => true,
        'show_in_rest' => true,
        'rest_base' => 'lawyers',
        'menu_icon' => 'dashicons-groups',
        'menu_position' => 21,
        'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'page-attributes'],
        'rewrite' => ['slug' => 'team'],
    ]);

    // Shown in the editor's "Custom fields" panel; exposed in REST as meta.*
    $fields = [
        'miras_role' => 'سمت (مثلاً: وکیل پایه یک دادگستری)',
        'miras_education' => 'تحصیلات',
        'miras_specialties' => 'حوزه‌های تخصصی: نامک خدمات، جداشده با ویرگول',
    ];
    foreach ($fields as $key => $description) {
        register_post_meta('lawyer', $key, [
            'type' => 'string',
            'description' => $description,
            'single' => true,
            'show_in_rest' => true,
            'sanitize_callback' => 'sanitize_text_field',
            'auth_callback' => fn() => current_user_can('edit_posts'),
        ]);
    }

    register_post_type('consultation', [
        'labels' => [
            'name' => 'درخواست‌های مشاوره',
            'singular_name' => 'درخواست مشاوره',
            'menu_name' => 'درخواست مشاوره',
        ],
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => true, // creating requires an authenticated user (Application Password)
        'rest_base' => 'consultations',
        'menu_icon' => 'dashicons-email-alt',
        'menu_position' => 22,
        'supports' => ['title', 'editor'],
    ]);
});

/** Unread-style counter on the consultations menu item */
add_action('admin_menu', function () {
    global $menu;
    $count = (int) (wp_count_posts('consultation')->private ?? 0);
    if (!$count) {
        return;
    }
    foreach ($menu as $i => $item) {
        if (($item[2] ?? '') === 'edit.php?post_type=consultation') {
            $menu[$i][0] .= ' <span class="awaiting-mod">' . number_format_i18n($count) . '</span>';
        }
    }
});

/** Tell Next.js to refresh its cache when content changes. */
function miras_revalidate(string $type): void
{
    if (!defined('MIRAS_FRONTEND_URL') || !defined('MIRAS_REVALIDATE_SECRET')) {
        return;
    }
    wp_remote_post(untrailingslashit(MIRAS_FRONTEND_URL) . '/api/revalidate', [
        'blocking' => false,
        'timeout' => 3,
        'headers' => [
            'Content-Type' => 'application/json',
            'x-revalidate-secret' => MIRAS_REVALIDATE_SECRET,
        ],
        'body' => wp_json_encode(['type' => $type]),
    ]);
}

function miras_type_for(string $post_type): ?string
{
    return ['post' => 'posts', 'page' => 'pages', 'lawyer' => 'team', 'attachment' => null][$post_type] ?? null;
}

add_action('transition_post_status', function ($new, $old, $post) {
    if (wp_is_post_revision($post) || wp_is_post_autosave($post)) {
        return;
    }
    if ($new !== 'publish' && $old !== 'publish') {
        return; // drafts don't affect the live site
    }
    $type = miras_type_for($post->post_type);
    if ($type) {
        miras_revalidate($type);
    }
}, 10, 3);

add_action('before_delete_post', function ($id) {
    $post = get_post($id);
    if ($post && $post->post_status === 'publish' && ($type = miras_type_for($post->post_type))) {
        miras_revalidate($type);
    }
});

/** "View" links in the admin point to the front end. */
add_filter('post_type_link', 'miras_frontend_link', 10, 2);
add_filter('post_link', 'miras_frontend_link', 10, 2);
function miras_frontend_link($url, $post)
{
    if (!defined('MIRAS_FRONTEND_URL')) {
        return $url;
    }
    $base = untrailingslashit(MIRAS_FRONTEND_URL);
    if ($post->post_type === 'post') {
        return $base . '/blog/' . $post->post_name;
    }
    if ($post->post_type === 'lawyer') {
        return $base . '/team/' . $post->post_name;
    }
    return $url;
}
