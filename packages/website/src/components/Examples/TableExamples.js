import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Table, Tr, Th, Td} from '@cmds/table';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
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
    <CodeBlock>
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
    </CodeBlock>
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
            <Tr
                id="1"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">This Time Tomorrow</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                id="2"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Something Sweet</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                id="3"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Wedding March</Td>
                <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
            </Tr>
            <Tr
                id="4"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Fly Away</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="5"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Threw It Away</Td>
                <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
            </Tr>
            <Tr
                id="6"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Why Are You Crying?</Td>
                <Td verticalAlign="middle" textAlign="right">1 November 2019</Td>
            </Tr>
            <Tr
                id="7"
                actions={[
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
                ]}
                href="https://cmds.campmon.com/"
            >
                <Td verticalAlign="middle">Meaner Than The Sea</Td>
                <Td verticalAlign="middle" textAlign="right">17 October 2019</Td>
            </Tr>
            <Tr
                id="8"
                actions={[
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
                ]}
            >
                <Td>Vale</Td>
                <Td verticalAlign="middle" textAlign="right">16 October 2019</Td>
            </Tr>
        </tbody>
    </Table>
    <CodeBlock>
{`<Table appearance="data-table">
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">This Time Tomorrow</Td>
            <Td verticalAlign="middle" textAlign="right">Just now</Td>
        </Tr>
        <Tr
            id="2"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Something Sweet</Td>
            <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
        </Tr>
        <Tr
            id="3"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Wedding March</Td>
            <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
        </Tr>
        <Tr
            id="4"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Fly Away</Td>
            <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
        </Tr>
        <Tr
            id="5"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Threw It Away</Td>
            <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
        </Tr>
        <Tr
            id="6"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Why Are You Crying?</Td>
            <Td verticalAlign="middle" textAlign="right">1 November 2019</Td>
        </Tr>
        <Tr
            id="7"
            actions={[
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
            ]}
            href="https://cmds.campmon.com/"
        >
            <Td verticalAlign="middle">Meaner Than The Sea</Td>
            <Td verticalAlign="middle" textAlign="right">17 October 2019</Td>
        </Tr>
        <Tr
            id="8"
            actions={[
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
            ]}
        >
            <Td>Vale</Td>
            <Td verticalAlign="middle" textAlign="right">16 October 2019</Td>
        </Tr>
    </tbody>
</Table>`}
    </CodeBlock>

    </React.Fragment>
);

export {TableExamples};
