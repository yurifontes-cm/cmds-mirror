import React, {Component, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Table, Tr, Th, Td} from '@cmds/table';
import {Codeblock} from '@cmds/codeblock';

const tableActionsData = [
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
];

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
    {
        id: '7',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Meaner Than The Sea',
        lastEdited: '17 October 2019',
    },
    {
        id: '8',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Vale',
        lastEdited: '16 October 2019',
    },
];

interface SelectableTableProps {
    tableData: DataItem[];
}

interface SelectableTableState {
    density: string;
    isSelectable: boolean;
    selectedTableRows: string[];
    favoritedTableRows: string[];
    [stateKey: string]: boolean | string | string[];
}

interface DataItem {
    id: string;
    href: string;
    campaignName: string;
    lastEdited: string;
}

enum TableDensityKeys {
    comfortable = 'comfortable',
    compact = 'compact',
}

enum ToggleAttributesKeys {
    isFavoriteEnabled = 'isFavoriteEnabled',
}

class SelectableTable extends Component<SelectableTableProps, SelectableTableState> {
    constructor(props) {
        super(props);

        this.state = {
            density: TableDensityKeys.comfortable,
            isSelectable: true,
            isMenuVisible: true,
            selectedTableRows: [],
            favoritedTableRows: [],
            hasCustomActions: false,
        };
    }

    onSelectChange = (rowId: string) => {
        const {selectedTableRows} = this.state;
        const isSelected = selectedTableRows.includes(rowId);

        this.setState({
            selectedTableRows: isSelected
                ? selectedTableRows.filter((id) => id !== rowId)
                : [rowId, ...selectedTableRows],
        });
    };

    onFavoriteChange = (rowId: string) => {
        const {favoritedTableRows} = this.state;
        const isFavorited = favoritedTableRows.includes(rowId);

        this.setState({
            favoritedTableRows: isFavorited
                ? favoritedTableRows.filter((id) => id !== rowId)
                : [rowId, ...favoritedTableRows],
        });
    };

    deselectAll = () => {
        this.setState({selectedTableRows: []});
    };

    toggleSelected = () => {
        const {selectedTableRows} = this.state;
        const {tableData} = this.props;

        if (selectedTableRows.length >= 2) {
            this.deselectAll();
        } else {
            const allRows = tableData.map((item) => item.id);

            this.setState({selectedTableRows: allRows});
        }
    };

    toggleSelectableRows = () => {
        const {isSelectable} = this.state;

        this.setState({
            isSelectable: !isSelectable,
        });

        this.deselectAll();
    };

    setChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {density} = this.state;

