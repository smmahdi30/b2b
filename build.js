const fs = require('fs');
const path = require('path');

const partials = {};

function loadPartials(dir, prefix) {
    const files = fs.readdirSync(dir);
    files.forEach(f => {
        const key = prefix + f.replace('.html', '');
        partials[key] = fs.readFileSync(path.join(dir, f), 'utf-8');
    });
}

loadPartials('admin/includes', 'admin_');
loadPartials('wholesaler/includes', 'ws_');
loadPartials('delivery-man/includes', 'delivery_');

const pageConfigs = {
    'admin/dashboard.html': { sidebar: 'dashboard' },
    'admin/delivery.html': { sidebar: 'delivery' },
    'admin/orders.html': { sidebar: 'orders' },
    'admin/pending-registrations.html': { sidebar: 'pending' },
    'admin/products.html': { sidebar: 'products' },
    'admin/settings.html': { sidebar: '' },
    'admin/wholesalers.html': { sidebar: 'wholesalers' },
    'admin/reports.html': { sidebar: 'reports' },
    'admin/delivery-men.html': { sidebar: '' },
    'admin/delivery-cash.html': { sidebar: 'delivery' },
    'admin/payments.html': { sidebar: '' },
    'admin/discounts.html': { sidebar: '' },
    'admin/shipping-zones.html': { sidebar: '' },
    'admin/tax-settings.html': { sidebar: '' },

};

const outDir = 'dist';

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

function buildPage(srcPath) {
    const config = pageConfigs[srcPath];
    if (!config) return;
    if (!fs.existsSync(srcPath)) {
        console.warn(`Skipping ${srcPath} — file not found`);
        return;
    }

    const html = fs.readFileSync(srcPath, 'utf-8');
    const activeClass = config.sidebar ? ' active' : '';

    let sidebar = partials['admin_sidebar'] || '';
    if (sidebar) {
        const placeholders = ['DASHBOARD', 'ORDERS', 'PRODUCTS', 'WHOLESALERS', 'PENDING', 'DELIVERY', 'REPORTS'];
        placeholders.forEach(p => {
            const isActive = config.sidebar && config.sidebar.toUpperCase() === p;
            sidebar = sidebar.replace(new RegExp(`\\{SIDEBAR_${p}\\}`, 'g'), isActive ? ' active' : '');
        });
    }

    let topbar = partials['admin_topbar'] || '';
    let head = partials['admin_head'] || '';
    let foot = partials['admin_foot'] || '';

    let result = html;
    result = result.replace('{HEAD}', head);
    result = result.replace('{FOOT}', foot);
    result = result.replace('{TOPBAR}', topbar);
    result = result.replace('{SIDEBAR}', sidebar);

    const dest = path.join(outDir, srcPath);
    const destDir = path.dirname(dest);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    fs.writeFileSync(dest, result, 'utf-8');
    console.log(`Built: ${srcPath} -> ${dest}`);
}

Object.keys(pageConfigs).forEach(buildPage);

const staticAssets = ['assets/css/app.css', 'assets/js/app.js'];
staticAssets.forEach(f => {
    if (fs.existsSync(f)) {
        const dest = path.join(outDir, f);
        const destDir = path.dirname(dest);
        if (!fs.existsSync(destDir)) {
            fs.mkdirSync(destDir, { recursive: true });
        }
        fs.copyFileSync(f, dest);
        console.log(`Copied: ${f} -> ${dest}`);
    }
});

console.log('\nBuild complete.');
