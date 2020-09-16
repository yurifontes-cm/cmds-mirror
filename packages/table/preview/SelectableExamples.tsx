import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {selectableTableData, tableActionsData} from './selectableTableData';


const selectableDataTableVisible = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                <Th textAlign="left" cellSpacing="none">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="1"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="2"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="3"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="4"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="5"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">I’ll Race You Home</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="6"
                actions={[
                    {
                        id: 'duplicate',
                        name: 'Duplicate',
                        onClick: () => {
                            console.log('you clicked duplicate');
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">She Knows</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const selectableDataTableHidden = () => (
    <React.Fragment>
        <Spacing below="large">
            <Banner>
                <p>You should not be able to click on or even keyboard focus on the checkbox in this table</p>
            </Banner>
        </Spacing>
        <Table appearance="data-table">
            <thead>
                <tr>
                    <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                    <Th textAlign="left" cellSpacing="none">Campaign</Th>
                    <Th width="19%" textAlign="right">Last edited</Th>
                    <Th width="72">
                        <span className="cmds-g-visuallyhidden">Other actions</span>
                    </Th>
                </tr>
            </thead>
            <tbody>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="1"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Keep on Running</Td>
                    <Td verticalAlign="middle" textAlign="right">Just now</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="2"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Down to the Sea</Td>
                    <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="3"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Mash Potato</Td>
                    <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="4"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Beautiful Bad</Td>
                    <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="5"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">I’ll Race You Home</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="6"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">She Knows</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
            </tbody>
        </Table>
    </React.Fragment>
);

const selectableDataTableChoices = () => (
    <React.Fragment>
        <Spacing below="large">
            <Banner>
                <p>You should not be able to click on or even keyboard focus on the checkbox in this table</p>
            </Banner>
        </Spacing>
        <Table appearance="data-table">
            <thead>
                <tr>
                    <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                    <Th textAlign="left" cellSpacing="none">Campaign</Th>
                    <Th width="19%" textAlign="right">Last edited</Th>
                    <Th width="72">
                        <span className="cmds-g-visuallyhidden">Other actions</span>
                    </Th>
                </tr>
            </thead>
            <tbody>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="1"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Keep on Running
                    <Choice
                        checked={true}
                        type="checkbox"
                        onChange={() => {}}
                        id="songs_2"
                        label="Video Killed the Radio Star 📼"
                        name="songs"
                    />
 </Td>
                    <Td verticalAlign="middle" textAlign="right">Just now</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="2"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Down to the Sea
                    <Choice
                        checked={false}
                        type="checkbox"
                        onChange={() => {}}
                        id="songs_3"
                        label="Video Killed the Radio Star 📼"
                        name="songs"
                    /></Td>
                    <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="3"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Mash Potato</Td>
                    <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="4"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Beautiful Bad</Td>
                    <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="5"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">I’ll Race You Home</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="6"
                    actions={[
                        {
                            id: 'duplicate',
                            name: 'Duplicate',
                            onClick: () => {
                                console.log('you clicked duplicate');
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">She Knows</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
            </tbody>
        </Table>
    </React.Fragment>
);

interface SelectableTableProps {
    tableData: DataItem[];
    isMenuVisible?: boolean;
    isBannerShown?: boolean;
    customRowActions?: boolean;
}

interface SelectableTableState {
    selectedRows: string[];
}

interface DataItem {
    id: string;
    href: string;
    campaignName: string;
    lastEdited: string;
}

class SelectableTable extends Component<SelectableTableProps, SelectableTableState> {
    constructor(props) {
        super(props);

        this.state = {
            selectedRows: [],
        };
    }

    onSelectChange = (rowId: string) => {
        const {selectedRows} = this.state;
        const isSelected = selectedRows.includes(rowId);

        this.setState({
            selectedRows: isSelected
                ? selectedRows.filter(id => id !== rowId)
                : [rowId, ...selectedRows],
        });
    }

    deselectAll = () => {
        this.setState({selectedRows: []});
    }

    toggleSelected = () => {
        const {selectedRows} = this.state;
        const {tableData} = this.props;

        if (selectedRows.length >= 2) {
            this.deselectAll();
        } else {
            const allRows = tableData.map((item) => item.id);

            this.setState({selectedRows: allRows});
        }
    }

    render() {
        const {selectedRows} = this.state;
        const {isMenuVisible = true, isBannerShown = true, customRowActions} = this.props;

        return (
            <React.Fragment>

                <Spacing between="large">
                    {isBannerShown ?
                    <Banner>
                        <p>Behaviour for this table:</p>
                        <ul className="c-list">
                            <li>The checkbox appears when you hover the row.</li>
                        </ul>
                        <p>When you click at least one checkbox:</p>
                        <ul className="c-list">
                            <li>The checkbox will be ticked.</li>
                            <li>The checkbox will always be visible.</li>
                            <li>All other checkboxes become visible.</li>
                            <li>The checked row will be highlighted.</li>
                            <li>The Overflow menu in the checked row will be hidden.</li>
                            <li>All other Overflow menus are hidden.</li>
                        </ul>
                        <p>When you click the toggle button:</p>
                        <ul className="c-list">
                            <li>If nothing is selected, select all.</li>
                            <li>If one is selected, select all.</li>
                            <li>If 2 or more are selected, deselect all.</li>
                            <li>If everything is selected, deselect all.</li>
                        </ul>
                    </Banner> : null}
                    <Table appearance="data-table">
                        <thead>
                            <tr>
                                <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                                <Th textAlign="left" cellSpacing="none">Campaign</Th>
                                <Th width="19%" textAlign="right">Last edited</Th>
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
                                    customRowActionSlot={customRowActions && <div style={{background: '#fff', display: 'flex', alignItems: 'center', width: '246px', justifyContent: 'flex-end', height: '100%', paddingRight: '8px'}}><button style={{background: '#fff', border: '1px solid #d2d7df', height: '32px', borderRadius: '3px', padding: '1px 8px'}} onClick={() => {console.log('you clicked it!')}}>Duplicate</button></div>}
                                    isMenuVisible={isMenuVisible}
                                    isSelectable={true}
                                    isSelectableVisible={selectedRows.length >= 1 ? true : undefined}
                                    isSelected={selectedRows.includes(item.id)}
                                    isActionsHidden={selectedRows.length > 0}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
                                    label={item.campaignName}
                                >
                                    <Td verticalAlign="middle">{item.campaignName}</Td>
                                    <Td verticalAlign="middle" textAlign="right">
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
                    <button className="cmds-button cmds-button--primary" onClick={this.toggleSelected}>toggle select</button>
                </Spacing>
            </React.Fragment>
        );
    }
}

const selectableDataTable = () => (
    <SelectableTable tableData={selectableTableData} />
);


const tableWithIsSelected = () => (
    <Table appearance="data-table">
        <Tr
            id="1"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            href="https://cmds.campmon.com"
        >
            <td>We have actions</td>
        </Tr>
        <Tr
            id="2"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            isSelected={true}
            href="https://cmds.campmon.com"
        >
            <td>I should be selected</td>
        </Tr>
    </Table>
);

const disabledRow = () => {
    return (
        <React.Fragment>
            <Table appearance="data-table">
                <thead>
                    <tr>
                        <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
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
                            isDisabled={item.isSelectable === false && true}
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


const tableWithActionsHidden = () => (
    <Table appearance="data-table">
        <Tr
            id="1"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            href="https://cmds.campmon.com"
        >
            <td>We have actions</td>
        </Tr>
        <Tr
            id="2"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We have hidden actions</td>
        </Tr>
        <Tr
            id="3"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We also have hidden actions</td>
        </Tr>
        <Tr
            id="4"
            actions={[
                {
                    id: 'duplicate',
                    name: 'Duplicate',
                    onClick: () => {
                        console.log('you clicked duplicate');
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We also also have hidden actions</td>
        </Tr>
    </Table>
);


class FadingTable extends Component<{}, { isActive: boolean}> {
    constructor(props) {
      super(props);

      this.state = {isActive: false};
    }

    render() {
      return (<React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table appearance="data-table">
                <thead>
                    <tr>
                        <Th textAlign="left">Campaign</Th>
                        <Th width="19%" textAlign="right">Last edited</Th>
                        <Th width="72px">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        id="1"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                        isActive={this.state.isActive}
                    >
                        <Td verticalAlign="middle">Walking All Day</Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                    </Tr>
                    <Tr
                        id="2"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Angry Me</Td>
                        <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                    </Tr>
                    <Tr
                        id="3"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Flashback</Td>
                        <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
                    </Tr>
                    <Tr
                        id="4"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">In My Room</Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                    </Tr>
                    <Tr
                        id="5"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Bus Stop</Td>
                        <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
                    </Tr>
                </tbody>
            </Table>
            <Button
                id="isActiveToggler" onClick={() => this.setState((currentState) => {
 return {isActive: !currentState.isActive};
                    }) }>
                        Toggle whether the first row is active or not
            </Button>
        </div>
    </React.Fragment>);
    }
}

const fadingTable = () => (
    <FadingTable></FadingTable>
);

class HighlightedRow extends Component<{}, { isActive: boolean}> {
    constructor(props) {
      super(props);

      this.state = {isHighlighted: false};
    }

    render() {
      return (<React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table appearance="data-table">
                <thead>
                    <tr>
                        <Th textAlign="left">Campaign</Th>
                        <Th width="19%" textAlign="right">Last edited</Th>
                        <Th width="72px">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        id="1"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                        isHighlighted={this.state.isHighlighted}
                    >
                        <Td verticalAlign="middle">Walking All Day</Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                    </Tr>
                    <Tr
                        id="2"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Angry Me</Td>
                        <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                    </Tr>
                    <Tr
                        id="3"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Flashback</Td>
                        <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
                    </Tr>
                    <Tr
                        id="4"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">In My Room</Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                    </Tr>
                    <Tr
                        id="5"
                        actions={[
                            {
                                id: 'duplicate',
                                name: 'Duplicate',
                                onClick: () => {
                                    console.log('you clicked duplicate');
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Bus Stop</Td>
                        <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
                    </Tr>
                </tbody>
            </Table>
            <Button
                id="isHighlightedToggler" onClick={() => this.setState((currentState) => {
 return {isHighlighted: !currentState.isHighlighted};
                    }) }>
                        Toggle highlighting animation on the first row
            </Button>
        </div>
    </React.Fragment>);
    }
}

const highlightedRow = () => (
    <HighlightedRow />
);

const menuVisibleExample = () => (
    <SelectableTable isMenuVisible={false} isBannerShown={false} tableData={selectableTableData} />
)

const customRowActions = () => {
    return <SelectableTable customRowActions={true} isMenuVisible={false} isBannerShown={false} tableData={selectableTableData} />
}


const selectableExamples = [
    {
        name: 'Default',
        category: 'Selectable table',
        component: selectableDataTable,
    },
    {
        name: 'Custom row actions',
        category: 'Table row',
        component: customRowActions,
    },
    {
        name: 'OverflowMenu on hover',
        category: 'Selectable table',
        component: menuVisibleExample,
    },
    {
        name: 'isSelectableVisible true',
        category: 'Selectable table',
        component: selectableDataTableVisible,
    },
    {
        name: 'isSelectableVisible false',
        category: 'Selectable table',
        component: selectableDataTableHidden,
    },
    {
        name: 'Selectable with choices',
        category: 'Selectable table',
        component: selectableDataTableChoices,
    },
    {
        name: 'Selected row',
        category: 'Table row',
        component: tableWithIsSelected,
    },
    {
        name: 'Disabled row',
        category: 'Table row',
        component: disabledRow,
    },
    {
        name: 'Actions Hidden',
        category: 'Table row',
        component: tableWithActionsHidden,
    },
    {
        name: 'Fading table',
        category: 'Table row',
        component: fadingTable,
    },
    {
        name: 'Highlighted row',
        category: 'Table row',
        component: highlightedRow,
    },
];

export {selectableExamples};