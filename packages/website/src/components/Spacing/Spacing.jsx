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
                    <p>The scale is based on 16:</p>
                    <ul className="doc-margin-paragraph">
                        <li>
                            <strong>2x-small</strong> - 4px
                        </li>
                        <li>
                            <strong>x-small</strong> - 8px (Vertical space between form label & form input)
                        </li>
                        <li>
                            <strong>small</strong> - 12px (Button component top and bottom padding)
                        </li>
                        <li>
                            <strong>base</strong> - 16px
                        </li>
                        <li>
                            <strong>large</strong> - 24px (Button component left and right padding)
                        </li>
                        <li>
                            <strong>x-large</strong> - 32px
                        </li>
                        <li>
                            <strong>2x-large</strong> - 40px
                        </li>
                        <li>
                            <strong>3x-large</strong> - 48px
                        </li>
                        <li>
                            <strong>4x-large</strong> - 56px
                        </li>
                        <li>
                            <strong>5x-large</strong> - 72px
                        </li>
                        <li>
                            <strong>6x-large</strong> - 96px
                        </li>
                    </ul>
                </div>

                <div className="doc-o-container">
                    <h2 className="doc-h2">Examples</h2>
                </div>

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h3 className="doc-h3">Spacing inner</h3>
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

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h3 className="doc-h3">Spacing outer</h3>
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

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h3 className="doc-h3">Spacing auto</h3>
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

                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h3 className="doc-h3">Spacing auto-large</h3>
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
