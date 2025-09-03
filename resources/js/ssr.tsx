import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import ReactDOMServer from 'react-dom/server';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => (title ? `${title} - ${appName}` : appName),
        resolve: (name) => {
        // First try to resolve .tsx files
        const tsxPage = resolvePageComponent(
            `./pages/${name}.tsx`,
            import.meta.glob('./pages/**/*.tsx', { eager: false })
        );
        
        // If .tsx file doesn't exist, fall back to .jsx
        const jsxPage = resolvePageComponent(
            `./pages/${name}.jsx`,
            import.meta.glob('./pages/**/*.jsx', { eager: false })
        );
        
        // Return the first one that resolves
        return tsxPage.catch(() => jsxPage);
    },
        setup: ({ App, props }) => {
            return <App {...props} />;
        },
    }),
);
