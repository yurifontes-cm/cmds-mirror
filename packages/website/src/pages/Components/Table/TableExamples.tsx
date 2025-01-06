import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Table, TableHeader, Tr, Th, Td} from '@cmds/table';
import {Button} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import {TooltipControlled} from '@cmds/tooltip';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {Dialog} from '../../../components/Dialog';
import {ActionButton} from '../../../components/ActionButton';
import {MaximiseIcon} from '../../../components/Icon/MaximiseIcon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {tableActionsData, tableData, largeTableData} from './dataTableData';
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
                name: 'Sticky header',
                id: 'isSticky',
                enableRule: (event: any, exampleState: any) => {
                    if (exampleState.isSticky) {
                        return {
                            hasStickyOffset: false,
                        }
                    }
                },
            },
            {
                name: 'Sticky offset (content above table)',
                id: 'hasStickyOffset',
                hideOption: (exampleState: any) => {
                    return (
                        exampleState.isSticky === false
                    );
                },
            },
            {
                name: 'Selectable rows',
                id: 'isSelectable',
            },
            {
                name: 'Custom actions (on hover)',
                id: 'hasCustomActions',
            },
            {
                name: 'Favourite rows',
                id: 'isFavouriteEnabled',
            },
        ],
    },
    {
        name: 'TableHeader options',
        id: 'tableHeader',
        type: 'options',
        values: [
            {
                name: 'Has bottom border',
                id: 'hasBorderBottom',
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
const mappedOptions: { [key: string]: (state: any) => void } = {};

const TableExamples = () => {
    const [isTakeoverActive, setTakeoverActive] = useState(false);

    const [exampleState, setExampleState] = useState<any>({
        isSticky: false,
        hasStickyOffset: false,
        isSelectable: false,
        isFavouriteEnabled: false,
        hasCustomActions: false,
        density: 'x-compact',
        isLeftAligned: false,
    });

    const [selectedTableRows, updateSelectedTableRows] = useState([] as any);

    const [favouritedTableRows, updateFavouritedTableRows] = useState([] as any);

    const isAllSelected = {
        'regular': selectedTableRows.length === tableData.length,
        'large': selectedTableRows.length === largeTableData.length,
    }

    const isIndeterminateSelected = {
        'regular': !isAllSelected['regular'] && selectedTableRows.length !== 0,
        'large': !isAllSelected['large'] && selectedTableRows.length !== 0,
    }

    const toggleSelectAll = {
        'regular': () => updateSelectedTableRows(isAllSelected['regular'] ? [] : tableData.map((row) => row.id)),
        'large': () => updateSelectedTableRows(isAllSelected['large'] ? [] : largeTableData.map((row) => row.id)),
    }

    const onSelectChange = (rowId: string) => {
        const isSelected = (selectedTableRows as any).includes(rowId);

        if (isSelected) {
            updateSelectedTableRows(selectedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateSelectedTableRows([rowId, ...selectedTableRows]);
        }
    };

    const onFavouriteChange = (rowId: string) => {
        const isFavourited = (favouritedTableRows as any).includes(rowId);

        if (isFavourited) {
            updateFavouritedTableRows(favouritedTableRows.filter((id: string) => id !== rowId));
        } else {
            updateFavouritedTableRows([rowId, ...favouritedTableRows]);
        }
    }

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

    const showBanner =
        (<div className="cmds-docs-example-component-table__banner">
            <h2><span role="img">🍯</span> Welcome to a good serving of honeypot</h2>
        </div>)

    const showTableHeader = (dataSize: string) => (
        <thead>
            <TableHeader
                id="website-example"
                isSelectAllIndeterminate={isIndeterminateSelected[dataSize]}
                isSelectAllChecked={isAllSelected[dataSize]}
                onSelectAllChange={exampleState.isSelectable ? toggleSelectAll[dataSize] : undefined}
                hasBorderBottom={exampleState.hasBorderBottom}
            >
                <Th
                    className="c-campaigns-table-name"
                    textAlign="left"
                    cellSpacing={exampleState.isSelectable ? 'none' : undefined}
                    verticalAlign="middle"
                >
                    Campaign
                </Th>
                <Th
                    className="c-campaigns-table-opened"
                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                    verticalAlign="middle"
                >
                    <div className="c-campaigns-table-opened__inner">
                        <div className="c-campaigns-table-opened__text">Opened</div>
                        <div className="c-campaigns-table-opened__tooltip">
                            <TooltipControlled
                                id="info-opened"
                                type="tooltip"
                                tooltipSlot={<p>Compares the number of unique opens to emails delivered.</p>}
                                buttonSlot={
                                    <IconButton
                                        id="info-btn-opened"
                                        iconTitle="More information on Opened rate"
                                    >
                                        <InfoIcon size="16" />
                                    </IconButton>
                                }
                                width="240px"
                            />
                        </div>
                    </div>
                </Th>
                <Th
                    className="c-campaigns-table-clicked"
                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                    verticalAlign="middle"
                >
                    Clicked
                </Th>
                <Th
                    className="c-campaigns-table-recipients"
                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                    verticalAlign="middle"
                >
                    Recipients
                </Th>
                <Th
                    textAlign={exampleState.isLeftAligned ? 'left' : 'right'}
                    className={classNames({
                        'c-campaigns-table-sent': true,
                        'c-campaigns-table-sent--has-custom-actions': exampleState.hasCustomActions,
                    })}
                    verticalAlign="middle"
                >
                    Sent
                </Th>
            </TableHeader>
        </thead>
    );

    const showTableContents = (data: { [key: string]: any }) =>
        data.map((item, i) => (
            <Tr
                key={item.id}
                isFavourited={favouritedTableRows.includes(item.id)}
                onFavourite={exampleState.isFavouriteEnabled ? () => onFavouriteChange(item.id) : undefined}
                onSelect={exampleState.isSelectable ? () => onSelectChange(item.id) : undefined}
                isSelected={
                    exampleState.isSelectable && selectedTableRows.includes(item.id)
                }
                customRowActionSlot={
                    exampleState.hasCustomActions && (
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                width: '236px',
                                justifyContent: 'flex-end',
                                height: '100%',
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
                        'c-campaigns-table-sent--has-custom-actions': exampleState.hasCustomActions,
                    })}>
                    {item.sent}
                </Td>
            </Tr>
        ));

    const getBannerCode =
        `<div className="c-campaigns-table-banner">
                <h2><span role="img">🍯</span> Welcome to a good serving of honeypot</h2>
            </div>`;

    const getTableCode =
        `<Table
                id="example-table"
                density="${exampleState.density}" ${exampleState.isSticky === true ? `
                isSticky={true}`
            : ''} ${exampleState.hasStickyOffset ? `
                stickyOffset="60px"`
                : ''}
            >
                <thead>
                    <TableHeader
                        id="website-example"${exampleState.hasBorderBottom ? `
                        hasBorderBottom={true}` : ''}${exampleState.isSelectable ? `
                        isSelectAllIndeterminate={isIndeterminateSelected} // example only
                        isSelectAllChecked={isAllSelected} // example only
                        onSelectAllChange={toggleSelectAll} // example only` : '' }
                    >
                        <Th textAlign="left"${exampleState.isSelectable ? ` cellSpacing="none"` : ''}>Campaign</Th>
                        <Th className="c-campaigns-table-opened" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">
                            <div className="c-campaigns-table-opened__text">Opened</div>
                            <div className="c-campaigns-table-opened__tooltip">
                                <TooltipControlled
                                    id="info-opened"
                                    type="tooltip"
                                    tooltipSlot={<p>Compares the number of unique opens to emails delivered.</p>}
                                    buttonSlot={
                                        <IconButton
                                            id="info-btn-opened"
                                            iconTitle="More information on Opened rate"
                                        >
                                            <InfoIcon size="16" />
                                        </IconButton>
                                    }
                                    width="240px"
                                />
                            </div>
                        </Th>
                        <Th className="c-campaigns-table-clicked" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Clicked</Th>
                        <Th className="c-campaigns-table-recipients" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'}">Recipients</Th>
                        <Th className="c-campaigns-table-sent${exampleState.hasCustomActions ? ' c-campaigns-table-sent--has-custom-actions' : ''}" textAlign="${exampleState.isLeftAligned ? 'left' : 'right'
        }">Sent</Th>
                    </TableHeader>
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
                        ]}${exampleState.isFavouriteEnabled ? `
                        isFavourited={favouritedTableRows.includes(id)} // write your own function
                        onFavourite={() => onFavouriteChange(id)}` : ``} ${exampleState.isSelectable
            ? `
                        onSelect={() => {onSelectChange(id)}} // write your own function
                        isSelected={isSelected} // write your own way to indicate if a row is selected or not`
            : ''
        } ${exampleState.hasCustomActions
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
            </Table>`;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div className="cmds-docs-example-component-table">
                                <div className="cmds-docs-example-component-table__button">
                                    <ActionButton
                                        onClick={() => {
                                            setTakeoverActive(true)
                                        }}>
                                        <MaximiseIcon />
                                    </ActionButton>
                                </div>
                                {isTakeoverActive ? (
                                    <Dialog
                                        ariaLabel="CMDS Table example on full page"
                                        appearance="takeover"
                                        id="table-example-full"
                                        onClose={() => setTakeoverActive(false)}
                                        headingSlot={
                                            <h1 className="cmds-typography-subtitle">CMDS Table example on full page</h1>
                                        }
                                        contentSlot={
                                            <div className="cmds-docs-example-component-table__full-table">
                                                {exampleState.hasStickyOffset && showBanner}
                                                <Table
                                                    id="table-preview"
                                                    density={exampleState.density}
                                                    isSticky={exampleState.isSticky}
                                                    stickyOffset={exampleState.hasStickyOffset ? '60px' : undefined}
                                                >
                                                    {showTableHeader('large')}
                                                    <tbody>
                                                        {showTableContents(largeTableData)}
                                                    </tbody>
                                                </Table>
                                            </div>
                                        }
                                        width="100%"
                                    />
                                ) : (
                                    <div
                                        className={classNames({
                                            'cmds-docs-example-component-table__table': exampleState.isSticky,
                                        })}
                                    >
                                        {exampleState.hasStickyOffset && showBanner}
                                        <Table
                                            id="table-preview"
                                            density={exampleState.density}
                                            isSticky={exampleState.isSticky}
                                            stickyOffset={exampleState.hasStickyOffset ? '60px' : undefined}
                                        >
                                            {showTableHeader('regular')}
                                            <tbody>{showTableContents(tableData)}</tbody>
                                        </Table>
                                    </div>
                                )}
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
                cssCode={`${exampleState.hasStickyOffset ? `.c-campaigns-table-banner {
    align-items: center;
    background-color: rgb(240, 240, 240);
    display: flex;
    height: 60px;
    padding: 0 2rem;
    position: sticky;
    top: 0;
    vertical-align: middle;
    width: 100%;
    z-index: 2;
}

` : ''}.c-campaigns-table-name {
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

.c-campaigns-table-opened__inner {
    align-items: center;
    display: inline-flex;
}

.c-campaigns-table-opened__text {
    margin-right: 4px;
}

.c-campaigns-table-opened__tooltip {
    flex-shrink: 0;
    margin-bottom: -4px;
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
import {Table, TableHeader, Th, Td, Tr} from '@cmds/table';
import {InfoIcon} from '@cmds/icon';
import {IconButton} from '@cmds/button';
import {TooltipControlled} from '@cmds/tooltip';

const Example = () => {${exampleState.isSelectable ? `
    // Example use of state
    const [selectedRows, updateSelectedRows] = useState([]);
    const isAllSelected = selectedRows.length === exampleTableData.length;
    const isIndeterminateSelected = !isAllSelected && selectedRows.length !== 0;
    const toggleSelectAll = () => updateSelectedRows(isAllSelected ? [] : exampleTableData.map((row) => row.id));
    const isSelected = selectedRows.some((selectedRow) => selectedRow.id === selectedRowId);
    ` : ''}
    return (
        <React.Fragment>
            ${exampleState.hasStickyOffset ? `${getBannerCode}
            ${getTableCode}` : getTableCode}
        </React.Fragment>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TableExamples};