            return {
                density: choiceKey,
            };
        });
    };

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            };
        });
    };

    render() {
        const {
            density,
            isFavoriteEnabled,
            isSelectable,
            isMenuVisible,
            favoritedTableRows,
            selectedTableRows,
            hasCustomActions,
        } = this.state;
        const actionButtonText = selectedTableRows.length >= 2 ? 'Deselect all rows' : 'Select all rows';

        return (
            <div className="doc-example-config">
                <Spacing between="large">
                    <Box appearance="dark">
                        <Spacing inside="base">
                            <Spacing below="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <Spacing below="small">
                                <h4 className="cmds-font-size--base">Density</h4>
                            </Spacing>
                            <Choice
                                checked={density === TableDensityKeys.comfortable}
                                type="radio"
                                name="interactive-table"
                                label="Comfortable"
                                id="comfortable"
                                onChange={this.setChoice(TableDensityKeys.comfortable)}
                            />
                            <Choice
                                disabled={isSelectable || isFavoriteEnabled}
                                checked={density === TableDensityKeys.compact}
                                type="radio"
                                name="interactive-table"
                                label="Compact"
                                id="compact"
                                onChange={this.setChoice(TableDensityKeys.compact)}
                            />
                            <Divider spacing="base" />
                            <div className="cmds-g-layout-pinned">
                                <Button
                                    appearance="secondary"
                                    size="small"
                                    isDisabled={!isSelectable ? true : false}
                                    onClick={this.toggleSelected}>
                                    {actionButtonText}
                                </Button>
                                <Toggle
                                    disabled={density === TableDensityKeys.compact}
                                    checked={isSelectable}
                                    id="toggle-selectable"
                                    label="Selectable rows"
                                    onChange={this.toggleSelectableRows}
                                />
                                <Toggle
                                    checked={hasCustomActions}
                                    id="toggle-hasCustomActions"
                                    label="Custom actions (on hover)"
                                    onChange={this.toggleChoice('hasCustomActions')}
                                />
                                <Toggle
                                    checked={!isMenuVisible}
                                    id="toggle-menuvisible"
                                    label="Show menu on hover"
                                    onChange={this.toggleChoice('isMenuVisible')}
                                />
                                <Toggle
                                    disabled={density === TableDensityKeys.compact}
                                    checked={isFavoriteEnabled}
                                    id="toggle-favorite"
                                    label="Favorite enabled"
                                    onChange={this.toggleChoice(ToggleAttributesKeys.isFavoriteEnabled)}
                                />
                            </div>
                            <Divider spacing="base" />
                            <div className="doc-component-preview doc-component-preview--no-border">
                                <div className="doc-component-preview__label">
                                    <Lozenge>Preview</Lozenge>
                                </div>
                                <Table appearance="data-table" density={this.state.density}>
                                    <thead>
                                        <tr>
                                            {isSelectable && (
                                                <Th cellSpacing={isFavoriteEnabled ? 'none' : null} width="0">
                                                    <span className="cmds-g-visuallyhidden">Select</span>
                                                </Th>
                                            )}
                                            <Th
                                                textAlign="left"
                                                cellSpacing={isSelectable || isFavoriteEnabled ? 'none' : null}>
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
                                                isMenuVisible={isMenuVisible}
                                                isFavoriteEnabled={isFavoriteEnabled}
                                                onFavorite={() => this.onFavoriteChange(item.id)}
                                                isFavorited={favoritedTableRows.includes(item.id)}
                                                onSelect={() => this.onSelectChange(item.id)}
                                                isSelectable={isSelectable}
                                                isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                                                isSelected={
                                                    isSelectable && selectedTableRows.includes(item.id) ? true : false
                                                }
                                                customRowActionSlot={hasCustomActions && <div style={{background: '#fff', display: 'flex', alignItems: 'center', width: '246px', justifyContent: 'flex-end', height: '100%', paddingRight: '8px'}}><button style={{background: '#fff', border: '1px solid #d2d7df', height: '32px', borderRadius: '3px', padding: '1px 8px'}} onClick={() => {console.log('you clicked it!')}}>Duplicate</button></div>}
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
                        </Spacing>
                    </Box>
                </Spacing>
            </div>
        );
    }
}

