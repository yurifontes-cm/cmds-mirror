// Jest mock: react-markdown v6+ is ESM-only and our website still uses the v3 `source` API.
// Real rendering needs updating separately (source → children). For tests, render children
// or source as a plain div.
const React = require('react');

module.exports = function ReactMarkdown(props) {
    return React.createElement('div', null, props.children || props.source || '');
};
module.exports.default = module.exports;
