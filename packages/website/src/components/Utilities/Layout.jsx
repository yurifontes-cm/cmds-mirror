import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';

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

                    <h2 className="doc-h2">Vertical align center</h2>
                    <p>Vertically align the children of an element</p>
                    <CodeBlock>{'.cmds-g-layout-vertical-center'}</CodeBlock>

                    <h2 className="doc-h2">Horizontal align center</h2>
                    <p>Horizontal align the children of an element</p>
                    <CodeBlock>{'.cmds-g-layout-horizontal-center'}</CodeBlock>

                    <h2 className="doc-h2">Pinned</h2>
                    <p>
                        Pins children of an element to the edges of the element. If there are more than 2 children it
                        will evenly space the child elements horizontally
                    </p>
                    <CodeBlock>{'.cmds-g-layout-pinned'}</CodeBlock>

                    <h2 className="doc-h2">Contained widths</h2>
                    <p>
                        A list of set sizes which will apply max-width containers consistently, for situations where
                        these contained widths need to be centered we use `.cmds-g-layout-contain-center`, this will
                        apply a `margin-left: auto` and a `margin-right: auto`
                    </p>
                    <h3 className="doc-h3">192</h3>
                    <CodeBlock>.cmds-g-layout-contain-192</CodeBlock>
                    <h3 className="doc-h3">232</h3>
                    <CodeBlock>.cmds-g-layout-contain-232</CodeBlock>
                    <h3 className="doc-h3">304</h3>
                    <CodeBlock>.cmds-g-layout-contain-304</CodeBlock>
                    <h3 className="doc-h3">400</h3>
                    <CodeBlock>.cmds-g-layout-contain-400</CodeBlock>
                    <h3 className="doc-h3">480</h3>
                    <CodeBlock>.cmds-g-layout-contain-480</CodeBlock>
                    <h3 className="doc-h3">560</h3>
                    <CodeBlock>.cmds-g-layout-contain-560</CodeBlock>
                    <h3 className="doc-h3">664</h3>
                    <CodeBlock>.cmds-g-layout-contain-664</CodeBlock>
                    <h3 className="doc-h3">768</h3>
                    <CodeBlock>.cmds-g-layout-contain-768</CodeBlock>
                    <h3 className="doc-h3">800</h3>
                    <CodeBlock>.cmds-g-layout-contain-800</CodeBlock>
                    <h3 className="doc-h3">896</h3>
                    <CodeBlock>.cmds-g-layout-contain-896</CodeBlock>
                    <h3 className="doc-h3">960</h3>
                    <CodeBlock>.cmds-g-layout-contain-960</CodeBlock>
                    <h3 className="doc-h3">1200</h3>
                    <CodeBlock>.cmds-g-layout-contain-1200</CodeBlock>
                    <h3 className="doc-h3">1600</h3>
                    <CodeBlock>.cmds-g-layout-contain-1600</CodeBlock>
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
                                <div className="doc-c-bg-white cmds-g-horizontal-vertical-center" style={{height: '200px'}}>
                                    <Button>Calculate</Button>
                                </div>
                            </Spacing>
                            <CodeBlock>
                                {`<div className="cmds-g-horizontal-vertical-center" style={{height: '200px'}}><Button>Calculate</Button></div>`}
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
