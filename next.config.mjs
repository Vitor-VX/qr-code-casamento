/** @type {import('next').NextConfig} */
export default {
 distDir:process.env.NEXT_BUILD_DIR||'.next',
 images:{remotePatterns:[{protocol:'https',hostname:'images.unsplash.com'}]},
 experimental:{serverComponentsExternalPackages:['pdfkit','jszip'],outputFileTracingIncludes:{'/api/webhooks/xpag':['./assets/kit/miradas-entregaveis.pdf'],'/api/plantillas':['./assets/kit/miradas-entregaveis.pdf'],'/api/organizador/[token]/download':['./node_modules/pdfkit/js/data/**/*','./node_modules/pdfkit/js/standard-fonts/**/*']}}
};
