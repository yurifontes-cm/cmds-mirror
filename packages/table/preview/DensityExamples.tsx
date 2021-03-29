import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';

const DensityTable = ({density = 'comfortable'}) => {
    return (
        <Table density={density} appearance="none">
        <thead>
            <tr>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
        </tbody>
    </Table>
    );
}


const DensitySelectable = ({density = "compact"}) => {
    return (
        <React.Fragment>
            <Table density={density} isSticky={true} appearance="data-table">
                <thead>
                    <tr>
                        <Th width="16px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                        <Th textAlign="left" cellSpacing="none">Campaign</Th>
                        <Th width="19%" textAlign="left">Last edited</Th>
                        <Th width="72">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    {selectableTableData.map((item, i) => (
                        <Tr
                            onSelect={(event) => {

                                const isUnchecked = !(event as React.FormEvent<HTMLInputElement>).currentTarget.checked;

                                const isMouseEvent = (event as React.MouseEvent).nativeEvent.offsetX;

                                this.onSelectChange(item.id);
                                if (event && isMouseEvent && isUnchecked) {
                                    const element = (document.activeElement as HTMLElement);

                                    if (element) {
                                        element.blur();
                                    }
                                }
                            }}
                            isSelectableVisible={true}
                            isSelectable={true}
                            id={item.id}
                            actions={tableActionsData}
                            href={item.href}
                            label={item.campaignName}
                        >
                            <Td verticalAlign="middle">{item.campaignName}</Td>
                            <Td verticalAlign="middle" textAlign="left">
                                <div>
                                <div>{item.lastEdited}</div>
                                {item.extra ?
                                <div>{item.extra}</div> : null}
                                {item.additional ?
                                        <div>{item.additional}</div> : null
                                }
                                </div>
                            </Td>
                        </Tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const densityXCompactSelectableMultiLine = () => {
    return (
        <React.Fragment>
            <Table density="x-compact" isSticky={true} appearance="data-table">
                <thead>
                    <tr>
                        <Th width="16px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                        <Th textAlign="left" cellSpacing="none">Campaign</Th>
                        <Th width="19%" textAlign="left">Last edited</Th>
                        <Th width="72">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    {selectableTableData.map((item, i) => (
                        <Tr
                            onSelect={(event) => {

                                const isUnchecked = !(event as React.FormEvent<HTMLInputElement>).currentTarget.checked;

                                const isMouseEvent = (event as React.MouseEvent).nativeEvent.offsetX;

                                this.onSelectChange(item.id);
                                if (event && isMouseEvent && isUnchecked) {
                                    const element = (document.activeElement as HTMLElement);

                                    if (element) {
                                        element.blur();
                                    }
                                }
                            }}
                            isSelectableVisible={true}
                            isSelectable={true}
                            id={item.id}
                            actions={tableActionsData}
                            href={item.href}
                            label={item.campaignName}
                        >
                            <Td verticalAlign="middle">
                                <div>{item.campaignName}</div>
                                <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                            </Td>
                            <Td verticalAlign="middle" textAlign="left">
                                <div>
                                <div>{item.lastEdited}</div>
                                {item.extra ?
                                <div>{item.extra}</div> : null}
                                {item.additional ?
                                        <div>{item.additional}</div> : null
                                }
                                </div>
                            </Td>
                        </Tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const densityXCompactFavorite = () => {
    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
                    <Spacing below="small"><p>The hidden cell for the checkbox needs to have a width of 0 so that the star is flush with the left edge:</p></Spacing>
                    <pre>&lt;Th width="0"&gt;&lt;span className="cmds-g-visuallyhidden"&gt;Select&lt;/span&gt;&lt;/Th&gt;</pre>
                </Banner>
            </Spacing>
            <Table density="x-compact" isSticky={true} appearance="data-table">
                <thead>
                    <tr>
                        <Th width="0"><span className="cmds-g-visuallyhidden">Select</span></Th>
                        <Th textAlign="left" cellSpacing="none">Campaign</Th>
                        <Th width="19%" textAlign="left">Last edited</Th>
                        <Th width="72">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    {selectableTableData.map((item, i) => (
                        <Tr
                            onSelect={(event) => {

                                const isUnchecked = !(event as React.FormEvent<HTMLInputElement>).currentTarget.checked;

                                const isMouseEvent = (event as React.MouseEvent).nativeEvent.offsetX;

                                this.onSelectChange(item.id);
                                if (event && isMouseEvent && isUnchecked) {
                                    const element = (document.activeElement as HTMLElement);

                                    if (element) {
                                        element.blur();
                                    }
                                }
                            }}
                            isSelectableVisible={true}
                            isFavoriteEnabled={true}
                            isSelectable={true}
                            id={item.id}
                            actions={tableActionsData}
                            href={item.href}
                            label={item.campaignName}
                        >
                            <Td verticalAlign="middle">{item.campaignName}</Td>
                            <Td verticalAlign="middle" textAlign="left">
                                <div>
                                <div>{item.lastEdited}</div>
                                {item.extra ?
                                <div>{item.extra}</div> : null}
                                {item.additional ?
                                        <div>{item.additional}</div> : null
                                }
                                </div>
                            </Td>
                        </Tr>
                    ))}
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const densityComfortableTable = () => {
    return (
        <Table density="comfortable" appearance="none">
        <thead>
            <tr>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
        </tbody>
    </Table>
    );
}

const densityXCompact = () => (
    <DensityTable density="x-compact" />
);

const densityXCompactSelectable = () => (
    <DensitySelectable density="x-compact" />
);

const densityExamples = [
    {
        name: 'Comfortable',
        category: 'Density',
        component: densityComfortableTable,
    },
    {
        name: 'X compact',
        category: 'Density',
        component: densityXCompact,
    },
    {
        name: 'X compact selectable',
        category: 'Density',
        component: densityXCompactSelectable,
    },
    {
        name: 'X compact selectable & multi line',
        category: 'Density',
        component: densityXCompactSelectableMultiLine,
    },
    {
        name: 'X compact selectable and favorite',
        category: 'Density',
        component: densityXCompactFavorite,
    },
];

export {densityExamples};