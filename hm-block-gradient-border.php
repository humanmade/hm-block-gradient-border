<?php
/**
 * Plugin Name: HM Block Gradient Border
 * Plugin URI:  https://github.com/humanmade/hm-block-gradient-border
 * Description: Adds a gradient border style control to core blocks via the block editor inspector.
 * Version:     __VERSION__
 * Author:      Human Made
 * Author URI:  https://humanmade.com
 * License:     GPL-2.0+
 * Text Domain: hm-block-gradient-border
 */

namespace HM\Block\GradientBorder;

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'HM_BLOCK_GRADIENT_BORDER_VERSION', '__VERSION__' );
define( 'HM_BLOCK_GRADIENT_BORDER_PATH', plugin_dir_path( __FILE__ ) );
define( 'HM_BLOCK_GRADIENT_BORDER_URL', plugin_dir_url( __FILE__ ) );

require_once HM_BLOCK_GRADIENT_BORDER_PATH . 'inc/render.php';

/**
 * Initialise the plugin.
 */
function init() : void {
	add_action( 'enqueue_block_editor_assets', __NAMESPACE__ . '\\enqueue_editor_assets' );
	add_action( 'enqueue_block_assets', __NAMESPACE__ . '\\enqueue_block_assets' );
	add_filter( 'render_block', __NAMESPACE__ . '\\render_border_gradient', 10, 2 );
}

add_action( 'init', __NAMESPACE__ . '\\init' );

/**
 * Enqueue the editor extension script.
 */
function enqueue_editor_assets() : void {
	$asset = require HM_BLOCK_GRADIENT_BORDER_PATH . 'build/index.asset.php';

	wp_enqueue_script(
		'hm-block-gradient-border-editor',
		HM_BLOCK_GRADIENT_BORDER_URL . 'build/index.js',
		$asset['dependencies'],
		$asset['version'],
		[ 'in_footer' => false ]
	);
}

/**
 * Enqueue frontend (and editor-canvas) CSS.
 */
function enqueue_block_assets() : void {
	$asset = require HM_BLOCK_GRADIENT_BORDER_PATH . 'build/view.asset.php';

	wp_enqueue_style(
		'hm-block-gradient-border',
		HM_BLOCK_GRADIENT_BORDER_URL . 'build/view.css',
		[],
		$asset['version']
	);
}
