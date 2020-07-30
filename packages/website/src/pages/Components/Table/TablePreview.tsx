import React, {Component} from 'react';
import {Table, Tr, Th, Td} from '@cmds/table';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

const TablePreview = () => (
    <React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table id="table-preview" appearance="data-table">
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
                        <Td verticalAlign="middle">Walking All Day</Td>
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
                        <Td verticalAlign="middle">Angry Me</Td>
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
                        <Td verticalAlign="middle">Flashback</Td>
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
                        <Td verticalAlign="middle">In My Room</Td>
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
                        <Td verticalAlign="middle">Bus Stop</Td>
                        <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
                    </Tr>
                </tbody>
            </Table>
        </div>
    </React.Fragment>
);

export {TablePreview};
