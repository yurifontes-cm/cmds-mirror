!function(root, factory) {
    if ("object" == typeof exports && "object" == typeof module) module.exports = factory(require("react")); else if ("function" == typeof define && define.amd) define([ "react" ], factory); else {
        var a = factory("object" == typeof exports ? require("react") : root.react);
        for (var i in a) ("object" == typeof exports ? exports : root)[i] = a[i];
    }
}(this, function(__WEBPACK_EXTERNAL_MODULE_7__) {
    /******/
    return function(modules) {
        /******/
        /******/
        // The require function
        /******/
        function __webpack_require__(moduleId) {
            /******/
            /******/
            // Check if module is in cache
            /******/
            if (installedModules[moduleId]) /******/
            return installedModules[moduleId].exports;
            /******/
            // Create a new module (and put it into the cache)
            /******/
            var module = installedModules[moduleId] = {
                /******/
                i: moduleId,
                /******/
                l: !1,
                /******/
                exports: {}
            };
            /******/
            /******/
            // Return the exports of the module
            /******/
            /******/
            /******/
            // Execute the module function
            /******/
            /******/
            /******/
            // Flag the module as loaded
            /******/
            return modules[moduleId].call(module.exports, module, module.exports, __webpack_require__), 
            module.l = !0, module.exports;
        }
        // webpackBootstrap
        /******/
        // The module cache
        /******/
        var installedModules = {};
        /******/
        /******/
        // Load entry module and return exports
        /******/
        /******/
        /******/
        /******/
        // expose the modules object (__webpack_modules__)
        /******/
        /******/
        /******/
        // expose the module cache
        /******/
        /******/
        /******/
        // define getter function for harmony exports
        /******/
        /******/
        /******/
        // getDefaultExport function for compatibility with non-harmony modules
        /******/
        /******/
        /******/
        // Object.prototype.hasOwnProperty.call
        /******/
        /******/
        /******/
        // __webpack_public_path__
        /******/
        return __webpack_require__.m = modules, __webpack_require__.c = installedModules, 
        __webpack_require__.d = function(exports, name, getter) {
            /******/
            __webpack_require__.o(exports, name) || /******/
            Object.defineProperty(exports, name, {
                /******/
                configurable: !1,
                /******/
                enumerable: !0,
                /******/
                get: getter
            });
        }, __webpack_require__.n = function(module) {
            /******/
            var getter = module && module.__esModule ? /******/
            function() {
                return module.default;
            } : /******/
            function() {
                return module;
            };
            /******/
            /******/
            return __webpack_require__.d(getter, "a", getter), getter;
        }, __webpack_require__.o = function(object, property) {
            return Object.prototype.hasOwnProperty.call(object, property);
        }, __webpack_require__.p = "", __webpack_require__(__webpack_require__.s = 0);
    }([ /* 0 */
    /***/
    function(module, __webpack_exports__, __webpack_require__) {
        "use strict";
        Object.defineProperty(__webpack_exports__, "__esModule", {
            value: !0
        });
        /* harmony import */
        var __WEBPACK_IMPORTED_MODULE_0__Button_jsx__ = __webpack_require__(1);
        /* harmony reexport (binding) */
        __webpack_require__.d(__webpack_exports__, "Button", function() {
            return __WEBPACK_IMPORTED_MODULE_0__Button_jsx__.a;
        });
    }, /* 1 */
    /***/
    function(module, __webpack_exports__, __webpack_require__) {
        "use strict";
        function _defineProperty(obj, key, value) {
            return key in obj ? Object.defineProperty(obj, key, {
                value: value,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : obj[key] = value, obj;
        }
        function _objectWithoutProperties(obj, keys) {
            var target = {};
            for (var i in obj) keys.indexOf(i) >= 0 || Object.prototype.hasOwnProperty.call(obj, i) && (target[i] = obj[i]);
            return target;
        }
        /* harmony export (binding) */
        __webpack_require__.d(__webpack_exports__, "a", function() {
            return Button;
        });
        /* harmony import */
        var __WEBPACK_IMPORTED_MODULE_0_prop_types__ = __webpack_require__(2), __WEBPACK_IMPORTED_MODULE_0_prop_types___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0_prop_types__), __WEBPACK_IMPORTED_MODULE_1_react__ = __webpack_require__(7), __WEBPACK_IMPORTED_MODULE_1_react___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_1_react__), __WEBPACK_IMPORTED_MODULE_2_classnames__ = __webpack_require__(8), __WEBPACK_IMPORTED_MODULE_2_classnames___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_2_classnames__), __WEBPACK_IMPORTED_MODULE_3__Button_scss__ = __webpack_require__(9), STATE_HOOKS = (__webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3__Button_scss__), 
        Object.freeze({
            hasCustomPositioningContext: "has-custom-positioning-context",
            hasLoaded: "has-loaded",
            isActive: "is-active",
            isCollapsed: "is-collapsed",
            isDialogBlankSlateOpen: "is-dialog-blank-slate-open",
            isDialogOpen: "is-dialog-open",
            isDirty: "is-dirty",
            isDisabled: "is-disabled",
            isExpanded: "is-expanded",
            isFixed: "is-fixed",
            isInvalid: "is-invalid",
            isLoading: "is-loading",
            isMouseOver: "is-mouseover",
            isSorted: "is-sorted",
            isVisible: "is-visible"
        })), Button = function(_ref) {
            var _classNames, className = _ref.className, children = _ref.children, disabled = _ref.disabled, isDanger = _ref.isDanger, isSecondary = _ref.isSecondary, qaHook = _ref.qaHook, size = _ref.size, text = _ref.text, url = _ref.url, classList = (_objectWithoutProperties(_ref, [ "className", "children", "disabled", "isDanger", "isSecondary", "qaHook", "size", "text", "url" ]), 
            __WEBPACK_IMPORTED_MODULE_2_classnames___default()((_classNames = {
                "c-button": !0,
                "c-button--danger": isDanger,
                "c-button--secondary": isSecondary
            }, _defineProperty(_classNames, STATE_HOOKS.isDisabled, disabled && url), _defineProperty(_classNames, "qa-button-" + qaHook, qaHook), 
            _defineProperty(_classNames, "c-button--" + size, size), _classNames), className)), Tag = url ? "a" : "button";
            return __WEBPACK_IMPORTED_MODULE_1_react___default.a.createElement(Tag, {
                className: classList,
                disabled: disabled && !url,
                href: url,
                tabIndex: url && disabled ? "-1" : null
            }, __WEBPACK_IMPORTED_MODULE_1_react___default.a.createElement("span", {
                className: "c-button__inner"
            }, __WEBPACK_IMPORTED_MODULE_1_react___default.a.createElement("span", {
                className: "c-button__text"
            }, text), children));
        };
        Button.propTypes = {
            /**
     * Colors a button red to indicate a high risk action.
     */
            isDanger: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.bool,
            /**
     * Colors a button grey for less important actions.
     */
            isSecondary: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.bool,
            /**
     * Adds a unique hook for automated tests.
     */
            qaHook: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.string,
            /**
     * The size of the button.
     */
            size: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.oneOf([ "small", "large" ]),
            /**
     * The button text, which clearly describes the action.
     */
            text: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.string.isRequired,
            /**
     * Makes a button a link and the provided string should be a URL.
     */
            url: __WEBPACK_IMPORTED_MODULE_0_prop_types___default.a.string
        };
    }, /* 2 */
    /***/
    function(module, exports, __webpack_require__) {
        // By explicitly using `prop-types` you are opting into new production behavior.
        // http://fb.me/prop-types-in-prod
        module.exports = __webpack_require__(3)();
    }, /* 3 */
    /***/
    function(module, exports, __webpack_require__) {
        "use strict";
        /**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
        var emptyFunction = __webpack_require__(4), invariant = __webpack_require__(5), ReactPropTypesSecret = __webpack_require__(6);
        module.exports = function() {
            function shim(props, propName, componentName, location, propFullName, secret) {
                secret !== ReactPropTypesSecret && invariant(!1, "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            }
            function getShim() {
                return shim;
            }
            shim.isRequired = shim;
            // Important!
            // Keep this list in sync with production version in `./factoryWithTypeCheckers.js`.
            var ReactPropTypes = {
                array: shim,
                bool: shim,
                func: shim,
                number: shim,
                object: shim,
                string: shim,
                symbol: shim,
                any: shim,
                arrayOf: getShim,
                element: shim,
                instanceOf: getShim,
                node: shim,
                objectOf: getShim,
                oneOf: getShim,
                oneOfType: getShim,
                shape: getShim,
                exact: getShim
            };
            return ReactPropTypes.checkPropTypes = emptyFunction, ReactPropTypes.PropTypes = ReactPropTypes, 
            ReactPropTypes;
        };
    }, /* 4 */
    /***/
    function(module, exports, __webpack_require__) {
        "use strict";
        /**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * 
 */
        function makeEmptyFunction(arg) {
            return function() {
                return arg;
            };
        }
        /**
 * This function accepts and discards inputs; it has no side effects. This is
 * primarily useful idiomatically for overridable function endpoints which
 * always need to be callable, since JS lacks a null-call idiom ala Cocoa.
 */
        var emptyFunction = function() {};
        emptyFunction.thatReturns = makeEmptyFunction, emptyFunction.thatReturnsFalse = makeEmptyFunction(!1), 
        emptyFunction.thatReturnsTrue = makeEmptyFunction(!0), emptyFunction.thatReturnsNull = makeEmptyFunction(null), 
        emptyFunction.thatReturnsThis = function() {
            return this;
        }, emptyFunction.thatReturnsArgument = function(arg) {
            return arg;
        }, module.exports = emptyFunction;
    }, /* 5 */
    /***/
    function(module, exports, __webpack_require__) {
        "use strict";
        function invariant(condition, format, a, b, c, d, e, f) {
            if (validateFormat(format), !condition) {
                var error;
                if (void 0 === format) error = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings."); else {
                    var args = [ a, b, c, d, e, f ], argIndex = 0;
                    error = new Error(format.replace(/%s/g, function() {
                        return args[argIndex++];
                    })), error.name = "Invariant Violation";
                }
                // we don't care about invariant's own frame
                throw error.framesToPop = 1, error;
            }
        }
        /**
 * Copyright (c) 2013-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */
        /**
 * Use invariant() to assert state which your program assumes to be true.
 *
 * Provide sprintf-style format (only %s is supported) and arguments
 * to provide information about what broke and what you were
 * expecting.
 *
 * The invariant message will be stripped in production, but the invariant
 * will remain to ensure logic does not differ in production.
 */
        var validateFormat = function(format) {};
        module.exports = invariant;
    }, /* 6 */
    /***/
    function(module, exports, __webpack_require__) {
        "use strict";
        module.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
    }, /* 7 */
    /***/
    function(module, exports) {
        module.exports = __WEBPACK_EXTERNAL_MODULE_7__;
    }, /* 8 */
    /***/
    function(module, exports, __webpack_require__) {
        var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;
        /*!
  Copyright (c) 2016 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/
        /* global define */
        !function() {
            "use strict";
            function classNames() {
                for (var classes = [], i = 0; i < arguments.length; i++) {
                    var arg = arguments[i];
                    if (arg) {
                        var argType = typeof arg;
                        if ("string" === argType || "number" === argType) classes.push(arg); else if (Array.isArray(arg)) classes.push(classNames.apply(null, arg)); else if ("object" === argType) for (var key in arg) hasOwn.call(arg, key) && arg[key] && classes.push(key);
                    }
                }
                return classes.join(" ");
            }
            var hasOwn = {}.hasOwnProperty;
            void 0 !== module && module.exports ? module.exports = classNames : (__WEBPACK_AMD_DEFINE_ARRAY__ = [], 
            void 0 !== (__WEBPACK_AMD_DEFINE_RESULT__ = function() {
                return classNames;
            }.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
        }();
    }, /* 9 */
    /***/
    function(module, exports, __webpack_require__) {
        exports = module.exports = __webpack_require__(10)(void 0), // imports
        // module
        exports.push([ module.i, "@charset \"UTF-8\";\n/* ============================================================================\n   SETTINGS\n   ========================================================================= */\n/**\n * CMDS global settings (SASS variables).\n *\n * All settings start with a global namespace: `$cmds` followed by one hyphen,\n * like this:\n *\n * $cmds-\n *\n * \"Global\" settings include a letter \"g\" to easily identify them, like so:\n *\n * $cmds-g-\n *\n * The `$cmds` namespace prevents your project settings and CMDS's settings\n * from clashing with each other, and allows you to easily see what is coming\n * from CMDS and what isn't.\n *\n * Tokens should be imported eailer than utils.\n */\n/* ============================================================================\n   BASE (GLOBAL)\n   ========================================================================= */\n/**\n * Base number.\n */\n/* ============================================================================\n   COLOUR (GLOBAL)\n   ========================================================================= */\n/**\n * The number colour scale works like the standard typography numbering\n * system, lower numbers represent lighter shades of the colour, with the\n * higher numbers representing the darker shades. Here's the scale:\n *\n *  50 - The lightiest of lights\n * 100 – Ultra-light.\n * 200 – Extra-light.\n * 300 – Semi-light.\n * 400 – Light.\n * 500 – Normal.\n * 600 – Dark.\n * 700 – Semi-dark.\n * 800 – Extra-dark.\n * 900 – Ultra-dark.\n */\n/**\n * Black.\n */\n/**\n * White.\n */\n/**\n * Greys.\n */\n/**\n * Greens.\n */\n/**\n * Legacy greens.\n */\n/**\n * Blues.\n */\n/**\n * Sky blues.\n */\n/**\n * Reds.\n */\n/**\n * Oranges.\n */\n/**\n * Statuses.\n */\n/**\n * Branding.\n */\n/**\n * Form validation error.\n */\n/**\n * Text.\n */\n/**\n * Disabled.\n */\n/**\n * Link.\n */\n/* ============================================================================\n   TYPOGRAPHY (GLOBAL)\n   ========================================================================= */\n/**\n * The scale based on 16:\n *\n * 2x-small - 12\n *  x-small - 13 (App - Badge component)\n *    small - 14 (App - All form components e.g., form field labels)\n *     base - 16 (App - Base text size)\n *    large - 18\n *  x-large - 24\n * 2x-large - 28\n * 3x-large - 32\n * 4x-large - 40\n * 5x-large - 48\n * 6x-large - 56\n * 7x-large - 72 (Documentation - Heading)\n */\n/**\n * Line height.\n */\n/**\n * Families.\n */\n/**\n * Weights.\n */\n/**\n * Headings.\n */\n/* ============================================================================\n   SPACING (GLOBAL)\n   ========================================================================= */\n/**\n * The scale based on 16:\n *\n * 2x-small - 4\n *  x-small - 8 (Vertical space between form label & form input)\n *    small - 12 (Button component top and bottom padding)\n *     base - 16\n *    large - 24 (Button component left and right padding)\n *  x-large - 32\n * 2x-large - 40\n * 3x-large - 48\n * 4x-large - 56\n * 5x-large - 72\n * 6x-large - 96\n */\n/* ============================================================================\n   BREAKPOINTS (GLOBAL)\n   ========================================================================= */\n/**\n * The breakpoints:\n *\n * - Palm: 0–640px\n * - Hand: 641px +\n * - Hand wide: 768px +\n * - Lap: 901px +\n * - Desk: 1200px +\n * - Wall: 1366px +\n *\n * All viewport with and height media queries are to be applied with\n * `em` unit. See:\n * https://cloudfour.com/thinks/the-ems-have-it-proportional-media-queries-ftw/\n *\n * N.B. if you wish to override any of the breakpoints then don't forget to\n * apply this calculation:\n *\n * ([breakpoint-value] / $cmds-g-base-number) * 1em\n */\n/* ============================================================================\n   HiDPI (GLOBAL)\n   ========================================================================= */\n/**\n * The two HiDPI units required for full support, see:\n * http://caniuse.com/#feat=css-media-resolution. Eventually the `dppx` unit\n * will only be required.\n */\n/**\n * Easily target HiDPI resolutions with this media query\n */\n/* stylelint-disable-next-line string-no-newline */\n/* ============================================================================\n   GRID (GLOBAL)\n   ========================================================================= */\n/**\n * Grid column widths.\n */\n/* ============================================================================\n   ANIMATION (GLOBAL)\n   ========================================================================= */\n/**\n * Those four properties can be animated very cheaply:\n * - Position: transform: translate(npx, npx);\n * - Scale: transform: scale(n);\n * - Rotation: transform: rotate(ndeg);\n * - Opacity: opacity: 0...1;\n */\n/**\n * Timing ('transition-duration')\n * - Fast: 0.3s\n *     - Button\n *     - Small components\n *     - Alerts\n *     - Table reorder\n * - Base: 0.4s\n *     - Panels\n *     - Modals\n * - Slow: 0.6s\n *     - Page transitions\n */\n/**\n * Easing ('transition-timing-function')\n * - ease-in-out: moving point to point\n * - ease-out: entering elements\n * - ease-in: exiting elements\n * - linear: opacity or colour changes\n */\n/* ============================================================================\n   UTILITIES\n   ========================================================================= */\n/**\n * CMDS global utilities (mixins, functions and placeholders).\n */\n/* ============================================================================\n   FUNCTIONS (GLOBAL)\n   ========================================================================= */\n/**\n * Convert a pixel value to REM units.\n *\n * Usage:\n * font-size: rem(18);\n */\n/* ============================================================================\n   MIXINS (GLOBAL)\n   ========================================================================= */\n/* ============================================================================\n   PLACEHOLDERS (GLOBAL)\n   ========================================================================= */\n/**\n * Tokens.\n */\n/**\n * Primary.\n *\n * 1. Set to be the exact height of the text so we can get a more accurate\n *    top and bottom padding.\n * 2. Remove `outline` as we provide a strong custom `:focus`.\n * 3. Declare the default color for the hover and focus states to override the\n *    base link color style.\n */\n.c-button {\n  background-color: #61962b;\n  background-image: linear-gradient(to bottom, #81b245, #61962b);\n  border: 1px solid #61962b;\n  border-bottom-color: #30690b;\n  border-radius: 2px;\n  box-shadow: inset 0 1px 0 0 #97c456;\n  color: #fff;\n  display: inline-block;\n  font-weight: 700;\n  line-height: 1;\n  outline: 0;\n  padding: 0.75rem 1.5rem;\n  text-decoration: none;\n  text-shadow: 0 1px 1px #518a1f;\n  transition: background-color 0.3s cubic-bezier(0.42, 0, 1, 1), box-shadow 0.3s cubic-bezier(0.42, 0, 1, 1); }\n  .c-button:hover, .c-button:focus {\n    background-color: #97c456;\n    background-image: linear-gradient(to bottom, #81b245, #97c456);\n    color: #fff; }\n  .c-button:active {\n    /* stylelint-disable max-line-length */\n    box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.08), inset -2px 0 0 rgba(0, 0, 0, 0.03);\n    text-shadow: 0 -1px 1px #518a1f;\n    /* stylelint-enable max-line-length */\n    transform: translateY(0.0625rem); }\n\n/**\n * Secondary, this modifier does not have any hover/focus state changes.\n */\n.c-button--secondary {\n  border-color: #d2d7df;\n  box-shadow: inset 0 1px 0 0 #fff;\n  text-shadow: none; }\n  .c-button--secondary, .c-button--secondary:hover, .c-button--secondary:focus {\n    background-color: #fafafb;\n    background-image: linear-gradient(to bottom, #fafafb, #f5f6f8);\n    color: #8e9aad; }\n  .c-button--secondary:active {\n    text-shadow: none; }\n\n/**\n * Danger.\n */\n.c-button--danger {\n  background-color: #dd362a;\n  background-image: linear-gradient(to bottom, #e85244, #dd362a);\n  border-color: #dd362a;\n  border-bottom-color: #ad0201;\n  box-shadow: inset 0 1px 0 0 #f26d5c;\n  text-shadow: 0 1px 1px #d8281e; }\n  .c-button--danger:hover, .c-button--danger:focus {\n    background-color: #f26d5c;\n    background-image: linear-gradient(to bottom, #e85244, #f26d5c); }\n  .c-button--danger:active {\n    text-shadow: 0 -1px 1px #d8281e; }\n\n/**\n * Small button.\n */\n.c-button--small {\n  font-size: 0.8125rem;\n  padding: 0.5rem 0.75rem; }\n\n/**\n * Disabled state.\n *\n * 1. Needed for when a button is a link as a link doesn't have a `disabled`\n *    attribute.\n */\n.c-button:disabled,\n.c-button.is-disabled {\n  background-color: #f5f6f8;\n  background-image: none;\n  border-color: currentColor;\n  /* stylelint-disable max-line-length */\n  box-shadow: 0 1px 0 0 #fff, inset 0 3px 0 0 rgba(210, 215, 223, 0.3);\n  /* stylelint-enable max-line-length */\n  color: #d2d7df;\n  pointer-events: none;\n  text-shadow: 0 1px 0 #fff; }\n\n/**\n * If the icon is rendered wrap the button text node and the icon in this\n * inner `<span>` container so Flexbox can be used to easily vertically align\n * them both. Cannot put this on the base element due to Flexbox not working on\n * `<button>` elements in some browsers—mainly Firefox—see:\n * https://bugzilla.mozilla.org/show_bug.cgi?id=984869.\n *\n * 1. Ensure JavaScript events fire on parent element.\n */\n.c-button__inner {\n  align-items: center;\n  display: inline-flex;\n  pointer-events: none; }\n\n/**\n * Icon.\n */\n.c-button__icon {\n  color: currentColor;\n  height: 1rem;\n  margin-left: 0.75rem;\n  width: 1rem; }\n", "" ]);
    }, /* 10 */
    /***/
    function(module, exports) {
        function cssWithMappingToString(item, useSourceMap) {
            var content = item[1] || "", cssMapping = item[3];
            if (!cssMapping) return content;
            if (useSourceMap && "function" == typeof btoa) {
                var sourceMapping = toComment(cssMapping);
                return [ content ].concat(cssMapping.sources.map(function(source) {
                    return "/*# sourceURL=" + cssMapping.sourceRoot + source + " */";
                })).concat([ sourceMapping ]).join("\n");
            }
            return [ content ].join("\n");
        }
        // Adapted from convert-source-map (MIT)
        function toComment(sourceMap) {
            return "/*# sourceMappingURL=data:application/json;charset=utf-8;base64," + btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))) + " */";
        }
        /*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/
        // css base code, injected by the css-loader
        module.exports = function(useSourceMap) {
            var list = [];
            // return the list of modules as css string
            // import a list of modules into the list
            return list.toString = function() {
                return this.map(function(item) {
                    var content = cssWithMappingToString(item, useSourceMap);
                    return item[2] ? "@media " + item[2] + "{" + content + "}" : content;
                }).join("");
            }, list.i = function(modules, mediaQuery) {
                "string" == typeof modules && (modules = [ [ null, modules, "" ] ]);
                for (var alreadyImportedModules = {}, i = 0; i < this.length; i++) {
                    var id = this[i][0];
                    "number" == typeof id && (alreadyImportedModules[id] = !0);
                }
                for (i = 0; i < modules.length; i++) {
                    var item = modules[i];
                    // skip already imported module
                    // this implementation is not 100% perfect for weird media query combinations
                    //  when a module is imported multiple times with different media queries.
                    //  I hope this will never occur (Hey this way we have smaller bundles)
                    "number" == typeof item[0] && alreadyImportedModules[item[0]] || (mediaQuery && !item[2] ? item[2] = mediaQuery : mediaQuery && (item[2] = "(" + item[2] + ") and (" + mediaQuery + ")"), 
                    list.push(item));
                }
            }, list;
        };
    } ]);
});