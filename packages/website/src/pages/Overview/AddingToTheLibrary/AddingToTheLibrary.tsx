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
                                <li>Provide steps to reproduce the bug, or context for the feature addition</li>
                                <li>Clear understanding of the nature of the change, how it would affect current use</li>
                                <li>Consensus from library maintainers on the approach</li>
                                <li>Follow the same standards as making an addition to the library</li>
                            </ul>
                        </Spacing>
                    </Spacing>
                </div>
            </div>
        </div>
    );
};

export {AddingToTheLibrary};
