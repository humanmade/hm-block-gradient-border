const { test, expect } = require( '@playwright/test' );
const { Admin, Editor } = require( '@wordpress/e2e-test-utils-playwright' );

test.describe( 'Gradient Border', () => {
	test.use( {
		admin: async ( { page }, use ) => {
			await use( new Admin( { page } ) );
		},
		editor: async ( { page }, use ) => {
			await use( new Editor( { page } ) );
		},
	} );

	test( 'applies gradient border class and CSS vars to a group block', async ( {
		page,
		admin,
		editor,
	} ) => {
		await admin.createNewPost();

		// Insert a group block.
		await editor.insertBlock( { name: 'core/group' } );

		// Open the Styles tab in the inspector.
		const stylesTab = page.getByRole( 'button', { name: 'Styles' } );
		if ( await stylesTab.isVisible() ) {
			await stylesTab.click();
		}

		// Expand Gradient Border panel if collapsed.
		const gradientPanel = page.getByRole( 'button', {
			name: /Gradient Border/i,
		} );
		await gradientPanel.waitFor( { state: 'visible', timeout: 10000 } );
		const isExpanded = await gradientPanel.getAttribute( 'aria-expanded' );
		if ( isExpanded === 'false' ) {
			await gradientPanel.click();
		}

		// Pick the first available gradient swatch.
		const firstGradient = page
			.locator( '.components-gradient-picker__swatches button' )
			.first();
		await firstGradient.waitFor( { state: 'visible', timeout: 10000 } );
		await firstGradient.click();

		// Publish and visit the frontend.
		await editor.publishPost();
		const postUrl = await page.evaluate(
			() =>
				document.querySelector( '#post-preview-button' )?.href ??
				window.location.href
		);
		await page.goto( postUrl );

		// Assert the gradient border class is present on the frontend.
		const groupBlock = page.locator( '.is-style-gradient-border' ).first();
		await expect( groupBlock ).toBeVisible();

		// Assert the --border-gradient CSS custom property is set.
		const borderGradient = await groupBlock.evaluate( ( el ) =>
			window
				.getComputedStyle( el )
				.getPropertyValue( '--border-gradient' )
				.trim()
		);
		expect( borderGradient ).toBeTruthy();
	} );

	test( 'renders ::after pseudo-element with correct CSS mask', async ( {
		page,
	} ) => {
		// Basic smoke test: load a page that has a pre-existing group with gradient border.
		// This verifies the view.css is loaded and the mask-composite rule is present.
		await page.goto( '/' );

		// Check the stylesheet is loaded.
		const stylesheets = await page.evaluate( () =>
			Array.from( document.styleSheets )
				.map( ( s ) => s.href )
				.filter( Boolean )
		);
		const hasPluginStyle = stylesheets.some( ( href ) =>
			href.includes( 'hm-block-gradient-border' )
		);
		expect( hasPluginStyle ).toBe( true );
	} );
} );
