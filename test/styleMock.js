// Jest mock for CSS/SCSS imports — returns the requested key (CSS-module
// class name) as a string. Inline replacement for identity-obj-proxy.
module.exports = new Proxy(
    {},
    {
        get: (_, key) => (key === '__esModule' ? false : key),
    }
);
