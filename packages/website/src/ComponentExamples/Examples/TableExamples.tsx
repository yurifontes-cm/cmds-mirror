import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Table, Tr, Th, Td} from '@cmds/table';
import {Codeblock} from '@cmds/codeblock';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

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

const dataTableData = [
    {
        id: "1",
        href: "https://cmds.campmon.com/",
        campaignName: "This Time Tomorrow",
        lastEdited: "Just now",
    },
    {
        id: "2",
        href: "https://cmds.campmon.com/",
        campaignName: "Something Sweet",
        lastEdited: "3 minutes ago",
    },
    {
        id: "3",
        href: "https://cmds.campmon.com/",
        campaignName: "Wedding March",
        lastEdited: "22 hours ago",
    },
    {
        id: "4",
        href: "https://cmds.campmon.com/",
        campaignName: "Fly Away",
        lastEdited: "2 days ago",
    },
    {
        id: "5",
        href: "https://cmds.campmon.com/",
        campaignName: "Threw It Away",
        lastEdited: "11 November 2019",
    },
    {
        id: "6",
        href: "https://cmds.campmon.com/",
        campaignName: "Why Are You Crying?",
        lastEdited: "1 November 2019",
    },
    {
        id: "7",
        href: "https://cmds.campmon.com/",
        campaignName: "Meaner Than The Sea",
        lastEdited: "17 October 2019",
    },
    {
        id: "8",
        href: "https://cmds.campmon.com/",
        campaignName: "Vale",
        lastEdited: "16 October 2019",
    }
];

const selectableTableData = [
    {
        id: "1",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 1')},
        href: "https://cmds.campmon.com/",
        campaignName: "Keep on Running",
        lastEdited: "Just now",
    },
    {
        id: "2",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 2')},
        href: "https://cmds.campmon.com/",
        campaignName: "Down to the Sea",
        lastEdited: "3 minutes ago",
    },
    {
        id: "3",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 3')},
        href: "https://cmds.campmon.com/",
        campaignName: "Mash Potato",
        lastEdited: "1 hour ago",
    },
    {
        id: "4",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 4')},
        href: "https://cmds.campmon.com/",
        campaignName: "Beautiful Bad",
        lastEdited: "2 hours ago",
    },
    {
        id: "5",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 5')},
        href: "https://cmds.campmon.com/",
        campaignName: "I’ll Race You Home",
        lastEdited: "1 day ago",
    },
    {
        id: "6",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 6')},
        href: "https://cmds.campmon.com/",
        campaignName: "She Knows",
        lastEdited: "2 days ago",
    },
    {
        id: "7",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 7')},
        href: "https://cmds.campmon.com/",
        campaignName: "Layby Eyes",
        lastEdited: "2 days ago",
    },
    {
        id: "8",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 8')},
        href: "https://cmds.campmon.com/",
        campaignName: "This Time Tomorrow",
        lastEdited: "6 days ago",
    }
];

/* eslint-disable max-len */
const TableExamples = () => (
    <React.Fragment>
    <Spacing outsideSize="medium">
        <Spacing childrenSize="base">
            <p>Only the table header element <code>&lt;thead&gt;</code> and the table body element <code>&lt;tbody&gt;</code> can be a direct child of this component. The table body element is required, but the table header is optional.</p>
            <p>A table row must wrap each row of table cells (<code>Td</code> component) in both the table header and table body. To use a table row you can currently use the HTML element <code>&lt;tr&gt;</code>, or the <code>Tr</code> component for added functionality.</p>
            <p>In the table header, the cells are represented by the <code>&lt;Th&gt;</code> component.</p>
        </Spacing>
    </Spacing>
    <h3 className="doc-h3">Standard example</h3>
    <Table>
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
    <h3 className="doc-h3">Data table with <code>Tr</code> component</h3>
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
            {dataTableData.map((item, i) => (
                <Tr
                    id={item.id}
                    actions={tableActionsData}
                    href={item.href}
                >
                    <Td verticalAlign="middle">{item.campaignName}</Td>
                    <Td verticalAlign="middle" textAlign="right">{item.lastEdited}</Td>
                </Tr>
            ))}
        </tbody>
    </Table>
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
const dataTableData = [
    {
        id: "1",
        href: "https://cmds.campmon.com/",
        campaignName: "This Time Tomorrow",
        lastEdited: "Just now",
    },
    {
        id: "2",
        href: "https://cmds.campmon.com/",
        campaignName: "Something Sweet",
        lastEdited: "3 minutes ago",
    },
    {
        id: "3",
        href: "https://cmds.campmon.com/",
        campaignName: "Wedding March",
        lastEdited: "22 hours ago",
    },
    {
        id: "4",
        href: "https://cmds.campmon.com/",
        campaignName: "Fly Away",
        lastEdited: "2 days ago",
    },
    {
        id: "5",
        href: "https://cmds.campmon.com/",
        campaignName: "Threw It Away",
        lastEdited: "11 November 2019",
    },
    {
        id: "6",
        href: "https://cmds.campmon.com/",
        campaignName: "Why Are You Crying?",
        lastEdited: "1 November 2019",
    },
    {
        id: "7",
        href: "https://cmds.campmon.com/",
        campaignName: "Meaner Than The Sea",
        lastEdited: "17 October 2019",
    },
    {
        id: "8",
        href: "https://cmds.campmon.com/",
        campaignName: "Vale",
        lastEdited: "16 October 2019",
    }
];

// markup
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
        {dataTableData.map((item, i) => (
            <Tr
                id={item.id}
                actions={tableActionsData}
                href={item.href}
            >
                <Td verticalAlign="middle">{item.campaignName}</Td>
                <Td verticalAlign="middle" textAlign="right">{item.lastEdited}</Td>
            </Tr>
        ))}
    </tbody>
</Table>`}
    </Codeblock>
    <h3 className="doc-h3">Selectable data table</h3>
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
                    onSelect={item.onSelect}
                    isSelectable={item.isSelectable}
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
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 1')},
        href: "https://cmds.campmon.com/",
        campaignName: "Keep on Running",
        lastEdited: "Just now",
    },
    {
        id: "2",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 2')},
        href: "https://cmds.campmon.com/",
        campaignName: "Down to the Sea",
        lastEdited: "3 minutes ago",
    },
    {
        id: "3",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 3')},
        href: "https://cmds.campmon.com/",
        campaignName: "Mash Potato",
        lastEdited: "1 hour ago",
    },
    {
        id: "4",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 4')},
        href: "https://cmds.campmon.com/",
        campaignName: "Beautiful Bad",
        lastEdited: "2 hours ago",
    },
    {
        id: "5",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 5')},
        href: "https://cmds.campmon.com/",
        campaignName: "I’ll Race You Home",
        lastEdited: "1 day ago",
    },
    {
        id: "6",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 6')},
        href: "https://cmds.campmon.com/",
        campaignName: "She Knows",
        lastEdited: "2 days ago",
    },
    {
        id: "7",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 7')},
        href: "https://cmds.campmon.com/",
        campaignName: "Layby Eyes",
        lastEdited: "2 days ago",
    },
    {
        id: "8",
        isSelectable: true,
        onSelect: () => {console.log('you clicked row 8')},
        href: "https://cmds.campmon.com/",
        campaignName: "This Time Tomorrow",
        lastEdited: "6 days ago",
    }
];

// markup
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
                onSelect={item.onSelect}
                isSelectable={item.isSelectable}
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
</Table>`}
    </Codeblock>
    </React.Fragment>
);

export {TableExamples};