/* eslint-disable max-len */
const TableExamples = () => (
    <React.Fragment>
        <Spacing below="medium">
            <Spacing between="base">
                <p>
                    Only the table header element <code>&lt;thead&gt;</code> and the table body element{' '}
                    <code>&lt;tbody&gt;</code> can be a direct child of this component. The table body element is
                    required, but the table header is optional.
                </p>
                <p>
                    A table row must wrap each row of table cells (<code>Td</code> component) in both the table header
                    and table body. To use a table row you can currently use the HTML element <code>&lt;tr&gt;</code>,
                    or the <code>Tr</code> component for added functionality.
                </p>
                <p>
                    In the table header, the cells are represented by the <code>&lt;Th&gt;</code> component.
                </p>
            </Spacing>
        </Spacing>
        <h3 className="doc-h3">Standard example</h3>
        <Table>
            <thead>
                <tr>
                    <Th textAlign="left">Campaign</Th>
                    <Th width="19%" textAlign="right">
                        Last edited
                    </Th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <Td verticalAlign="middle">Keep on Running</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        Just now
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Down to the Sea</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        3 minutes ago
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Mash Potato</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        1 hour ago
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Beautiful Bad</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        1 day ago
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">I’ll Race You Home</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        2 days ago
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">She Knows</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        2 days ago
                    </Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Layby Eyes</Td>
                    <Td verticalAlign="middle" textAlign="right">
                        2 days ago
                    </Td>
                </tr>
            </tbody>
        </Table>
        <Codeblock>
            {`<Table>
    <thead>
        <tr>
            <Th textAlign="left">Campaign</Th>
            <Th width="19%" textAlign="right">Last edited</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td verticalAlign="middle">Keep on Running</Td>
            <Td verticalAlign="middle" textAlign="right">Just now</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Down to the Sea</Td>
            <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Mash Potato</Td>
            <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Beautiful Bad</Td>
            <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">I’ll Race You Home</Td>
            <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">She Knows</Td>
            <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
        </tr>
        <tr>
            <Td verticalAlign="middle">Layby Eyes</Td>
            <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
        </tr>
    </tbody>
</Table>`}
        </Codeblock>
        <h3 className="doc-h3">Data table</h3>
        <SelectableTable tableData={dataTableData} />
        <Codeblock>
            {`// table actions data
const tableActionsData = [
    {
        id: "duplicate",
        name: "Duplicate",
        onClick: () => {
            console.log("you clicked duplicate");
        }
    },
    {
        id: "design-spam-test",
        name: "Run a design and spam test",
        onClick: () => {
            console.log("you clicked run a design and spam test");
        }
    },
    {
        id: "delete-campaign",
        name: "Delete",
        onClick: () => {
            console.log("you clicked delete");
        },
        isDestructiveAction: true,
    }
];

// table row data
const selectableTableData = [
    {
        id: "1",
        isSelectable: true, clicked row 1')},
        href: "https://cmds.campmon.com/",
        campaignName: "Keep on Running",
        lastEdited: "Just now",
    },
    {
        id: "2",
        href: "https://cmds.campmon.com/",
        campaignName: "Down to the Sea",
        lastEdited: "3 minutes ago",
    },
    {
        id: "3",
        href: "https://cmds.campmon.com/",
        campaignName: "Mash Potato",
        lastEdited: "1 hour ago",
    },
    {
        id: "4",
        href: "https://cmds.campmon.com/",
        campaignName: "Beautiful Bad",
        lastEdited: "2 hours ago",
    },
    {
        id: "5",
        href: "https://cmds.campmon.com/",
        campaignName: "I’ll Race You Home",
        lastEdited: "1 day ago",
    },
    {
        id: "6",
        href: "https://cmds.campmon.com/",
        campaignName: "She Knows",
        lastEdited: "2 days ago",
    },
    {
        id: "7",
        href: "https://cmds.campmon.com/",
        campaignName: "Layby Eyes",
        lastEdited: "2 days ago",
    },
    {
        id: "8",
        href: "https://cmds.campmon.com/",
        campaignName: "This Time Tomorrow",
        lastEdited: "6 days ago",
    }
];

// component
class SelectableTable extends Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedTableRows: [],
            favoritedTableRows: [],
        };
    }

    onSelectChange = (rowId: string) => {
        const {selectedTableRows} = this.state;
        const isSelected = selectedTableRows.includes(rowId);

        this.setState({
            selectedTableRows: isSelected
                ? selectedTableRows.filter(id => id !== rowId)
                : [rowId, ...selectedTableRows]
        });
    }

    onFavoriteChange = (rowId: string) => {
        const {favoritedTableRows} = this.state;
        const isFavorited = favoritedTableRows.includes(rowId);

        this.setState({
            favoritedTableRows: isFavorited
                ? favoritedTableRows.filter(id => id !== rowId)
                : [rowId, ...favoritedTableRows]
        });
    }

    render() {
        const {
            selectedTableRows,
            favoritedTableRows
        } = this.state;

        return (
            <Table appearance="data-table">
                <thead>
                    <tr>
                        <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                        <Th textAlign="left" cellSpacing="none">Campaign</Th>
                        <Th width="19%" textAlign="right">Last edited</Th>
                        <Th width="72px">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    {selectableTableData.map((item, i) => (
                        <Tr
                            isFavoriteEnabled={isFavoriteEnabled}
                            // if false, only shows menu on hover
                            isMenuVisible={isMenuVisible}
                            // passing a custom div and button to the row action slot
                            customRowActionSlot={<div style={{background: '#fff', display: 'flex', alignItems: 'center', width: '246px', justifyContent: 'flex-end', height: '100%', paddingRight: '8px'}}><button style={{background: '#fff', border: '1px solid #d2d7df', height: '32px', borderRadius: '3px', padding: '1px 8px'}} onClick={() => {console.log('you clicked it!')}}>Duplicate</button></div>}
                            onFavorite={() => this.onFavoriteChange(item.id)}
                            isFavorited={favoritedTableRows.includes(item.id)}
                            onSelect={() => this.onSelectChange(item.id)}
                            isSelectable={true}
                            isSelectableVisible={selectedTableRows.length >= 1 ? true : undefined}
                            isSelected={selectedTableRows.includes(item.id)}
                            isActionsHidden={selectedTableRows.length > 0}
                            id={item.id}
                            actions={tableActionsData}
                            href={item.href}
                            label={item.campaignName}
                        >
                            <Td verticalAlign="middle">{item.campaignName}</Td>
                            <Td verticalAlign="middle" textAlign="right">{item.lastEdited}</Td>
                        </Tr>
                    ))}
                </tbody>
            </Table>
        )
    }
}`}
        </Codeblock>
    </React.Fragment>
);

export {TableExamples};
