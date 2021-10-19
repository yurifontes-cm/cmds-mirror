import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Table, Tr, Th, Td} from '@cmds/table';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import './TableExamples.scss';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
        ],
    },
    {
        name: 'Th and Td options',
        id: 'td-th',
        type: 'options',
        values: [
            {
                name: 'Left aligned text',
                id: 'isLeftAligned',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const TableExamples = () => {
    const tableActionsData = [
        {
            id: 'copy',
            name: 'Copy',
            onClick: () => {
                console.log('you clicked copy');
            },
        },
        {
            id: 'design-spam-test',
            name: 'Run a design and spam test',
            onClick: () => {
                console.log('you clicked run a design and spam test');
            },
        },
        {
            id: 'delete-campaign',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete');
            },
            isDestructiveAction: true,
        },
    ];

    const dataTableData = [
        {
            id: '1',
            href: 'https://cmds.campmon.com/',
            campaignName: 'This Time Tomorrow',
            sent: 'Just now',
            recipients: '14',
            opens: '100%',
            clicks: '50%',
        },
        {
            id: '2',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Something Sweet',
            sent: '3 minutes ago',
            recipients: '380',
            opens: '26.31%',
            clicks: '0%',
        },
        {
            id: '3',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Wedding March',
            sent: '22 hours ago',
            recipients: '1,206',
            opens: '82.91%',
            clicks: '80%',
        },
        {
            id: '4',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Fly Away',
            sent: '2 days ago',
            recipients: '38',
            opens: '39.47%',
            clicks: '66.67%',
        },
        {
            id: '5',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Threw It Away',
            sent: '1 year ago',
            recipients: '94',
            opens: '96.81%',
            clicks: '100%',
        },
        {
            id: '6',
            href: 'https://cmds.campmon.com/',
            campaignName: 'Why Are You Crying?',
            sent: '2 years ago',
            recipients: '922',
            opens: '80%',
            clicks: '41%',
        },
    ];

    const [exampleState, setExampleState] = useState<any>({
        isSelectable: false,
        hasCustomActions: false,
        density: 'x-compact',
        isLeftAligned: false,
    });

    const [selectedTableRows, updateSelectedTableRows] = useState([] as any);

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedTableRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedTableRows(selectedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedTableRows([rowId, ...selectedTableRows]);
        }
    };

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: [],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{paddingTop: '1.5rem'}}>
                                <Table id="table-preview" density={exampleState.density}>
                                    <thead>
                                        <tr>
                                            {exampleState.isSelectable && (
                                                <Th width="16px">
                                                    <span className="cmds-g-visuallyhidden">Select</span>
                                                </Th>
                                            )}
                                            <Th
                                                className="c-campaigns-table-name"
                                                textAlign="left"
                                                cellSpacing={exampleState.isSelectable ? 'none' : undefined}>
                                                Campaign
                                            </Th>
                                            <Th className="c-campaigns-table-opened" textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                Opened
                                            </Th>
                                            <Th className="c-campaigns-table-clicked" textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                Clicked
                                            </Th>
                                            <Th className="c-campaigns-table-recipients" textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                Recipients
                                            </Th>
                                            <Th
                                                textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                                                className={classNames({
                                                    'c-campaigns-table-sent': true,
                                                    'c-campaigns-table-sent--has-custom-actions': exampleState.hasCustomActions
                                                })}
                                            >
                                                Sent
                                            </Th>
                                            <Th width="72px">
                                                <span className="cmds-g-visuallyhidden">Other actions</span>
                                            </Th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dataTableData.map((item, i) => (
                                            <Tr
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
                                                                    console.log('you clicked Copy!');
                                                                }}>
                                                                Copy
                                                            </button>
                                                        </div>
                                                    )
                                                }
                                                isActionsHidden={selectedTableRows.length > 0}
                                                id={item.id}
                                                actions={tableActionsData}
                                                href={item.href}
                                                label={item.campaignName}>
                                                <Td
                                                    className="c-campaigns-table-name"
                                                    verticalAlign="middle">
                                                    {item.campaignName}
                                                </Td>
                                                <Td
                                                    className="c-campaigns-table-opened"
                                                    verticalAlign="middle"
                                                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                    {item.opens}
                                                </Td>
                                                <Td
                                                    className="c-campaigns-table-clicked"
                                                    verticalAlign="middle"
                                                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                    {item.clicks}
                                                </Td>
                                                <Td
                                                    className="c-campaigns-table-recipients"
                                                    verticalAlign="middle"
                                                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}>
                                                    {item.recipients}
                                                </Td>
                                                <Td
                                                    verticalAlign="middle"
                                                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                                                    className={classNames({
                                                        'c-campaigns-table-sent': true,
                                                        'c-campaigns-table-sent--has-custom-actions': exampleState.hasCustomActions
                                                    })}>
                                                    {item.sent}
                                                </Td>
                                            </Tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['hasCustomActions', 'density']}
                name="Tr"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                cssCode={`.c-campaigns-table-name {
    width: 180px;
}

.c-campaigns-table-sent {
    width: 23%;
} ${exampleState.hasCustomActions ? `

.c-campaigns-table-sent.c-campaigns-table-sent--has-custom-actions {
    padding-right: 50px;
    width: 35%;
}` : ''}

.c-campaigns-table-recipients,
.c-campaigns-table-clicked {
    display: none;
}

@media (min-width: 1380px) {
    .c-campaigns-table-name {
        width: 40%;
    }

    .c-campaigns-table-opened,
    .c-campaigns-table-recipients,
    .c-campaigns-table-clicked {
        display: table-cell;
        width: 20%;
    }
}`}
                overrideOutput={`
import React, {useState} from 'react';
import {Table, Th, Td, Tr} from '@cmds/table';

const Example = () => {
    return (
        <Table
            id="example-table"
            density="${exampleState.density}"
        >
            <thead>
                <tr>${
                    exampleState.isSelectable
                        ? `
                    <Th width="16px">
                        <span className="cmds-g-visuallyhidden">Select</span>
                    </Th>`
                        : ``
                }
                    <Th textAlign="left"${exampleState.isSelectable ? ` cellSpacing="none"` : ''}>Campaign</Th>
                    <Th className="c-campaigns-table-opened" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Opened</Th>
                    <Th className="c-campaigns-table-clicked" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Clicked</Th>
                    <Th className="c-campaigns-table-recipients" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Recipients</Th>
                    <Th className="c-campaigns-table-sent${exampleState.hasCustomActions ? ' c-campaigns-table-sent--has-custom-actions' : ''}" textAlign="${
                    exampleState.isLeftAligned ? 'left' : 'right'
                }">Sent</Th>
                    <Th width="72px">
                        <span className="cmds-g-visuallyhidden">Other actions</span>
                    </Th>
                </tr>
            </thead>
            <tbody>
                <Tr
                    id="table-row-1"
                    href="https://cmds.campmon.com/"
                    actions={[
                        {
                            id: 'copy',
                            name: 'Copy',
                            onClick: () => {
                                console.log('you clicked copy');
                            },
                        },
                        {
                            id: 'design-spam-test',
                            name: 'Run a design and spam test',
                            onClick: () => {
                                console.log('you clicked run a design and spam test');
                            },
                        },
                        {
                            id: 'delete-campaign',
                            name: 'Delete',
                            onClick: () => {
                                console.log('you clicked delete');
                            },
                            isDestructiveAction: true,
                        },
                    ]} ${
                        exampleState.isSelectable
                            ? `
                    isSelectable={true}
                    onSelect={() => {onSelectChange()}} // write your own function`
                            : ''
                    } ${
                    exampleState.hasCustomActions
                        ? `
                    customRowActionSlot={
                        <button onClick={() => {console.log('you clicked copy')}}>
                            Copy
                        </button>
                    }`
                        : ''
                }
                >
                    <Td verticalAlign="middle">This Time Tomorrow</Td>
                    <Td className="c-campaigns-table-opened" verticalAlign="middle" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">100%</Td>
                    <Td className="c-campaigns-table-clicked" verticalAlign="middle" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">50%</Td>
                    <Td className="c-campaigns-table-recipients" verticalAlign="middle" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">14</Td>
                    <Td className="c-campaigns-table-sent${exampleState.hasCustomActions ? ' c-campaigns-table-sent--has-custom-actions' : ''}" verticalAlign="middle" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Just now</Td>
                </Tr>
            </tbody>
        </Table>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TableExamples};
