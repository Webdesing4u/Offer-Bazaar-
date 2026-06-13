/**
 * Customizer live preview — updates brand colors instantly without reload.
 */
( function ( $ ) {
	'use strict';

	function setVar( name, value ) {
		document.documentElement.style.setProperty( name, value );
	}

	function gradients() {
		var rose = getComputedStyle( document.documentElement ).getPropertyValue( '--ob-rose' ).trim();
		var pink = getComputedStyle( document.documentElement ).getPropertyValue( '--ob-pink' ).trim();
		var orange = getComputedStyle( document.documentElement ).getPropertyValue( '--ob-orange' ).trim();
		setVar( '--ob-gradient-primary', 'linear-gradient(135deg,' + rose + ' 0%,' + pink + ' 50%,' + orange + ' 100%)' );
		setVar( '--ob-gradient-rose', 'linear-gradient(135deg,' + rose + ' 0%,' + pink + ' 100%)' );
		setVar( '--ob-gradient-warm', 'linear-gradient(135deg,' + orange + ' 0%,' + orange + ' 100%)' );
	}

	wp.customize( 'ob_color_rose', function ( v ) { v.bind( function ( val ) { setVar( '--ob-rose', val ); gradients(); } ); } );
	wp.customize( 'ob_color_pink', function ( v ) { v.bind( function ( val ) { setVar( '--ob-pink', val ); gradients(); } ); } );
	wp.customize( 'ob_color_orange', function ( v ) { v.bind( function ( val ) { setVar( '--ob-orange', val ); gradients(); } ); } );
	wp.customize( 'ob_color_ink', function ( v ) { v.bind( function ( val ) { setVar( '--ob-ink', val ); } ); } );
} )( jQuery );
