import React, {PureComponent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {Banner} from '@cmds/banner';
import {Button} from '@cmds/button';
import {CodeBlock} from '../CodeBlock';

class SpacingLegacy extends PureComponent {
    constructor(props) {
        super(props);
    }

    handleClick = targetId => () => {
        const scrollPos = document.querySelector(targetId).offsetTop;
        const scrollPad = 50;

        window.scrollTo({
            top: scrollPos - scrollPad,
            behavior: 'smooth',
        });
    }

    render() {
        return (
            <div className="c-content">
                <Spacing type="outside" size="xx-large">
                    <Spacing type="children">
                        <h1 className="doc-h1">Spacing</h1>
                        <Banner
                            appearance="info"
                            heading="This page reflects the legacy Spacing documentation"
                        >
                            <p>
                                <Button
                                    appearance="link"
                                    href="/#/spacing"
                                >Visit new Spacing documentation</Button>
                            </p>
                        </Banner>
                        <p>
                            Spacing can be applied within the boundaries of an element (“inner spacing” or padding), or between elements
                            (“outer spacing” or margin). Spacing in CMDS currently covers the following scenarios:
                        </p>
                        <ul className="doc-margin-paragraph">
                            <li>
                                <Button
                                    appearance="link"
                                    onClick={this.handleClick('#single-equal-inner')}
                                >
                                    Single element equal inner spacing
                                </Button>: equal inner spacing on all four sides of an element
                            </li>
                            <li>
                                <Button
                                    appearance="link"
                                    onClick={this.handleClick('#single-custom-inner')}
                                >
                                    Single element custom inner spacing
                                </Button>: inner spacing on an element that may vary across top/bottom and right/left sides
                            </li>
                            <li>
                                <Button
                                    appearance="link"
                                    onClick={this.handleClick('#single-outer')}
                                >
                                    Single element outer spacing
                                </Button>: outer spacing applied to the bottom of an element
                            </li>
                            <li>
                                <Button
                                    appearance="link"
                                    onClick={this.handleClick('#multiple')}
                                >
                                    Spacing for multiple elements
                                </Button>: outer spacing applied vertically to the child elements of a given element
                            </li>
                            <li>
                                <Button
                                    appearance="link"
                                    onClick={this.handleClick('#horizontal-vertical')}
                                >
                                    Horizontal and vertical spacing only
                                </Button>: utility classes to apply only horizontal or vertical spacing
                            </li>
                        </ul>
                        <h2
                            className="doc-h2"
                            id="single-equal-inner"
                        >
                            Single element equal inner spacing
                        </h2>
                        <p>Applies equal padding to all sides of an element.</p>
                        <h3 className="doc-h3">Usage</h3>
                        <p>Use the class as an additional one on the element that requires the inner spacing.</p>
                        <CodeBlock>
                            {`<div class="c-sample cmds-spacing--inner-large"></div>`}
                        </CodeBlock>
                    </Spacing>
                </Spacing>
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
                <div className="doc-o-container c-section--description">
                    <h2
                        className="doc-h2"
                        id="single-custom-inner"
                    >
                        Single element custom inner spacing
                    </h2>
                    <p>
                        Single element custom inner spacing is for cases where spacing needs to be added to an individual element, and
                        spacing on all four sides is not the same. For vertical spacing patterns across multiple elements, or groups of
                        elements, see <Button
                            appearance="link"
                            onClick={this.handleClick('#multiple')}
                        >
                            Spacing for multiple elements
                        </Button> below.
                    </p>
                    <h3 className="doc-h3">Usage</h3>
                    <p>The scale of spacing is base 16. Each of these variables is accessible in CSS on any project including{' '}
                        <em>@cmds/css-internal</em></p>
                    <p>The spacing variables are numeric, meaning that to use them, you must use them with the <code>rem()</code>
                        function:</p>
                    <CodeBlock>
                        {`padding: rem($cmds-g-spacing-large) rem($cmds-g-spacing);`}
                    </CodeBlock>
                    <h3 className="doc-h3">Variables list</h3>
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
                <div className="doc-o-container c-section--description">
                    <h2
                        className="doc-h2"
                        id="single-outer"
                    >
                        Single element outer spacing
                    </h2>
                    <p>Applies downward margin on the element where the class is added.</p>
                    <h3 className="doc-h3">Usage</h3>
                    <p>Use the class as an additional one on the element that requires the outer spacing.</p>
                    <CodeBlock>
                        {`<div class="c-sample cmds-spacing--outer-small"></div>`}
                    </CodeBlock>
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
                <div className="doc-o-container c-section--description">
                    <h2
                        className="doc-h2"
                        id="multiple"
                    >
                        Spacing for multiple elements
                    </h2>
                    <p>
                        Applied equally to all direct descendant elements, in a single downward direction to prevent collisions. This is
                        generally useful for typography.
                    </p>
                    <p>Currently only two sizes are supported.</p>
                    <h3 className="doc-h3">Usage</h3>
                    <p>
                        Use the class as an additional one on the parent element. The two available classes are
                        <code>cmds-spacing--auto</code> and <code>cmds-spacing--auto-large</code>.
                    </p>
                    <CodeBlock>
                        {`<div class="c-sample cmds-spacing--auto">
    <div class="cmds-spacing--inner">text</div>
    <div class="cmds-spacing--inner">text</div>
    <div class="cmds-spacing--inner">text</div>
    <div class="cmds-spacing--inner">text</div>
</div>`}
                    </CodeBlock>
                </div>
                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Spacing auto example</h4>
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
                        <h4 className="doc-h3">Spacing auto-large example</h4>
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

                <div className="doc-o-container c-section--description">
                    <h2
                        className="doc-h2"
                        id="horizontal-vertical"
                    >
                        Horizontal and vertical spacing only
                    </h2>
                    <p>
                        Applies padding to only the top and bottom of an element (vertical only), or only the left and right sides of an
                        element (horizontal-only).
                    </p>
                    <h3 className="doc-h3">Usage</h3>
                    <p>
                        Use the class as an additional one on the element. The two available classes are
                        <code>cmds-spacing--horizontal-only</code> and <code>cmds-spacing--vertical-only</code>.
                    </p>
                    <CodeBlock>
                        {`<div class="cmds-spacing--inner cmds-spacing--horizontal-only"></div>`}
                    </CodeBlock>
                </div>
                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Horizontal only example</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <div className="cmds-spacing--auto-large">
                            <div className="cmds-spacing--inner cmds-spacing--horizontal-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--horizontal-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--horizontal-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--horizontal-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--horizontal-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--horizontal-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--horizontal-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--horizontal-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--horizontal-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--horizontal-only</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="doc-c-example">
                    <div className="doc-o-container">
                        <h4 className="doc-h3">Vertical only example</h4>
                    </div>
                    <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                        <div className="cmds-spacing--auto-large">
                            <div className="cmds-spacing--inner cmds-spacing--vertical-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--vertical-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--vertical-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--vertical-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--vertical-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--vertical-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--vertical-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--vertical-only</div>
                            </div>
                            <div className="cmds-spacing--inner cmds-spacing--vertical-only doc-c-bg-grey-box">
                                <div className="doc-c-bg-white">.cmds-spacing--inner .cmds-spacing--vertical-only</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="doc-o-container doc-o-container--wider cmds-spacing--outer-4x-large">
                    <Feedback componentName="SpacingLegacy" />
                </div>
            </div>
        );
    }
}

export {SpacingLegacy};
