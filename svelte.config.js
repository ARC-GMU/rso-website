import adapter from '@sveltejs/adapter-vercel';
import { relative, sep } from 'node:path';

const config = {
	compilerOptions: {
		runes: ({ filename }) => {
			const relativePath = relative(import.meta.dirname, filename);
			const pathSegments = relativePath.toLowerCase().split(sep);
			const isExternalLibrary = pathSegments.includes('node_modules');

			return isExternalLibrary ? undefined : true;
		}
	},
	kit: {
		adapter: adapter({
			runtime: 'nodejs22.x',
			images: {
				sizes: [256, 384, 640, 960, 1280, 1920],
				formats: ['image/avif', 'image/webp'],
				minimumCacheTTL: 86400,
				domains: ['bucket.autonomousrobotics.club', 'manage.autonomousrobotics.club']
			}
		})
	}
};

export default config;
