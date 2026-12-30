<?php
/**
 * Jaya Uni'ang theme functions.
 *
 * - enqueues the site CSS/JS
 * - sets the per-page <title> and meta description from each template
 * - on activation: creates every page with its block content (see content/*.html), slug, parent and
 *   SEO meta, sets the static front page and pretty permalinks
 * - creates the three Contact Form 7 forms ("JU Contact", "JU Partner", "JU Customer") once the plugin is active
 */

if (!defined('ABSPATH')) {
    exit;
}

define('JU_VERSION', '2.1.0');

/* ------------------------------------------------------------------ setup */
function ju_setup() {
    add_theme_support('title-tag');
    add_theme_support('html5', array('style', 'script'));
    add_theme_support('post-thumbnails');
    add_theme_support('editor-styles');
    add_editor_style(array('assets/css/main.css', 'assets/css/inline-styles.css', 'assets/css/editor.css'));
}
add_action('after_setup_theme', 'ju_setup');

function ju_assets() {
    wp_enqueue_style('ju-fonts',
        'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter:wght@600;700&display=swap',
        array(), null);
    wp_enqueue_style('ju-main', get_theme_file_uri('assets/css/main.css'), array(), JU_VERSION);
    wp_enqueue_style('ju-inline', get_theme_file_uri('assets/css/inline-styles.css'), array('ju-main'), JU_VERSION);
    wp_enqueue_script('ju-main', get_theme_file_uri('assets/js/main.js'), array(), JU_VERSION, true);
}
add_action('wp_enqueue_scripts', 'ju_assets');

/* Page <title> and meta description come from the template that is rendering. */
add_filter('pre_get_document_title', function ($title) {
    return !empty($GLOBALS['ju_title']) ? $GLOBALS['ju_title'] : $title;
});

add_action('wp_head', function () {
    echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
    echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
    if (!empty($GLOBALS['ju_desc'])) {
        echo '<meta name="description" content="' . esc_attr($GLOBALS['ju_desc']) . '">' . "\n";
    }
    if (!has_site_icon()) {
        echo '<link rel="icon" type="image/png" href="' . esc_url(get_theme_file_uri('assets/img/favicon.png')) . '">' . "\n";
    }
}, 1);

/* Per-page <title>, description and active nav item are stored as page meta (set on install). */
add_action('template_redirect', function () {
    if (!is_singular('page')) {
        return;
    }
    $id = get_queried_object_id();
    $GLOBALS['ju_title'] = get_post_meta($id, '_ju_seo_title', true);
    $GLOBALS['ju_desc'] = get_post_meta($id, '_ju_seo_desc', true);
    $GLOBALS['ju_nav'] = get_post_meta($id, '_ju_nav', true);
});

/* Highlights the current section in the main navigation. */
function ju_on($key) {
    return (isset($GLOBALS['ju_nav']) && $GLOBALS['ju_nav'] === $key) ? 'on' : '';
}

/* Contact Form 7 puts <p>/<br> around tags, which breaks the form layout. */
add_filter('wpcf7_autop_or_not', '__return_false');

/* --------------------------------------------------------------- the forms */
function ju_form($title) {
    if (shortcode_exists('contact-form-7')) {
        echo do_shortcode('[contact-form-7 title="' . esc_attr($title) . '"]');
        return;
    }
    echo '<div class="ju-form-missing">';
    echo '<p><strong>Our online form is temporarily unavailable.</strong> Please email us directly:</p>';
    echo '<p><a href="mailto:ashleylai@uniang.com">ashleylai@uniang.com</a> (products &amp; general) &middot; ';
    echo '<a href="mailto:davidlee@uniang.com">davidlee@uniang.com</a> (distribution partnership) &middot; ';
    echo '<a href="mailto:josephinechin@uniang.com">josephinechin@uniang.com</a> (careers)</p>';
    if (current_user_can('manage_options')) {
        echo '<p><em>Admin note: install and activate the "Contact Form 7" plugin and the form appears here automatically.</em></p>';
    }
    echo '</div>';
}

/* [ju_form title="JU Contact"] - used by the form blocks in the page content. */
add_shortcode('ju_form', function ($atts) {
    $atts = shortcode_atts(array('title' => 'JU Contact'), $atts);
    ob_start();
    ju_form($atts['title']);
    return ob_get_clean();
});

add_action('admin_notices', function () {
    if (!current_user_can('manage_options') || shortcode_exists('contact-form-7')) {
        return;
    }
    echo '<div class="notice notice-warning"><p><strong>Jaya Uni\'ang theme:</strong> install and activate '
        . '<em>Contact Form 7</em> and an SMTP plugin (e.g. <em>WP Mail SMTP</em>) so the contact and partner forms can send email. '
        . 'See the README in the theme folder.</p></div>';
});

/**
 * Creates the three Contact Form 7 forms the first time the plugin is active.
 * The form text lives in forms/*.txt so it can also be pasted in by hand.
 */
function ju_find_cf7($title) {
    $found = get_posts(array('post_type' => 'wpcf7_contact_form', 'post_status' => 'any',
                             'numberposts' => -1));
    foreach ($found as $p) {
        if ($p->post_title === $title) {
            return $p->ID;
        }
    }
    return 0;
}

