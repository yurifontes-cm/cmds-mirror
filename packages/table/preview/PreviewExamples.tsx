import React, {Component} from 'react';
import {Table, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Checkbox} from '@cmds/checkbox';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

const defaultTable = () => (
    <Table>
        <thead>
            <tr>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
        </tbody>
    </Table>
);

const fixedHeaders = () => (
    <Table>
        <thead>
            <tr>
                <Th width="30%">Table heading, 30%</Th>
                <Th width="250px">Table heading, 250px</Th>
                <Th width="10rem">Table heading, 10rem</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
        </tbody>
    </Table>
);

const leftAlignedHeaders = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="left">Table heading</Th>
                <Th textAlign="left">Table heading</Th>
                <Th textAlign="left">Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
            <tr>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
                <Td>Table data cell</Td>
            </tr>
        </tbody>
    </Table>
);

const textCentred = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="center">Table heading</Th>
                <Th textAlign="center">Table heading</Th>
                <Th textAlign="center">Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
            </tr>
            <tr>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
            </tr>
            <tr>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
            </tr>
        </tbody>
    </Table>
);

const symmetricalAppearance = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="left">Table heading</Th>
                <Th textAlign="center">Table heading</Th>
                <Th textAlign="right">Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td textAlign="left">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="right">Table data cell</Td>
            </tr>
            <tr>
                <Td textAlign="left">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="right">Table data cell</Td>
            </tr>
            <tr>
                <Td textAlign="left">Table data cell</Td>
                <Td textAlign="center">Table data cell</Td>
                <Td textAlign="right">Table data cell</Td>
            </tr>
        </tbody>
    </Table>
);

const largeAmountText = () => (
    <Table>
        <thead>
            <tr>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td>
                    Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump shankle
                    pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger tongue.
                </Td>
                <Td>Carrots and beans</Td>
                <Td>Broccoli</Td>
            </tr>
            <tr>
                <Td>Veggies</Td>
                <Td>
                    Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short ribs.
                    Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs prosciutto
                    beef meatloaf rump bacon pig pork pancetta beef ribs.
                </Td>
                <Td>Wagyu beef</Td>
            </tr>
            <tr>
                <Td>Rice and potatoes</Td>
                <Td>Oranges</Td>
                <Td>Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.</Td>
            </tr>
            <tr>
                <Td>Green onion</Td>
                <Td>
                    Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto. Venison
                    andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback. Chuck picanha
                    ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola biltong
                    short ribs.
                </Td>
                <Td>Rib-eye steak</Td>
            </tr>
        </tbody>
    </Table>
);

const verticalAlignmentMiddle = () => (
    <Table>
        <thead>
            <tr>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td verticalAlign="middle">
                    Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump shankle
                    pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger tongue.
                </Td>
                <Td verticalAlign="middle">Carrots and beans</Td>
                <Td verticalAlign="middle">Broccoli</Td>
            </tr>
            <tr>
                <Td verticalAlign="middle">Veggies</Td>
                <Td verticalAlign="middle">
                    Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short ribs.
                    Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs prosciutto
                    beef meatloaf rump bacon pig pork pancetta beef ribs.
                </Td>
                <Td verticalAlign="middle">Wagyu beef</Td>
            </tr>
            <tr>
                <Td verticalAlign="middle">Rice and potatoes</Td>
                <Td verticalAlign="middle">Oranges</Td>
                <Td verticalAlign="middle">
                    Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.
                </Td>
            </tr>
            <tr>
                <Td verticalAlign="middle">Green onion</Td>
                <Td verticalAlign="middle">
                    Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto. Venison
                    andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback. Chuck picanha
                    ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola biltong
                    short ribs.
                </Td>
                <Td verticalAlign="middle">Rib-eye steak</Td>
            </tr>
        </tbody>
    </Table>
);

const campaignsTable = () => (
    <Table>
        <thead>
            <tr>
                <Th width="61%" textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="left">Created</Th>
                <Th width="10%" textAlign="center">Content</Th>
                <Th width="10%">Recipients</Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td><a href="#">Keep on Running</a></Td>
                <Td>Tuesday, 9 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Murder on the Dancefloor</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Why Don’t We Do Something</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Test campaign – 1 July 2019</a></Td>
                <Td>Monday, 1 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">This Old Heart of Mine</a></Td>
                <Td>Thursday, 13 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Superboy and Supergirl</a></Td>
                <Td>Wednesday, 12 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="#">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
        </tbody>
    </Table>
);

const newCampaignsTable = () => (
    <Table>
        <thead>
            <tr>
                <Th width="61%" textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="left">Last edited</Th>
                <Th width="10%" textAlign="center">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td hasSubtleLink={true}><a href="#">Keep on Running</a></Td>
                <Td>Just now</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Murder on the Dancefloor</a></Td>
                <Td>3 minutes ago</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Why Don’t We Do Something</a></Td>
                <Td>2 days ago</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Test campaign – 1 July 2019</a></Td>
                <Td>1 month ago</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">This Old Heart of Mine</a></Td>
                <Td>2 months ago</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Superboy and Supergirl</a></Td>
                <Td>2 months ago</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td textAlign="center">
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
                <Td hasSubtleLink={true}><a href="#">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td textAlign="center">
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
);

const checkboxTable = () => (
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
);

const examples = [
    {
        name: 'Default',
        component: defaultTable
    },
    {
        name: 'Fixed headers',
        component: fixedHeaders
    },
    {
        name: 'Left aligned headers',
        component: leftAlignedHeaders
    },
    {
        name: 'All text centred',
        component: textCentred
    },
    {
        name: 'Symmetrical appearance',
        component: symmetricalAppearance
    },
    {
        name: 'Large amount of text',
        component: largeAmountText
    },
    {
        name: 'Vertical alignment middle',
        component: verticalAlignmentMiddle
    },
    {
        name: 'Campaigns table',
        component: campaignsTable
    },
    {
        name: 'New campaigns table',
        component: newCampaignsTable
    },
    {
        name: 'Table with checkbox',
        component: checkboxTable
    }
];

export {examples};
