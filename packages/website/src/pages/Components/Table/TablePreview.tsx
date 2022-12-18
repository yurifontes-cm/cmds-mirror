import React, {Component} from 'react';
import {Table, Tr, Th, Td} from '@cmds/table';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import './TablePreview.scss';

const TablePreview = () => (
    <React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table id="table-preview" appearance="data-table" density="x-compact">
                <thead>
                    <tr>
                        <Th textAlign="left">Campaign</Th>
                        <Th width="13%" textAlign="right">Opened</Th>
                        <Th width="13%" textAlign="right">Clicked</Th>
                        <Th width="13%" textAlign="right">Recipients</Th>
                        <Th width="20%" textAlign="right">Sent</Th>
                        <Th className="c-table-preview-actions">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        id="1"
                        actions={[
                            {
                                id: "copy",
                                name: "Copy",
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
                        <Td textAlign="right">100%</Td>
                        <Td textAlign="right">50%</Td>
                        <Td textAlign="right">14</Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                    </Tr>
                    <Tr
                        id="2"
                        actions={[
                            {
                                id: "copy",
                                name: "Copy",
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
                        <Td textAlign="right">26.31%</Td>
                        <Td textAlign="right">0%</Td>
                        <Td textAlign="right">380</Td>
                        <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                    </Tr>
                    <Tr
                        id="3"
                        actions={[
                            {
                                id: "copy",
                                name: "Copy",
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
                        <Td textAlign="right">82.91%</Td>
                        <Td textAlign="right">80%</Td>
                        <Td textAlign="right">1,206</Td>
                        <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
                    </Tr>
                    <Tr
                        id="4"
                        actions={[
                            {
                                id: "copy",
                                name: "Copy",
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
                        <Td textAlign="right">39.47%</Td>
                        <Td textAlign="right">66.67%</Td>
                        <Td textAlign="right">38</Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                    </Tr>
                    <Tr
                        id="5"
                        actions={[
                            {
                                id: "copy",
                                name: "Copy",
                                onClick: () => {
                                    console.log("you clicked copy");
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
                        <Td textAlign="right">96.81%</Td>
                        <Td textAlign="right">100%</Td>
                        <Td textAlign="right">94</Td>
                        <Td verticalAlign="middle" textAlign="right">1 year ago</Td>
                    </Tr>
                </tbody>
            </Table>
        </div>
    </React.Fragment>
);

export {TablePreview};
