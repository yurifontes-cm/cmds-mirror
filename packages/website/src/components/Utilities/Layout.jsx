import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

import {UtilitySummary} from './UtilitySummary';

const containSizes = ['192', '232', '304', '400', '480', '560', '664', '768', '800', '896', '960', '1200', '1600'];

const  positionDirections = [
    'top-left',
    'top-right',
    'bottom-right',
    'bottom-left',
    'bottom-center',
    'top-center',
    'center-right',
    'center-left',
];

class Layout extends PureComponent {
    constructor(props) {
        super(props);
    }

    render() {

        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing outsideSize="xx-large">
                        <Spacing childrenSize="base">
                            <h1 className="doc-h1">Layout</h1>
                            <p className="doc-shortdesc">Layout helpers to help maintain consistency and save time.</p>
                        </Spacing>
                    </Spacing>

                    <UtilitySummary
                        title="Vertical align center"
                        description="Vertically align the children of an element"
                        selector=".cmds-g-layout-vertical-center"
                    />

                    <UtilitySummary
                        title="Horizontal align center"
                        description="Horizontal align the children of an element"
                        selector=".cmds-g-layout-horizontal-center"
                    />

                    <UtilitySummary
                        title="Pinned"
                        description="Pins children of an element to the edges of the element. If there are more than 2 children it
                        will evenly space the child elements horizontally"
                        selector=".cmds-g-layout-pinned"
                    />

                    <UtilitySummary
                        title="Positioning"
                        description="Positions a child element in one of the combinations of top, right, bottom, left"
                    />

                    {positionDirections.map((direction) => (
                        <React.Fragment>
                            <h3 className="doc-h3">{direction}</h3>
                            <CodeBlock>{`.cmds-g-layout-position-${direction}`}</CodeBlock>
                        </React.Fragment>
                    ))}

                    <UtilitySummary
                        title="Contained widths"
                        description={
                            <span>
                                A list of set sizes which will apply max-width containers consistently, for situations
                                where these contained widths need to be centered we use `.cmds-g-layout-contain-center`
                            </span>
                        }
                    />
                    {containSizes.map((containSize) => (
                        <React.Fragment>
                            <h3 className="doc-h3">{containSize}</h3>
                            <CodeBlock>{`.cmds-g-layout-contain-${containSize}`}</CodeBlock>
                        </React.Fragment>
                    ))}
                </div>
                <div className="doc-c-example">
                    <h3 className="doc-h3">Examples</h3>
                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <h3 className="doc-h3">Vertical alignment</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div className="doc-c-bg-white cmds-g-layout-vertical-center" style={{height: '200px'}}>
                                    <Button>Calculate</Button>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-layout-vertical-center" style={{height: '200px'}}><Button>Calculate</Button></div>`}
                            </CodeBlock>
                        </Spacing>
                    </div>

                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <h3 className="doc-h3">Horizontal alignment</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div
                                    className="doc-c-bg-white cmds-g-layout-horizontal-center"
                                    style={{height: '200px'}}>
                                    <div><Button>Calculate</Button></div>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-layout-horizontal-center" style={{height: '200px'}}><div><Button>Calculate</Button></div></div>`}
                            </CodeBlock>
                        </Spacing>
                    </div>

                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <h3 className="doc-h3">Pinned layout 2 items</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
                                    <h2>Some text</h2>
                                    <Button>A button</Button>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
    <h2>Some text</h2>
    <Button>A button</Button>
</div>`}
                            </CodeBlock>
                        </Spacing>

                        <h3 className="doc-h3">Pinned layout 3 items</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
                                    <h2>Some text</h2>
                                    <Button>A middle button</Button>
                                    <Button>A button</Button>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
    <h2>Some text</h2>
    <Button>A middle button</Button>
    <Button>A button</Button>
</div>`}
                            </CodeBlock>
                        </Spacing>
                    </div>

                    <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                        <h3 className="doc-h3">Grouping default size</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div className="doc-c-bg-white cmds-g-layout-grouping" style={{height: '100px'}}>
                                    <Button>Proceed</Button>{' '}
                                    <div>
                                        or <Button appearance="link-secondary">cancel</Button>
                                    </div>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-layout-grouping" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                            </CodeBlock>
                        </Spacing>

                        <h3 className="doc-h3">Grouping small size</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div
                                    className="doc-c-bg-white cmds-g-layout-grouping cmds-g-layout-grouping--small"
                                    style={{height: '100px'}}>
                                    <Button>Proceed</Button>{' '}
                                    <div>
                                        or <Button appearance="link-secondary">cancel</Button>
                                    </div>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-layout-grouping cmds-g-layout-grouping--small" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                            </CodeBlock>
                        </Spacing>

                        <h3 className="doc-h3">Grouping tiny size</h3>
                        <Spacing insideHorizontalSize="tiny">
                            <Spacing outsideSize="base">
                                <div
                                    className="doc-c-bg-white cmds-g-layout-grouping cmds-g-layout-grouping--tiny"
                                    style={{height: '100px'}}>
                                    <Button>Proceed</Button>{' '}
                                    <div>
                                        or <Button appearance="link-secondary">cancel</Button>
                                    </div>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                            </CodeBlock>
                        </Spacing>
                    </div>
                </div>
            </div>
        );
    }
}

export {Layout};
