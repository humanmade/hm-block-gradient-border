import { addFilter, applyFilters } from '@wordpress/hooks';
import { createHigherOrderComponent } from '@wordpress/compose';
import { useSelect } from '@wordpress/data';
import { InspectorControls } from '@wordpress/block-editor';
import { GradientPicker, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const CLASS_NAME = 'is-style-gradient-border';

/**
 * Blocks that show the gradient border panel in the inspector.
 * Extend this list via the `hm-block-gradient-border.supportedBlocks` filter.
 */
const SUPPORTED_BLOCKS = applyFilters(
	'hm-block-gradient-border.supportedBlocks',
	[
		'core/columns',
		'core/column',
		'core/group',
		'core/image',
		'core/cover',
		'core/media-text',
		'core/post-terms',
		'core/query-title',
	]
);

const withGradientBorderControls = createHigherOrderComponent(
	( BlockEdit ) => {
		return ( props ) => {
			if ( ! SUPPORTED_BLOCKS.includes( props.name ) ) {
				return <BlockEdit { ...props } />;
			}

			const { attributes, setAttributes, clientId } = props;
			const { className, borderGradient } = attributes;

			const gradients = useSelect( ( select ) => {
				return select( 'core/block-editor' ).getSettings().gradients;
			} );

			let borderWidth = '2px';
			if ( attributes?.style?.border ) {
				const border = attributes.style.border;
				borderWidth = `${ border?.top?.width || border?.width || '0px' }
					${ border?.right?.width || border?.width || '0px' }
					${ border?.bottom?.width || border?.width || '0px' }
					${ border?.left?.width || border?.width || '0px' }`;
			}

			let borderRadius = '';
			if (
				props.name === 'core/image' &&
				attributes?.style?.border?.radius
			) {
				const radius = attributes.style.border.radius;
				borderRadius = `${ radius?.topLeft || '0' }
					${ radius?.topRight || '0' }
					${ radius?.bottomRight || '0' }
					${ radius?.bottomLeft || '0' }`;
			}

			return (
				<>
					<BlockEdit { ...props } />
					{ borderGradient && (
						<style>
							{ `
								[data-block="${ clientId }"] {
									--border-gradient: ${ borderGradient };
									--border-width: ${ borderWidth };
									${ borderRadius ? `border-radius: ${ borderRadius }` : '' };
								}
							` }
						</style>
					) }
					<InspectorControls group="styles">
						<PanelBody
							title={ __(
								'Gradient Border',
								'hm-block-gradient-border'
							) }
							initialOpen={ true }
						>
							<GradientPicker
								__experimentalIsRenderedInSidebar={ true }
								asButtons={ true }
								disableCustomGradients={ true }
								gradients={ gradients }
								value={ borderGradient }
								onChange={ ( currentGradient ) =>
									setAttributes( {
										borderGradient: currentGradient,
										className: currentGradient
											? `${
													className ?? ''
											  } ${ CLASS_NAME }`.trim()
											: ( className ?? '' )
													.replace(
														new RegExp(
															`\\s*${ CLASS_NAME }`,
															'gi'
														),
														''
													)
													.trim(),
									} )
								}
							/>
						</PanelBody>
					</InspectorControls>
				</>
			);
		};
	},
	'withGradientBorderControls'
);

addFilter(
	'editor.BlockEdit',
	'hm-block-gradient-border/controls',
	withGradientBorderControls
);

const addGradientBorderAttribute = ( settings, name ) => {
	if ( ! SUPPORTED_BLOCKS.includes( name ) ) {
		return settings;
	}

	return {
		...settings,
		attributes: {
			...settings.attributes,
			borderGradient: {
				type: 'string',
				default: null,
			},
		},
	};
};

addFilter(
	'blocks.registerBlockType',
	'hm-block-gradient-border/attributes',
	addGradientBorderAttribute
);
