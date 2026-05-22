<?php
/**
 * Server-side render filter for gradient border blocks.
 */

namespace HM\Block\GradientBorder;

use WP_HTML_Tag_Processor;

/**
 * Inject --border-gradient and --border-width CSS custom properties
 * onto any block that has the borderGradient attribute set.
 *
 * @param string $block_content The block HTML.
 * @param array  $parsed_block  The parsed block data.
 * @return string
 */
function render_border_gradient( string $block_content, array $parsed_block ) : string {
	if ( empty( $parsed_block['attrs']['borderGradient'] ?? null ) ) {
		return $block_content;
	}

	$tags = new WP_HTML_Tag_Processor( $block_content );
	$tags->next_tag();

	$style  = $tags->get_attribute( 'style' ) ?? '';
	$style .= ';--border-gradient:' . $parsed_block['attrs']['borderGradient'];

	// core/image: carry radius so the ::after pseudo matches the image corners.
	if (
		$parsed_block['blockName'] === 'core/image' &&
		! empty( $parsed_block['attrs']['style']['border']['radius'] ?? null )
	) {
		$r      = $parsed_block['attrs']['style']['border']['radius'];
		$style .= sprintf(
			';border-radius:%s %s %s %s',
			$r['topLeft'] ?? '0',
			$r['topRight'] ?? '0',
			$r['bottomRight'] ?? '0',
			$r['bottomLeft'] ?? '0'
		);
	}

	// Derive --border-width from the block's border style attribute so the
	// mask padding matches what core renders.
	if ( ! empty( $parsed_block['attrs']['style']['border'] ?? null ) ) {
		$b      = $parsed_block['attrs']['style']['border'];
		$style .= sprintf(
			';--border-width:%s %s %s %s',
			$b['top']['width']    ?? $b['width'] ?? '0px',
			$b['right']['width']  ?? $b['width'] ?? '0px',
			$b['bottom']['width'] ?? $b['width'] ?? '0px',
			$b['left']['width']   ?? $b['width'] ?? '0px'
		);
	}

	$tags->set_attribute( 'style', ltrim( $style, ';' ) );

	return (string) $tags;
}
