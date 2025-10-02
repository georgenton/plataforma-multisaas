module.exports = {
  '**/*.{ts,tsx,js,vue,json,md,yml,yaml}': (files) => {
    const filtered = files.filter((f) => !f.startsWith('node_modules/'));
    if (filtered.length === 0) return [];
    const quoted = filtered.map((f) => `"${f.replace(/"/g, '\\"')}"`).join(' ');
    return [`prettier --write ${quoted}`];
  },
};