function ju_create_cf7($title, $form_file, $recipient, $subject, $body, $reply_to) {
    if (ju_find_cf7($title)) {
        return;
    }
    $form = file_get_contents(get_theme_file_path('forms/' . $form_file));
    $id = wp_insert_post(array('post_type' => 'wpcf7_contact_form', 'post_status' => 'publish', 'post_title' => $title));
    if (!$id || is_wp_error($id)) {
        return;
    }
    $sender = wp_specialchars_decode(get_bloginfo('name'), ENT_QUOTES) . ' <' . get_option('admin_email') . '>';
    update_post_meta($id, '_form', $form);
    update_post_meta($id, '_mail', array(
        'active' => true,
        'subject' => $subject,
        'sender' => $sender,
        'recipient' => $recipient,
        'body' => $body,
        'additional_headers' => $reply_to,
        'attachments' => '',
        'use_html' => false,
        'exclude_blank' => false,
    ));
    update_post_meta($id, '_mail_2', array(
        'active' => false, 'subject' => '', 'sender' => '', 'recipient' => '', 'body' => '',
        'additional_headers' => '', 'attachments' => '', 'use_html' => false, 'exclude_blank' => false,
    ));
    update_post_meta($id, '_additional_settings', '');
    update_post_meta($id, '_locale', get_locale());
}

function ju_install_forms() {
    if (!post_type_exists('wpcf7_contact_form')) {
        return;
    }
    ju_create_cf7(
        'JU Contact', 'contact.txt',
        '[topic]',
        '[_raw_topic] - [your-name]',
        "Name: [your-name]\nCompany: [your-company]\nEmail: [your-email]\nPhone: [your-phone]\nTopic: [_raw_topic]\n\nMessage:\n[your-message]\n\n-- \nSent from the contact form on [_site_url]",
        'Reply-To: [your-email]'
    );
    ju_create_cf7(
        'JU Partner', 'partner.txt',
        'davidlee@uniang.com, paulang@uniang.com',
        'Partnership inquiry - [company-brand]',
        "Company / Brand: [company-brand]\nContact person & title: [contact-person]\nBusiness email / phone: [reach]\nProduct category: [category]\nTarget regions: [regions]\n\nPortfolio overview & distribution objectives:\n[portfolio]\n\n-- \nSent from the Partner With Us form on [_site_url]",
        ''
    );
    ju_create_cf7(
        'JU Customer', 'customer.txt',
        'davidlee@uniang.com, paulang@uniang.com',
        'Customer inquiry - [business]',
        "Business / outlet: [business]\nCustomer profile: [profile]\nContact person & role: [contact-person]\nPhone / WhatsApp: [phone]\nEmail: [your-email]\nSabah area: [area]\nPreferred account track: [track]\nProduct lines: [lines]\n\nInquiry details:\n[details]\n\n-- \nSent from the customer inquiry form on [_site_url]",
        'Reply-To: [your-email]'
    );
    update_option('ju_forms_installed', JU_VERSION);
}
add_action('admin_init', function () {
    if (get_option('ju_forms_installed') !== JU_VERSION) {
        ju_install_forms();
    }
});

/* ------------------------------------------------------- pages on activation */
function ju_content_file($path) {
    $key = ($path === '') ? 'home' : str_replace('/', '__', $path);
    $file = get_theme_file_path('content/' . $key . '.html');
    return file_exists($file) ? file_get_contents($file) : '';
}

/**
 * Creates every page (and fills empty ones) from content/*.html. Pages that already have content are
 * never overwritten, so edits made in the block editor are safe when the theme is updated.
 */
function ju_install_pages() {
    $pages = include get_theme_file_path('inc-pages.php');
    $ids = array();
    foreach ($pages as $p) {
        list($path, $slug, $parent, $title, $template, $seo_title, $seo_desc, $nav) = $p;
        $content = ju_content_file($path);
        $meta = array('_ju_seo_title' => $seo_title, '_ju_seo_desc' => $seo_desc, '_ju_nav' => $nav);
        $existing = get_page_by_path(($path === '') ? 'home' : $path);
        if ($existing) {
            $ids[$path] = $existing->ID;
            if (trim($existing->post_content) === '' && $content !== '') {
                wp_update_post(wp_slash(array('ID' => $existing->ID, 'post_content' => $content)));
            }
            foreach ($meta as $k => $v) {
                if (get_post_meta($existing->ID, $k, true) === '') {
                    update_post_meta($existing->ID, $k, wp_slash($v));
                }
            }
            $tpl = get_post_meta($existing->ID, '_wp_page_template', true);
            if ($template === '' && $tpl && strpos($tpl, 'templates/') === 0) {
                delete_post_meta($existing->ID, '_wp_page_template'); // old per-page template, now blocks
            }
            continue;
        }
        $args = array(
            'post_type' => 'page',
            'post_status' => 'publish',
            'post_title' => $title,
            'post_name' => $slug,
            'post_parent' => ($parent !== '' && isset($ids[$parent])) ? $ids[$parent] : 0,
            'post_content' => $content,
        );
        $id = wp_insert_post(wp_slash($args));
        if ($id && !is_wp_error($id)) {
            $ids[$path] = $id;
            foreach ($meta as $k => $v) {
                update_post_meta($id, $k, wp_slash($v));
            }
            if ($template !== '') {
                update_post_meta($id, '_wp_page_template', $template);
            }
        }
    }
    if (isset($ids[''])) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $ids['']);
    }
    global $wp_rewrite;
    if (get_option('permalink_structure') === '') {
        $wp_rewrite->set_permalink_structure('/%postname%/');
    }
    $wp_rewrite->flush_rules();
    update_option('ju_pages_version', JU_VERSION);
}
add_action('after_switch_theme', 'ju_install_pages');
add_action('admin_init', function () {
    if (current_user_can('manage_options') && get_option('ju_pages_version') !== JU_VERSION) {
        ju_install_pages();
    }
});
