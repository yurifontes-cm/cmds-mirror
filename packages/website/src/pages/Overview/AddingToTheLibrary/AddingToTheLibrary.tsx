import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Spacing} from '../../../components/Spacing';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {Link} from 'react-router-dom';

const AddingToTheLibrary = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Contributing';
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Contributing to CMDS"
                introduction="We maintain a high standard for the components in our library and always welcome feedback and suggestions for improvement."
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <Spacing between="32">
                        <Spacing between="16">
                            <HeadingWithLink
                                component={<h2 className="cmds-docs-heading-size-large">Requirements for new components</h2>}
                                id="requirements-new-components"
                            />
                            <h3 className="cmds-docs-heading-size-medium">Introduction to the library</h3>
                            <p>New contributions should meet the following:</p>
                            <ul>
                                <li>Clear rationale as to why it belongs in the library</li>
                                <li>Is used multiple times in the codebase, signifying demand</li>
                                <li>Guidelines for where it is and isn’t appropriate to use</li>
                                <li>Interactivity thoroughly considered and accounted for (such as hover, active, focus, and disabled states)</li>
                                <li>Accessibly designed, with colour contrast &amp; font size checked, and keyboard navigable, at a minimum (<a href="https://www.w3.org/WAI/WCAG2AA-Conformance">WCAG AA 2.0</a> compliant)</li>
                            </ul>
                        </Spacing>
                        <Spacing between="16">
                            <h3 className="cmds-docs-heading-size-medium">Adoption readiness</h3>
                            <p>A component is ready to use when it is thoroughly documented with:</p>
                            <ul>
                                <li>Real-world configurable component examples showing the different permutations available</li>
                                <li>Code sample generation</li>
                                <li>CSS custom property definitions</li>
                                <li>Component API definitions and available values</li>
                            </ul>
                            <p>The following should also be complete:</p>
                            <ul>
                                <li>Type definitions</li>
                                <li>Tests covering the APIs of the component</li>
                            </ul>
                        </Spacing>
                        <Spacing between="16">
                            <HeadingWithLink
                                component={<h2 className="cmds-docs-heading-size-large">Requirements for updating components</h2>}
                                id="requirements-updating-components"
                            />
                            <ul>
                                <li>A bug or feature request has been logged as an issue in Github</li>
                                <li>Provide steps to reproduce the bug, or context for the feature addition request</li>
                                <li>Clear understanding of the nature of the change, how it would affect current use</li>
                                <li>Consensus from library maintainers on the approach</li>
                                <li>Follow the same standards as making an addition to the library</li>
                            </ul>
                        </Spacing>
                        <Spacing between="16">
                            <HeadingWithLink
                                component={<h2 className="cmds-docs-heading-size-large">Naming convention</h2>}
                                id="naming-convention"
                            />
                            <HeadingWithLink
                                component={<h3>Component name</h3>}
                                id="component-name"
                            />
                            <p>The component name clearly and succinctly describes the purpose of the component.</p>
                            <h4>Child component names</h4>
                            <p>If there are component variants exportable from the main component package, they are named in a way that reflects the relationship to the main component:</p>
                            <ul>
                                <li>OverflowMenuItem (from OverflowMenu)</li>
                                <li>AlertDialog, ChoiceDialog, and CreateDialog (from Dialog)</li>
                                <li>IconButton, FilterButton (from Button)</li>
                                <li>Toaster (from Toast)</li>
                                <li>SearchInput (from Input)</li>
                            </ul>
                        </Spacing>
                        <Spacing between="16">
                            <HeadingWithLink
                                component={<h3>Common property names for API</h3>}
                                id="common-property-names"
                            />
                            <p>Where possible, try and use the names of existing attributes in HTML or React:</p>
                            <ul>
                                <li><code>id</code> (string)</li>
                                <li><code>disabled</code> (boolean)</li>
                                <li><code>label</code> (string)</li>
                                <li><code>name</code> (string)</li>
                                <li><code>onBlur</code> (function)</li>
                                <li><code>onClick</code> (function)</li>
                                <li><code>onKeyDown</code> (function)</li>
                            </ul>
                            <p>Other common properties used throughout the system include:</p>
                            <ul>
                                <li><code>isActive</code> (boolean)</li>
                                <li><code>isLoading</code> (boolean)</li>
                                <li><code>isInvalid</code> (boolean)</li>
                                <li><code>size</code> (union)</li>
                                <li><code>appearance</code> (union)</li>
                                <li><code>actionSlot</code> (React.ReactNode)</li>
                                <li><code>iconSlot</code> (React.ReactNode)</li>
                            </ul>
                            <p>For boolean types, use <code>is</code> or <code>has</code> as a prefix.</p>
                        </Spacing>
                        <Spacing between="16">
                            <HeadingWithLink
                                component={<h3>SASS variables</h3>}
                                id="sass-variables"
                            />
                            <p>SASS variables are always prefixed with <code>$cmds-</code> or <code>$cmds-g-</code> when created for a global context.</p>
                            <p>When used for a specific component, follow the format below as closely as possible:</p>
                            <ul>
                                <li><code>cmds</code> namespace</li>
                                <li>Component name (<code>dialog</code>)</li>
                                <li>Component state (<code>hover</code> or <code>takeover</code>)</li>
                                <li>Property category (<code>background</code> or <code>position</code>)</li>
                                <li>Property name (<code>color</code> or <code>bottom</code>)</li>
                            </ul>
                            <p>Some examples:</p>
                            <ul>
                                <li><code>$cmds-input-border-radius</code> (border radius value of an input)</li>
                                <li><code>$cmds-tooltip-position-bottom</code> (bottom position of a tooltip)</li>
                                <li><code>$cmds-tooltip-arrow-position-left</code> (left position of a tooltip’s arrow)</li>
                                <li><code>$cmds-dialog-button-hover-color</code> (text color of a button in a dialog)</li>
                                <li><code>$cmds-dialog-button-hover-background-color</code> (background color of a button in a dialog when it is hovered)</li>
                                <li><code>$cmds-dialog-takeover-button-hover-box-shadow</code> (box shadow of a button in a takeover-variant dialog when it is hovered)</li>
                            </ul>
                        </Spacing>
                        <Spacing between="16" bottom="32">
                            <HeadingWithLink
                                component={<h3>CSS custom properties</h3>}
                                id="css-custom-props"
                            />
                            <p>Custom properties are named in a similar fashion to SASS variables, but should always be prefixed with <code>--cmds-interface-</code> or <code>--cmds-g-</code> for a global context.</p>
                            <ul>
                                <li><code>--cmds-interface-avatar-background-color</code></li>
                                <li><code>--cmds-interface-avatar-text-color</code></li>
                                <li><code>--cmds-interface-box-close-icon-dimensions</code></li>
                                <li><code>--cmds-g-form-focus-inner-ring-color</code></li>
                                <li><code>--cmds-g-color-link-secondary</code></li>

                            </ul>
                        </Spacing>
                    </Spacing>
                </div>
            </div>
        </div>
    );
};

export {AddingToTheLibrary};
