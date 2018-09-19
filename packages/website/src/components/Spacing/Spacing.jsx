import React, {PureComponent} from 'react';
import {Feedback} from '~components/Feedback';

class Spacing extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">Spacing</h1>

                    <h2 className="doc-h2">Spacing variables</h2>
                    <p>
                        The scale of spacing is base 16. Each of these variables is accessible in CSS on any project including{' '}
                        <em>@cmds/css-internal</em>
                    </p>
                    <ul className="doc-margin-paragraph">
                        <li>
                            <strong>$cmds-g-spacing-2x-small</strong> - 4px / 0.25rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-x-small</strong> - 8px (Vertical space between form label & form input) / 0.5rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-small</strong> - 12px (Button component top and bottom padding) / 0.75rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing</strong> - 16px / 1rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-large</strong> - 24px (Button component left and right padding) / 1.5rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-x-large</strong> - 32px / 2rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-2x-large</strong> - 40px / 2.5rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-3x-large</strong> - 48px / 3rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-4x-large</strong> - 56px / 3.5rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-5x-large</strong> - 72px / 4.5rem
                        </li>
                        <li>
                            <strong>$cmds-g-spacing-6x-large</strong> - 96px / 6rem
                        </li>
                    </ul>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Spacing classes</h2>
                    <p>
                        Spacing classes are typically applied in a single direction to prevent collisions, the spacing applied in CMDS is
                        applied in a downward direction.
                        <em>outer</em> classes apply <strong>margin</strong>, <em>inner</em> classes apply padding.
                    </p>
                </div>

                <div className="doc-o-container">
                    <h3 className="doc-h3">Spacing inner</h3>
                    <p>Applies equal padding to all sides of an element</p>
                </div>

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Examples</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider">
                        <div className="cmds-spacing--inner-2x-small doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-2x-small</div>
                        </div>
                        <div className="cmds-spacing--inner-x-small doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-x-small</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner</div>
                        </div>
                        <div className="cmds-spacing--inner-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-large</div>
                        </div>
                        <div className="cmds-spacing--inner-x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-x-large</div>
                        </div>
                        <div className="cmds-spacing--inner-2x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-2x-large</div>
                        </div>
                        <div className="cmds-spacing--inner-3x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-3x-large</div>
                        </div>
                        <div className="cmds-spacing--inner-4x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-4x-large</div>
                        </div>
                        <div className="cmds-spacing--inner-5x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-5x-large</div>
                        </div>
                        <div className="cmds-spacing--inner-6x-large doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--inner-6x-large</div>
                        </div>
                    </div>
                </div>

                <div className="doc-o-container">
                    <h3 className="doc-h3">Spacing outer</h3>
                    <p>
                        Applies downward margin on the element where the class is added.
                    </p>
                </div>

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Examples</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-2x-small">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-2x-small</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-x-small">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-x-small</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-small">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-small</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer">
                            <div className="doc-c-bg-white">.cmds-spacing--outer</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-x-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-2x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-2x-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-3x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-3x-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-4x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-4x-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-5x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-5x-large</div>
                        </div>
                        <div className="cmds-spacing--inner doc-c-bg-grey-box cmds-spacing--outer-6x-large">
                            <div className="doc-c-bg-white">.cmds-spacing--outer-6x-large</div>
                        </div>
                    </div>
                </div>

                <div className="doc-o-container">
                    <h3 className="doc-h3">Spacing auto</h3>
                    <p>
                        Auto spacing classes will apply to all direct descendent elements equally, this is generally useful for typography.
                    </p>
                </div>

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Examples</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <div className="cmds-spacing--auto">
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto (set on parent)</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="doc-o-container">
                    <h3 className="doc-h3">Spacing auto-large</h3>
                </div>

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Examples</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <div className="cmds-spacing--auto-large">
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto-large (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto-large (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto-large (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto-large (set on parent)</div>
                            </div>
                            <div className="cmds-spacing--inner doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--auto-large (set on parent)</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                    <Feedback componentName="Spacing" />
                </div>
            </div>
        );
    }
}

export {Spacing};
