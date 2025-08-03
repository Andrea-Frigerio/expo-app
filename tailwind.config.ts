import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// MindTide custom colors
				'ocean-deep': 'hsl(var(--ocean-deep))',
				'ocean-mid': 'hsl(var(--ocean-mid))',
				'purple-tide': 'hsl(var(--purple-tide))',
				'turquoise-wave': 'hsl(var(--turquoise-wave))',
				'sea-green': 'hsl(var(--sea-green))',
				'foam-white': 'hsl(var(--foam-white))',
				// New MindTide Ocean Theme Colors
				'mindNavy': '#0B132B',
				'mindTurquoise': '#00CED1',
				'mindGreen': '#2E8B57',
				'mindViolet': '#8A2BE2',
				'mindFuchsia': '#FF00FF'
			},
			backgroundImage: {
				'gradient-ocean': 'var(--gradient-ocean)',
				'gradient-tide': 'var(--gradient-tide)',
				'gradient-wave': 'var(--gradient-wave)'
			},
			boxShadow: {
				'ocean': 'var(--shadow-ocean)',
				'glow': 'var(--shadow-glow)',
				'purple-glow': 'var(--shadow-purple-glow)',
				'purple-glow-hover': 'var(--shadow-purple-glow-hover)'
			},
			animation: {
				'float': 'float 6s ease-in-out infinite',
				'wave': 'wave 4s ease-in-out infinite',
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'pulse-slow': 'pulse 3s ease-in-out infinite',
				'bounce-slow': 'bounce 2s ease-in-out infinite',
				'spin-slow': 'spin 3s linear infinite',
				'ping-slow': 'ping 2s ease-in-out infinite'
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				wave: {
					'0%, 100%': { transform: 'rotate(0deg)' },
					'25%': { transform: 'rotate(3deg)' },
					'75%': { transform: 'rotate(-3deg)' }
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
