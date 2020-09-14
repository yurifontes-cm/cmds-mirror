import React, {Component} from 'react';
import {Table, Tr, Th, Td} from '@cmds/table';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

const TablePreview = () => (
    <React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table id="table-preview" appearance="data-table" cellSpacing="none" density="x-compact">
                <thead>
                    <tr>
                        <Th textAlign="left">Campaign</Th>
                        <Th width="20%" textAlign="left">Sent</Th>
                        <Th width="10%" textAlign="left">Recipients</Th>
                        <Th width="11%" textAlign="left">Opened</Th>
                        <Th width="9%" textAlign="left">Clicked</Th>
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
                        <Td verticalAlign="middle">Walking All Day</Td>
                        <Td verticalAlign="middle">Just now</Td>
                        <Td>14</Td>
                        <Td>100%</Td>
                        <Td>50%</Td>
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
                        <Td verticalAlign="middle">Angry Me</Td>
                        <Td verticalAlign="middle">1 hour ago</Td>
                        <Td>380</Td>
                        <Td>26.31%</Td>
                        <Td>0%</Td>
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
                        <Td verticalAlign="middle">Flashback</Td>
                        <Td verticalAlign="middle">22 hours ago</Td>
                        <Td>1,206</Td>
                        <Td>82.91%</Td>
                        <Td>80%</Td>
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
                        <Td verticalAlign="middle">In My Room</Td>
                        <Td verticalAlign="middle">2 days ago</Td>
                        <Td>38</Td>
                        <Td>39.47%</Td>
                        <Td>66.67%</Td>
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
                        <Td verticalAlign="middle">Bus Stop</Td>
                        <Td verticalAlign="middle">11 November 2019</Td>
                        <Td>94</Td>
                        <Td>96.81%</Td>
                        <Td>100%</Td>
                    </Tr>
                </tbody>
            </Table>
        </div>
    </React.Fragment>
);

export {TablePreview};
