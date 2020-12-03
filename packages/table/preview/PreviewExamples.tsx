import React, {Component, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';
import {densityExamples} from './DensityExamples';
import {favoriteExamples} from './FavoriteExamples';
import {basicExamples} from './BasicExamples';
import {stickyExamples} from './StickyExamples';
import {selectableExamples} from './SelectableExamples';

// const tableActionsData = [
//         {
//             id: 'duplicate',
//             name: 'Duplicate',
//             onClick: () => {
//                 console.log('you clicked duplicate');
//             },
//         },
//         {
//             id: 'design-spam-test',
//             name: 'Run a design and spam test',
//             onClick: () => {
//                 console.log('you clicked run a design and spam test');
//             },
//         },
//         {
//             id: 'delete-campaign',
//             name: 'Delete',
//             onClick: () => {
//                 console.log('you clicked delete');
//             },
//             isDestructiveAction: true,
//         },
//     ];

    const dataTableData = [
        {
            id: '1',
            href: 'https://cmds.campmon.com/',
            campaignName: 'This Time Tomorrow',
            lastEdited: 'Just now',
        },
        {
            id: '2',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Something Sweet',
            lastEdited: '3 minutes ago',
        },
        {
            id: '3',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Wedding March',
            lastEdited: '22 hours ago',
        },
        {
            id: '4',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Fly Away',
            lastEdited: '2 days ago',
        },
        {
            id: '5',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Threw It Away',
            lastEdited: '11 November 2019',
        },
        {
            id: '6',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Why Are You Crying?',
            lastEdited: '1 November 2019',
        },
    ];


const controls = [
    {
        name: 'Density',
        id: 'density',
        type: 'union',
        values: [
            {
                name: 'Comfortable (default)',
                id: 'comfortable',
            },
            {
                name: 'X-compact',
                id: 'x-compact',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Selectable rows',
                id: 'isSelectable',
            },
            {
                name: 'Custom actions (on hover)',
                id: 'hasCustomActions',
            },
            {
                name: 'Show menu on hover',
                id: 'showMenuOnHover',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        isSelectable: false,
        showMenuOnHover: false,
        hasCustomActions: false,
        density: 'comfortable',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {


    const [selectedTableRows, updateSelectedTableRows] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedTableRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedTableRows(selectedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedTableRows([rowId, ...selectedTableRows]);
        }
    };

    return (
        <div style={{paddingTop: '1.5rem'}}>
            <Table id="table-preview" appearance="data-table" density={exampleState.density}>
                <thead>
                    <tr>
                        {exampleState.isSelectable && (
                            <Th width="16px">
                                <span className="cmds-g-visuallyhidden">Select</span>
                            </Th>
                        )}
                        <Th
                            textAlign="left"
                            cellSpacing={
                                exampleState.isSelectable
                                    ? 'none'
                                    : undefined
                            }>
                            Campaign
                        </Th>
                        <Th width="19%" textAlign="right">
                            Last edited
                        </Th>
                        <Th width="72px">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    {dataTableData.map((item, i) => (
                        <Tr
                            isMenuVisible={!exampleState.showMenuOnHover}
                            onSelect={() => onSelectChange(item.id)}
                            isSelectable={exampleState.isSelectable}
                            isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                            isSelected={
                                exampleState.isSelectable && selectedTableRows.includes(item.id)
                                    ? true
                                    : false
                            }
                            customRowActionSlot={
                                exampleState.hasCustomActions && (
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            width: '246px',
                                            justifyContent: 'flex-end',
                                            height: '100%',
                                            paddingRight: '8px',
                                        }}>
                                        <button
                                            style={{
                                                background: '#fff',
                                                border: '1px solid #d2d7df',
                                                height: '32px',
                                                borderRadius: '3px',
                                                padding: '1px 8px',
                                            }}
                                            onClick={() => {
                                                console.log('you clicked it!');
                                            }}>
                                            Duplicate
                                        </button>
                                    </div>
                                )
                            }
                            isActionsHidden={selectedTableRows.length > 0}
                            id={item.id}
                            actions={tableActionsData}
                            href={item.href}
                            label={item.campaignName}>
                            <Td verticalAlign="middle">{item.campaignName}</Td>
                            <Td verticalAlign="middle" textAlign="right">
                                {item.lastEdited}
                            </Td>
                        </Tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...basicExamples,
    ...stickyExamples,
    ...selectableExamples,
    ...favoriteExamples,
    ...densityExamples,
];

export {examples};
