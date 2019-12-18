import React, {useState, useEffect} from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';
import {Button} from '@cmds/button';
import {Tabs, Tab} from '@cmds/tabs';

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

const layoutTabs = [
   {
       id: 'center-alignment',
   },
   {
       id: 'pinned',
   },
   {
       id: 'positioning',
   },
   {
       id: 'contained',
   },
   {
       id: 'grouping',
   }
]

const Layout = ({routeParams}) => {

        const [currentTab, setActiveTab] = useState(0);

        const {match} = routeParams;

        const {params} = match;

        const {topic} = params;

        useEffect(() => {
            // on  first load, set the active tab, if there is no param, set to default (0)
            if (topic === undefined) {
                setActiveTab(0);
                return;
            }

            // find the active topic that matches the section
            const activeTab = layoutTabs.findIndex(section => {
                return section.id === topic;
            });
    
            setActiveTab(activeTab);
    
        }, []);


        return (
            <div className="c-content">
                <div className="doc-description">
                    <Spacing outsideSize="xx-large">
                        <Spacing childrenSize="base">
                            <h1 className="doc-h1">Layout</h1>
                            <p className="doc-shortdesc">Layout helpers to help maintain consistency and save time.</p>
                        </Spacing>
                    </Spacing>
                </div>

                <Tabs id="layout-utils" activeTab={currentTab} label="Layout utilities" onSelect={(selectedIndex) => {

                    const newTab = layoutTabs[selectedIndex];
                    // since we can't pass in a React router link into this component yet, use the history API
                    history.pushState({}, '', `/#/layout/${newTab.id}`);
                    setActiveTab(selectedIndex);
                }}>
                    <Tab id="center-alignment" title="Center alignment">
                        <UtilitySummary
                            title="Vertical align center"
                            description="Vertically align the children of an element"
                            selector=".cmds-g-layout-vertical-center"
                        />
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <h3 className="doc-h3">Example</h3>
                            <Spacing insideHorizontalSize="tiny">
                                <Spacing outsideSize="base">
                                    <div className="doc-c-bg-white cmds-g-layout-vertical-center" style={{height: '200px'}}>
                                        <Button id="calculate">Calculate</Button>
                                    </div>
                                </Spacing>
                                <Codeblock language="html">
                                    {`<div className="cmds-g-layout-vertical-center" style={{height: '200px'}}><Button>Calculate</Button></div>`}
                                </Codeblock>
                            </Spacing>
                        </div>
                        <UtilitySummary
                            title="Horizontal align center"
                            description="Horizontal align the children of an element"
                            selector=".cmds-g-layout-horizontal-center"
                        />
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <h3 className="doc-h3">Example</h3>
                            <Spacing insideHorizontalSize="tiny">
                                <Spacing outsideSize="base">
                                    <div
                                        className="doc-c-bg-white cmds-g-layout-horizontal-center"
                                        style={{height: '200px'}}>
                                        <div><Button>Calculate</Button></div>
                                    </div>
                                </Spacing>
                                <Codeblock language="html">
                                    {`<div className="cmds-g-layout-horizontal-center" style={{height: '200px'}}><div><Button>Calculate</Button></div></div>`}
                                </Codeblock>
                            </Spacing>
                        </div>
                    </Tab>
                    <Tab id="pinned" title="Pinned layout">
                        <UtilitySummary
                            title="Pinned"
                            description="Pins children of an element to the edges of the element. If there are more than 2 children it
                            will evenly space the child elements horizontally"
                            selector=".cmds-g-layout-pinned"
                        />
                        <Spacing childrenSize="base">
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <h3 className="doc-h3">Example: Pinned layout with 2 items</h3>
                            <Spacing insideHorizontalSize="tiny">
                                <Spacing outsideSize="base">
                                    <div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
                                        <h2>Some text</h2>
                                        <Button>A button</Button>
                                    </div>
                                </Spacing>
                                <Codeblock language="html">
                                    {`<div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
    <h2>Some text</h2>
    <Button>A button</Button>
</div>`}
                                </Codeblock>
                            </Spacing>
                        </div>
                        <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
                            <h3 className="doc-h3">Example: Pinned layout with 3 items</h3>
                            <Spacing insideHorizontalSize="tiny">
                                <Spacing outsideSize="base">
                                    <div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
                                        <h2>Some text</h2>
                                        <Button>A middle button</Button>
                                        <Button>A button</Button>
                                    </div>
                                </Spacing>
                                <Codeblock language="html">
                                    {`<div className="doc-c-bg-white cmds-g-layout-pinned" style={{height: '100px'}}>
    <h2>Some text</h2>
    <Button>A middle button</Button>
    <Button>A button</Button>
</div>`}
                                </Codeblock>
                            </Spacing>
                        </div>
                        </Spacing>
                    </Tab>
                    <Tab id="positioning" title="Positioning">
                        <UtilitySummary
                            title="Positioning"
                            description="Positions a child element in one of the combinations of top, right, bottom, left"
                        />

                        {positionDirections.map((direction) => (
                            <React.Fragment>
                                <h3 className="doc-h3">{direction}</h3>
                                <Codeblock language="css">{`.cmds-g-layout-position-${direction}`}</Codeblock>
                            </React.Fragment>
                        ))}
                    </Tab>
                    <Tab id="contained" title="Contained widths">
                        <UtilitySummary
                            title="Contained widths"
                            description={
                                <span>
                                    A list of set sizes which will apply max-width containers consistently, for situations
                                    where these contained widths need to be centered we use <code>.cmds-g-layout-contain-center</code>
                                </span>
                            }
                        />
                        {containSizes.map((containSize) => (
                            <React.Fragment>
                                <h3 className="doc-h3">{containSize}</h3>
                                <Codeblock language="css">{`.cmds-g-layout-contain-${containSize}`}</Codeblock>
                            </React.Fragment>
                        ))}
                    </Tab>
                    <Tab id="grouping" title="Grouping">
                        <Spacing childrenSize="base">
                            <h2 className="doc-h2">Grouping examples</h2>
                            <p>Use the grouping helper to group several elements together that require horizontal spacing between them.</p>
                            <Spacing childrenSize="base">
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
                                    <Codeblock language="html">
                                {`<div className="cmds-g-layout-grouping" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                                    </Codeblock>
                                </Spacing>
                            </div>
                            <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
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
                                    <Codeblock language="html">
                                {`<div className="cmds-g-layout-grouping cmds-g-layout-grouping--small" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                                    </Codeblock>
                                </Spacing>
                            </div>
                            <div className="doc-c-bg-grey-box doc-c-bg-grey-box--no-border">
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
                                    <Codeblock language="html">
                                {`<div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny" style={{height: '100px'}}>
    <Button>Proceed</Button>{' '}
    <div>
        or <Button appearance="link-secondary">cancel</Button>
    </div>
</div>`}
                                    </Codeblock>
                                </Spacing>
                            </div>
                            </Spacing>
                        </Spacing>
                    </Tab>
                </Tabs>
            </div>
        );

}

export {Layout};
