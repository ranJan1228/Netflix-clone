/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// Netflix Design Tokens - Background
				'bg-base': '#000000',
				'bg-canvas': '#0a0a0a',
				'bg-surface': '#141414',
				'bg-surface-hover': '#1e1e1e',
				'bg-overlay': 'rgba(0, 0, 0, 0.8)',
				
				// Text Colors
				'text-primary': '#e4e4e7',
				'text-secondary': '#a1a1aa',
				'text-tertiary': '#71717a',
				'text-inverse': '#0a0a0a',
				
				// Accent Colors (Netflix Brand)
				'accent-primary': '#E50914',
				'accent-hover': '#f40612',
				'accent-glow': 'rgba(229, 9, 20, 0.5)',
				
				// Semantic Colors
				'success': '#22c55e',
				'warning': '#f59e0b',
				'error': '#ef4444',
				
				// Borders
				'border-subtle': 'rgba(255, 255, 255, 0.1)',
				'border-moderate': 'rgba(255, 255, 255, 0.15)',
				'border-strong': 'rgba(255, 255, 255, 0.2)',
			},
			fontFamily: {
				primary: ['Geist', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
				display: ['Space Grotesk', 'Geist', 'Inter', 'sans-serif'],
				mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
			},
			fontSize: {
				'hero': ['64px', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700', fontFeatureSettings: "'cv11' 1, 'ss01' 1" }],
				'hero-xl': ['80px', { lineHeight: '1.0', letterSpacing: '-0.04em', fontWeight: '800', fontFeatureSettings: "'cv11' 1, 'ss01' 1" }],
				'h1': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700', fontFeatureSettings: "'cv11' 1, 'ss01' 1" }],
				'h2': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600', fontFeatureSettings: "'cv11' 1, 'ss01' 1" }],
				'h3': ['24px', { lineHeight: '1.3', letterSpacing: '0', fontWeight: '600', fontFeatureSettings: "'cv11' 1, 'ss01' 1" }],
				'body-lg': ['18px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
				'body': ['16px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
				'small': ['14px', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400' }],
				'tiny': ['12px', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '400' }],
			},
			spacing: {
				'1': '4px',
				'2': '8px',
				'3': '12px',
				'4': '16px',
				'6': '24px',
				'8': '32px',
				'10': '40px',
				'12': '48px',
				'16': '64px',
				'20': '80px',
				'24': '96px',
			},
			borderRadius: {
				'sm': '4px',
				'md': '8px',
				'lg': '12px',
				'xl': '16px',
				'full': '9999px',
			},
			boxShadow: {
				'card': '0 0 0 1px rgba(255, 255, 255, 0.05), 0 4px 12px rgba(0, 0, 0, 0.5)',
				'card-hover': '0 0 0 1px rgba(255, 255, 255, 0.1), 0 8px 24px rgba(0, 0, 0, 0.6)',
				'modal': '0 0 0 1px rgba(255, 255, 255, 0.1), 0 12px 48px rgba(0, 0, 0, 0.7)',
				'glow-accent': '0 0 20px rgba(229, 9, 20, 0.5), 0 0 40px rgba(229, 9, 20, 0.3)',
				'glow-subtle': '0 0 12px rgba(255, 255, 255, 0.1)',
			},
			transitionDuration: {
				'fast': '150ms',
				'normal': '250ms',
				'slow': '400ms',
			},
			transitionTimingFunction: {
				'standard': 'ease-out',
				'sharp': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
