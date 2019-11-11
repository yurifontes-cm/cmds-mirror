import React from 'react';
import {Table, Th, Td} from '@cmds/table';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Checkbox} from '@cmds/checkbox';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
/* eslint-disable max-len */
const TableExamples = () => (
    <React.Fragment>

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
            <tr>
                <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">This Old Heart of Mine</a></Td>
                <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                <Td verticalAlign="middle" textAlign="right">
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
            </tr>
            <tr>
                <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Superboy and Supergirl</a></Td>
                <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                <Td verticalAlign="middle" textAlign="right">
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
            </tr>
            <tr>
                <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Love Really Hurts Without You</a></Td>
                <Td verticalAlign="middle" textAlign="right">Wednesday, 5 June 2019</Td>
                <Td verticalAlign="middle" textAlign="right">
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
            </tr>
            <tr>
                <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Everybody Wants to Rule the World</a></Td>
                <Td verticalAlign="middle" textAlign="right">Friday, 23 November 2018</Td>
                <Td verticalAlign="middle" textAlign="right">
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
            </tr>
            <tr>
                <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">I bless the rains down in Africa!</a></Td>
                <Td verticalAlign="middle" textAlign="right">Wednesday, 21 November 2018</Td>
                <Td verticalAlign="middle" textAlign="right">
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
            </tr>
        </tbody>
    </Table>
    <CodeBlock>
{`<Table>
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
        <tr>
            <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">This Old Heart of Mine</a></Td>
            <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
            <Td verticalAlign="middle" textAlign="right">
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
        </tr>
        <tr>
            <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Superboy and Supergirl</a></Td>
            <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
            <Td verticalAlign="middle" textAlign="right">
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
        </tr>
        <tr>
            <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Love Really Hurts Without You</a></Td>
            <Td verticalAlign="middle" textAlign="right">Wednesday, 5 June 2019</Td>
            <Td verticalAlign="middle" textAlign="right">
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
        </tr>
        <tr>
            <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">Everybody Wants to Rule the World</a></Td>
            <Td verticalAlign="middle" textAlign="right">Friday, 23 November 2018</Td>
            <Td verticalAlign="middle" textAlign="right">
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
        </tr>
        <tr>
            <Td hasSubtleLink={true} verticalAlign="middle"><a href="#">I bless the rains down in Africa!</a></Td>
            <Td verticalAlign="middle" textAlign="right">Wednesday, 21 November 2018</Td>
            <Td verticalAlign="middle" textAlign="right">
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
        </tr>
    </tbody>
</Table>`}
    </CodeBlock>
    <h3 className="doc-h3">Table with Checkboxes</h3>
    <Table style={{tableLayout: 'auto'}}>
        <thead>
            <tr>
                <Th width="2%" textAlign="left"><span className="cmds-g-visuallyhidden">Checkbox</span></Th>
                <Th width="45%" textAlign="left">Campaign</Th>
                <Th width="20%" textAlign="left">Sent</Th>
                <Th width="11%" textAlign="left">Recipients</Th>
                <Th width="11%" textAlign="left">Opened</Th>
                <Th width="11%" textAlign="left">Clicked</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td><Checkbox id="check-1" /></Td>
                <Td><a href="#">Keep on Running</a></Td>
                <Td>Tuesday, 9 July 2019</Td>
                <Td>14</Td>
                <Td>100%</Td>
                <Td>50%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-2" /></Td>
                <Td><a href="#">Murder on the Dancefloor</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>380</Td>
                <Td>26.31%</Td>
                <Td>0%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-3" /></Td>
                <Td><a href="#">Why Don’t We Do Something</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>1,206</Td>
                <Td>82.91%</Td>
                <Td>80%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-4" /></Td>
                <Td><a href="#">Test campaign – 1 July 2019</a></Td>
                <Td>Monday, 1 July 2019</Td>
                <Td>38</Td>
                <Td>39.47%</Td>
                <Td>66.67%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-5" /></Td>
                <Td><a href="#">This Old Heart of Mine</a></Td>
                <Td>Thursday, 13 June 2019</Td>
                <Td>94</Td>
                <Td>96.81%</Td>
                <Td>100%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-6" /></Td>
                <Td><a href="#">Superboy and Supergirl</a></Td>
                <Td>Wednesday, 12 June 2019</Td>
                <Td>9,109</Td>
                <Td>94.16%</Td>
                <Td>99.92%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-7" /></Td>
                <Td><a href="#">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td>344</Td>
                <Td>58.14%</Td>
                <Td>87.5%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-8" /></Td>
                <Td><a href="#">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td>92</Td>
                <Td>100%</Td>
                <Td>95.65%</Td>
            </tr>
            <tr>
                <Td><Checkbox id="check-9" /></Td>
                <Td><a href="#">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td>4</Td>
                <Td>100%</Td>
                <Td>25%</Td>
            </tr>
        </tbody>
    </Table>

    <CodeBlock>
{`<Table style={{tableLayout: 'auto'}}>
    <thead>
        <tr>
            <Th width="2%" textAlign="left"><span className="cmds-g-visuallyhidden">Checkbox</span></Th>
            <Th width="45%" textAlign="left">Campaign</Th>
            <Th width="20%" textAlign="left">Sent</Th>
            <Th width="11%" textAlign="left">Recipients</Th>
            <Th width="11%" textAlign="left">Opened</Th>
            <Th width="11%" textAlign="left">Clicked</Th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <Td><Checkbox id="check-1" /></Td>
            <Td><a href="#">Keep on Running</a></Td>
            <Td>Tuesday, 9 July 2019</Td>
            <Td>14</Td>
            <Td>100%</Td>
            <Td>50%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-2" /></Td>
            <Td><a href="#">Murder on the Dancefloor</a></Td>
            <Td>Thursday, 4 July 2019</Td>
            <Td>380</Td>
            <Td>26.31%</Td>
            <Td>0%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-3" /></Td>
            <Td><a href="#">Why Don’t We Do Something</a></Td>
            <Td>Thursday, 4 July 2019</Td>
            <Td>1,206</Td>
            <Td>82.91%</Td>
            <Td>80%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-4" /></Td>
            <Td><a href="#">Test campaign – 1 July 2019</a></Td>
            <Td>Monday, 1 July 2019</Td>
            <Td>38</Td>
            <Td>39.47%</Td>
            <Td>66.67%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-5" /></Td>
            <Td><a href="#">This Old Heart of Mine</a></Td>
            <Td>Thursday, 13 June 2019</Td>
            <Td>94</Td>
            <Td>96.81%</Td>
            <Td>100%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-6" /></Td>
            <Td><a href="#">Superboy and Supergirl</a></Td>
            <Td>Wednesday, 12 June 2019</Td>
            <Td>9,109</Td>
            <Td>94.16%</Td>
            <Td>99.92%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-7" /></Td>
            <Td><a href="#">Love Really Hurts Without You</a></Td>
            <Td>Wednesday, 5 June 2019</Td>
            <Td>344</Td>
            <Td>58.14%</Td>
            <Td>87.5%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-8" /></Td>
            <Td><a href="#">Everybody Wants to Rule the World</a></Td>
            <Td>Friday, 23 November 2018</Td>
            <Td>92</Td>
            <Td>100%</Td>
            <Td>95.65%</Td>
        </tr>
        <tr>
            <Td><Checkbox id="check-9" /></Td>
            <Td><a href="#">I bless the rains down in Africa!</a></Td>
            <Td>Wednesday, 21 November 2018</Td>
            <Td>4</Td>
            <Td>100%</Td>
            <Td>25%</Td>
        </tr>
    </tbody>
</Table>`}
    </CodeBlock>

    </React.Fragment>
);

export {TableExamples};
