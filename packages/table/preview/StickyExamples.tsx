import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';

const StickyComfortable = () => {
    return (<Table isSticky={true} appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="left">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr>
                <Td className="hey-what-the-fuck" verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="left">3 minutes ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td verticalAlign="middle" textAlign="left">1 month ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
                <Td>
                    <OverflowMenu id="five">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
                <Td>
                    <OverflowMenu id="six">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 5 June 2019</Td>
                <Td>
                    <OverflowMenu id="seven">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td verticalAlign="middle" textAlign="left">Friday, 23 November 2018</Td>
                <Td>
                    <OverflowMenu id="eight">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 21 November 2018</Td>
                <Td>
                    <OverflowMenu id="nine">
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
            </Tr>
        </tbody>
    </Table>);
}

const StickyXCompact = () => {
    return (<Table isSticky={true} appearance="data-table" density="x-compact" cellSpacing="none">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="left">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="left">3 minutes ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td verticalAlign="middle" textAlign="left">1 month ago</Td>
                <Td>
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
                <Td>
                    <OverflowMenu id="five">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
                <Td>
                    <OverflowMenu id="six">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 5 June 2019</Td>
                <Td>
                    <OverflowMenu id="seven">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td verticalAlign="middle" textAlign="left">Friday, 23 November 2018</Td>
                <Td>
                    <OverflowMenu id="eight">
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
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 21 November 2018</Td>
                <Td>
                    <OverflowMenu id="nine">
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
            </Tr>
        </tbody>
    </Table>);
}

const StickyHeaderCoverFalse = () => {
    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
                    <p>Behaviour for this table:</p>
                    <ul>
                        <li><code>isSticky={`{true}`}</code></li>
                        <li><code>hasStickyHeaderCover={`{false}`}</code></li>
                    </ul>
                </Banner>
            </Spacing>
            <Table density="x-compact" isSticky={true} appearance="data-table" hasStickyHeaderCover={false}>
                <thead>
                    <tr>
                        <Th width="16px"><span className="cmds-g-visuallyhidden">Select</span></Th>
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
                        >
                            <Td verticalAlign="middle">
                                <div>{item.campaignName}</div>
                                <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                            </Td>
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

const StickyComfortableWithOffset = () => {
    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
                    <p>The sticky banner with the grey background lives outside of the Table. <code>offset={60}</code> is applied to the table headers to allow the table to continue to be sticky but 60 pixels from the top of the page to allow the grey banner to stay at the top.</p>
                </Banner>
            </Spacing>
            <div
                style={{
                    alignItems: 'center',
                    backgroundColor: 'rgb(240, 240, 240)',
                    display: 'flex',
                    height: '60px',
                    padding: '0 2rem',
                    position: 'sticky',
                    top: '0',
                    verticalAlign: 'middle',
                    width: '100%',
                    zIndex: '6',
                }}
            >
                <h2><span role="img">🍯</span> Some nice bit of text outside of the table that should actually be visible all the time</h2>
            </div>
            <Table appearance="data-table" isSticky={true}>
                <thead>
                    <tr>
                        <Th stickyOffset={60} textAlign="left">Campaign</Th>
                        <Th stickyOffset={60} width="19%" textAlign="right">Last edited</Th>
                        <Th stickyOffset={60} width="72">
                            <span className="cmds-g-visuallyhidden">Other actions</span>
                        </Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Lowbrow</a></Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                        <Td>
                            <OverflowMenu id="v-1">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Covered in Chrome</a></Td>
                        <Td verticalAlign="middle" textAlign="right">6 minutes ago</Td>
                        <Td>
                            <OverflowMenu id="v-2">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Saramona Said</a></Td>
                        <Td verticalAlign="middle" textAlign="right">34 minutes ago</Td>
                        <Td>
                            <OverflowMenu id="v-3">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">In The Aisle</a></Td>
                        <Td verticalAlign="middle" textAlign="right">3 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-4">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">OK Cathedral</a></Td>
                        <Td verticalAlign="middle" textAlign="right">9 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-5">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Fur Eyes</a></Td>
                        <Td verticalAlign="middle" textAlign="right">12 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-6">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Gold Coast</a></Td>
                        <Td verticalAlign="middle" textAlign="right">15 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-7">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Liars</a></Td>
                        <Td verticalAlign="middle" textAlign="right">18 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-8">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Eightfold</a></Td>
                        <Td verticalAlign="middle" textAlign="right">22 hours ago</Td>
                        <Td>
                            <OverflowMenu id="v-9">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                        <Td verticalAlign="middle" textAlign="right">yesterday</Td>
                        <Td>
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                        <Td>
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                        <Td>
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                        <Td verticalAlign="middle" textAlign="right">1 month ago</Td>
                        <Td>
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                        <Td>
                            <OverflowMenu id="five">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                        <Td>
                            <OverflowMenu id="six">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                        <Td verticalAlign="middle" textAlign="right">Wednesday, 5 June 2019</Td>
                        <Td>
                            <OverflowMenu id="seven">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                        <Td verticalAlign="middle" textAlign="right">Friday, 23 November 2018</Td>
                        <Td>
                            <OverflowMenu id="eight">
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
                    </Tr>
                    <Tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                        <Td verticalAlign="middle" textAlign="right">Wednesday, 21 November 2018</Td>
                        <Td>
                            <OverflowMenu id="nine">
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
                    </Tr>
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const StickyXCompactWithOffsetSelectable = () => {
    return (
        <React.Fragment>
            <Spacing below="large">
                <Banner>
                    <p>The sticky banner with the grey background lives outside of the Table. <code>offset={60}</code> is applied to the table headers to allow the table to continue to be sticky but 60 pixels from the top of the page to allow the grey banner to stay at the top.</p>
                </Banner>
            </Spacing>
            <div
                style={{
                    alignItems: 'center',
                    backgroundColor: 'rgb(240, 240, 240)',
                    display: 'flex',
                    height: '60px',
                    padding: '0 2rem',
                    position: 'sticky',
                    top: '0',
                    verticalAlign: 'middle',
                    width: '100%',
                    zIndex: '6',
                }}
            >
                <h2><span role="img">🍯</span> Some nice bit of text outside of the table that should actually be visible all the time</h2>
            </div>
            <Table density="x-compact" isSticky={true} appearance="data-table">
                <thead>
                    <tr>
                        <Th stickyOffset={60} width="16px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                        <Th stickyOffset={60} textAlign="left" cellSpacing="none">Campaign</Th>
                        <Th stickyOffset={60} width="19%" textAlign="left">Last edited</Th>
                        <Th stickyOffset={60} width="72">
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
                        >
                            <Td verticalAlign="middle">
                                <div>{item.campaignName}</div>
                                <div style={{fontSize: '14px', color: '#777'}}>22 April 2020, 11:05am</div>
                            </Td>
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

const stickyExamples = [
    {
        name: 'Sticky comfortable',
        component: StickyComfortable,
        category: 'Sticky',
    },
    {
        name: 'x-compact, Tr, non selectable data table',
        component: StickyXCompact,
        category: 'Sticky',
    },
    {
        name: 'hasStickyHeaderCover={false}',
        component: StickyHeaderCoverFalse,
        category: 'Sticky',
    },
    {
        name: 'Comfortable',
        component: StickyComfortableWithOffset,
        category: 'Sticky with offset',
    },
    {
        name: 'Selectable and x-compact',
        component: StickyXCompactWithOffsetSelectable,
        category: 'Sticky with offset',
    },
];

export {stickyExamples};