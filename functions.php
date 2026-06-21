<?php

declare(strict_types=1);

function maverick_theme_setup(): void
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
    add_theme_support('editor-styles');
    add_editor_style('assets/css/main.css');
    add_theme_support('custom-logo', [
        'height'      => 96,
        'width'       => 320,
        'flex-height' => true,
        'flex-width'  => true,
    ]);
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);

}

add_action('after_setup_theme', 'maverick_theme_setup');

function maverick_enqueue_assets(): void
{
    $theme_version = (string) wp_get_theme()->get('Version');

    wp_enqueue_style(
        'maverick-style',
        get_stylesheet_uri(),
        [],
        $theme_version
    );

    wp_enqueue_style(
        'maverick-main',
        get_theme_file_uri('/assets/css/main.css'),
        ['maverick-style'],
        $theme_version
    );

    wp_enqueue_script(
        'maverick-main',
        get_theme_file_uri('/assets/js/main.js'),
        [],
        $theme_version,
        true
    );

    wp_script_add_data('maverick-main', 'strategy', 'defer');
}

add_action('wp_enqueue_scripts', 'maverick_enqueue_assets');
