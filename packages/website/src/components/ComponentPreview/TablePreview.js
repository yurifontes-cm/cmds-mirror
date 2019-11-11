import React, {Component} from 'react';
import {Table, Th, Td} from '@cmds/table';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

const TablePreview = () => (
    <React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
            <Table>
                <thead>
                    <tr>
                        <Th width="61%" textAlign="left">Campaign</Th>
                        <Th textAlign="right">Last edited</Th>
                        <Th width="72px" textAlign="center">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Keep on Running</a></Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            <OverflowMenu id="one">
                                <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                                <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                                <OverflowMenuItem
                                    isDestructiveAction={true}
                                    onClick={() => console.log('Delete!')}
                                >
                                    Delete
                                </OverflowMenuItem>
                            </OverflowMenu>
                        </Td>
                    </tr>
                    <tr>
                        <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Murder on the Dancefloor</a></Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            <OverflowMenu id="two">
                                <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                                <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                                <OverflowMenuItem
                                    isDestructiveAction={true}
                                    onClick={() => console.log('Delete!')}
                                >
                                    Delete
                                </OverflowMenuItem>
                            </OverflowMenu>
                        </Td>
                    </tr>
                    <tr>
                        <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Why Don’t We Do Something</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            <OverflowMenu id="three">
                                <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                                <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                                <OverflowMenuItem
                                    isDestructiveAction={true}
                                    onClick={() => console.log('Delete!')}
                                >
                                    Delete
                                </OverflowMenuItem>
                            </OverflowMenu>
                        </Td>
                    </tr>
                    <tr>
                        <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Test campaign – 1 July 2019</a></Td>
                        <Td verticalAlign="middle" textAlign="right">1 month ago</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            <OverflowMenu id="four">
                                <OverflowMenuItem onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                                <OverflowMenuItem onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                                <OverflowMenuItem
                                    isDestructiveAction={true}
                                    onClick={() => console.log('Delete!')}
                                >
                                    Delete
                                </OverflowMenuItem>
                            </OverflowMenu>
                        </Td>
                    </tr>
                </tbody>
            </Table>
        </div>
    </React.Fragment>
);

export {TablePreview};
