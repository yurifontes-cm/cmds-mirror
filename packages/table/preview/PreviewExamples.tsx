import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

class FadingTable extends Component<{}, { isActive: boolean}> {
    constructor(props) {
      super(props);

      this.state = {isActive: false};
    }

    render() {
      return (<React.Fragment>
        <div style={{paddingTop: '1.5rem'}}>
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
                        ]}
                        href="https://cmds.campmon.com/"
                        isActive={this.state.isActive}
                    >
                        <Td verticalAlign="middle">Walking All Day</Td>
                        <Td verticalAlign="middle" textAlign="right">Just now</Td>
                    </Tr>
                    <Tr
                        id="2"
                        actions={[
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
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Bus Stop</Td>
                        <Td verticalAlign="middle" textAlign="right">11 November 2019</Td>
                    </Tr>
                </tbody>
            </Table>
            <Button
                id="isActiveToggler" onClick={() => this.setState((currentState) => {
 return {isActive: !currentState.isActive};
                    }) }>
                        Toggle whether the first row is active or not
            </Button>
        </div>
    </React.Fragment>);
    }
}

const fadingTable = () => (
    <FadingTable></FadingTable>
);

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
                <Td><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td>Tuesday, 9 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td>Monday, 1 July 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td>Thursday, 13 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td>Wednesday, 12 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
            </tr>
            <tr>
                <Td><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td textAlign="center"><div style={{color: '#70a438'}}><TickIcon isActive={true} size="16" /></div></Td>
                <Td textAlign="center"><div style={{color: '#555'}}><CloseCircleIcon isActive={true} size="16" /></div></Td>
            </tr>
        </tbody>
    </Table>
);

const campaignDraftsTable = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
        </tbody>
    </Table>
);

const newCampaignDraftsTableDataTable = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td verticalAlign="middle" textAlign="right">1 month ago</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td verticalAlign="middle" textAlign="right">2 months ago</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td verticalAlign="middle" textAlign="right">Wednesday, 5 June 2019</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td verticalAlign="middle" textAlign="right">Friday, 23 November 2018</Td>
                <Td className="cmds-td--actions">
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
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td verticalAlign="middle" textAlign="right">Wednesday, 21 November 2018</Td>
                <Td className="cmds-td--actions">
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

const newCampaignDraftsTable = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                id="1"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                id="2"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                id="3"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                id="4"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
            <Tr
                id="5"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">I’ll Race You Home</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="6"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">She Knows</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="7"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Layby Eyes</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="8"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">This Time Tomorrow</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="9"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Something Sweet</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="10"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Wedding March</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="11"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Fly Away</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="12"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Threw It Away</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="13"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Why Are You Crying?</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="14"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Meaner Than The Sea</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="15"
                actions={[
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
                ]}
            >
                <Td>Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const newCampaignDraftsTableLinks = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                id="1"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                id="2"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                id="3"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                id="4"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const newCampaignDraftsActiveTr = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                id="1"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                isActive={true}
                id="2"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                id="3"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                id="4"
                actions={[
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'duplicate',
                        name: 'Duplicate',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'design-spam-test',
                        name: 'Run a design and spam test',
                    },
                    {
                        href: 'https://cmds.campmon.com/',
                        id: 'delete-campaign',
                        name: 'Delete',
                        isDestructiveAction: true,
                    },
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const tableRow = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                id="1"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                id="2"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                id="3"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                id="4"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
            <Tr
                id="5"
            >
                <Td verticalAlign="middle">I’ll Race You Home</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="6"
            >
                <Td verticalAlign="middle">She Knows</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="7"
            >
                <Td verticalAlign="middle">Layby Eyes</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="8"
            >
                <Td verticalAlign="middle">This Time Tomorrow</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="9"
            >
                <Td verticalAlign="middle">Something Sweet</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="10"
            >
                <Td verticalAlign="middle">Wedding March</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="11"
            >
                <Td verticalAlign="middle">Fly Away</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="12"
            >
                <Td verticalAlign="middle">Threw It Away</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="13"
            >
                <Td verticalAlign="middle">Why Are You Crying?</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="14"
            >
                <Td verticalAlign="middle">Meaner Than The Sea</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                id="15"
            >
                <Td>Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const tableRowLeft = () => (
    <Table>
        <thead>
            <tr>
                <Th textAlign="left">Song title</Th>
                <Th width="30%" textAlign="left">Artist</Th>
                <Th width="19%" textAlign="left">Last edited</Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                id="1"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr
                id="2"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">3 minutes ago</Td>
            </Tr>
            <Tr
                id="3"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">1 hour ago</Td>
            </Tr>
            <Tr
                id="4"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">1 day ago</Td>
            </Tr>
            <Tr
                id="5"
            >
                <Td verticalAlign="middle">I’ll Race You Home</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="6"
            >
                <Td verticalAlign="middle">She Knows</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="7"
            >
                <Td verticalAlign="middle">Layby Eyes</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="8"
            >
                <Td verticalAlign="middle">This Time Tomorrow</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="9"
            >
                <Td verticalAlign="middle">Something Sweet</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="10"
            >
                <Td verticalAlign="middle">Wedding March</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="11"
            >
                <Td verticalAlign="middle">Fly Away</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="12"
            >
                <Td verticalAlign="middle">Threw It Away</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="13"
            >
                <Td verticalAlign="middle">Why Are You Crying?</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="14"
            >
                <Td verticalAlign="middle">Meaner Than The Sea</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr
                id="15"
            >
                <Td>Vale</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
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
                <Td><Choice type="checkbox" id="check-1" /></Td>
                <Td><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td>Tuesday, 9 July 2019</Td>
                <Td>14</Td>
                <Td>100%</Td>
                <Td>50%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-2" /></Td>
                <Td><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>380</Td>
                <Td>26.31%</Td>
                <Td>0%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-3" /></Td>
                <Td><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>1,206</Td>
                <Td>82.91%</Td>
                <Td>80%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-4" /></Td>
                <Td><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td>Monday, 1 July 2019</Td>
                <Td>38</Td>
                <Td>39.47%</Td>
                <Td>66.67%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-5" /></Td>
                <Td><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td>Thursday, 13 June 2019</Td>
                <Td>94</Td>
                <Td>96.81%</Td>
                <Td>100%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-6" /></Td>
                <Td><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td>Wednesday, 12 June 2019</Td>
                <Td>9,109</Td>
                <Td>94.16%</Td>
                <Td>99.92%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-7" /></Td>
                <Td><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td>344</Td>
                <Td>58.14%</Td>
                <Td>87.5%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-8" /></Td>
                <Td><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td>92</Td>
                <Td>100%</Td>
                <Td>95.65%</Td>
            </tr>
            <tr>
                <Td><Choice type="checkbox" id="check-9" /></Td>
                <Td><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td>4</Td>
                <Td>100%</Td>
                <Td>25%</Td>
            </tr>
        </tbody>
    </Table>
);

const cellSpacingNone = () => (
    <Table cellSpacing="none">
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


const hasBorderBottom = () => (
    <Table hasBorderBottom={true}>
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

const densityCompactTable = () => {
    return (
        <Table density="compact">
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
}

const densityComfortableTable = () => {
    return (
        <Table density="comfortable">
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
}

const tableWithActionsHidden = () => (
    <Table appearance="data-table">
        <Tr
            id="1"
            actions={[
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
            ]}
            href="https://cmds.campmon.com"
        >
            <td>We have actions</td>
        </Tr>
        <Tr
            id="2"
            actions={[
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We have hidden actions</td>
        </Tr>
        <Tr
            id="3"
            actions={[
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We also have hidden actions</td>
        </Tr>
        <Tr
            id="4"
            actions={[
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
            ]}
            isActionsHidden={true}
            href="https://cmds.campmon.com"
        >
            <td>We also also have hidden actions</td>
        </Tr>
    </Table>
);

const tableWithIsSelected = () => (
    <Table appearance="data-table">
        <Tr
            id="1"
            actions={[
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
            ]}
            href="https://cmds.campmon.com"
        >
            <td>We have actions</td>
        </Tr>
        <Tr
            id="2"
            actions={[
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
            ]}
            isSelected={true}
            href="https://cmds.campmon.com"
        >
            <td>I should be selected</td>
        </Tr>
    </Table>
);

const selectableDataTableVisible = () => (
    <Table appearance="data-table">
        <thead>
            <tr>
                <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                <Th textAlign="left" cellSpacing="none">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="1"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Keep on Running</Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="2"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Down to the Sea</Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="3"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Mash Potato</Td>
                <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="4"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">Beautiful Bad</Td>
                <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="5"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">I’ll Race You Home</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                id="6"
                actions={[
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
                ]}
                href="https://cmds.campmon.com"
            >
                <Td verticalAlign="middle">She Knows</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const selectableDataTableHidden = () => (
    <React.Fragment>
        <Spacing outsideSize="large">
            <Banner>
                <p>You should not be able to click on or even keyboard focus on the checkbox in this table</p>
            </Banner>
        </Spacing>
        <Table appearance="data-table">
            <thead>
                <tr>
                    <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                    <Th textAlign="left" cellSpacing="none">Campaign</Th>
                    <Th width="19%" textAlign="right">Last edited</Th>
                    <Th width="72">
                        <span className="cmds-g-visuallyhidden">Other actions</span>
                    </Th>
                </tr>
            </thead>
            <tbody>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="1"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Keep on Running</Td>
                    <Td verticalAlign="middle" textAlign="right">Just now</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="2"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Down to the Sea</Td>
                    <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="3"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Mash Potato</Td>
                    <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="4"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Beautiful Bad</Td>
                    <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="5"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">I’ll Race You Home</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    isSelectableVisible={false}
                    id="6"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">She Knows</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
            </tbody>
        </Table>
    </React.Fragment>
);

const selectableDataTableChoices = () => (
    <React.Fragment>
        <Spacing outsideSize="large">
            <Banner>
                <p>You should not be able to click on or even keyboard focus on the checkbox in this table</p>
            </Banner>
        </Spacing>
        <Table appearance="data-table">
            <thead>
                <tr>
                    <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                    <Th textAlign="left" cellSpacing="none">Campaign</Th>
                    <Th width="19%" textAlign="right">Last edited</Th>
                    <Th width="72">
                        <span className="cmds-g-visuallyhidden">Other actions</span>
                    </Th>
                </tr>
            </thead>
            <tbody>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="1"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Keep on Running
                    <Choice
                        checked={true}
                        type="checkbox"
                        onChange={() => {}}
                        id="songs_2"
                        label="Video Killed the Radio Star 📼"
                        name="songs"
                    />
 </Td>
                    <Td verticalAlign="middle" textAlign="right">Just now</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="2"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Down to the Sea
                    <Choice
                        checked={false}
                        type="checkbox"
                        onChange={() => {}}
                        id="songs_3"
                        label="Video Killed the Radio Star 📼"
                        name="songs"
                    /></Td>
                    <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="3"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Mash Potato</Td>
                    <Td verticalAlign="middle" textAlign="right">1 hour ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="4"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">Beautiful Bad</Td>
                    <Td verticalAlign="middle" textAlign="right">1 day ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="5"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">I’ll Race You Home</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
                <Tr
                    onSelect={() => console.log('you clicked')}
                    isSelectable={true}
                    id="6"
                    actions={[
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
                    ]}
                    href="https://cmds.campmon.com"
                >
                    <Td verticalAlign="middle">She Knows</Td>
                    <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                </Tr>
            </tbody>
        </Table>
    </React.Fragment>
);

interface SelectableTableProps {
    tableData: DataItem[];
}

interface SelectableTableState {
    selectedRows: string[];
}

interface DataItem {
    id: string;
    href: string;
    campaignName: string;
    lastEdited: string;
}

const selectableTableData = [
    {
        id: '1',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Keep on Running',
        lastEdited: 'Just now',
        extra: 'more stuff,'

    },
    {
        id: '2',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea Down to the Sea',
        lastEdited: '3 minutes ago',
    },
    {
        id: '3',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Mash Potato',
        lastEdited: '1 hour ago',
        extra: 'second line',
        additional: 'third line'
    },
    {
        id: '4',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Beautiful Bad',
        lastEdited: '2 hours ago',
    },
    {
        id: '5',
        href: 'https://cmds.campmon.com/',
        campaignName: 'I’ll Race You Home',
        lastEdited: '1 day ago',
    },
    {
        id: '6',
        href: 'https://cmds.campmon.com/',
        campaignName: 'She Knows',
        lastEdited: '2 days ago',
    },
    {
        id: '7',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Layby Eyes',
        lastEdited: '2 days ago',
    },
    {
        id: '8',
        href: 'https://cmds.campmon.com/',
        campaignName: 'This Time Tomorrow',
        lastEdited: '6 days ago',
    },
    {
        id: '9',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Dope Calypso',
        lastEdited: '10 days ago',
    },
    {
        id: '10',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Tinderbox',
        lastEdited: '14 February 2020',
    },
    {
        id: '11',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Neighbour Neighbour',
        lastEdited: '11 February 2020',
    },
    {
        id: '12',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Everything I Do Is Replaced By Two',
        lastEdited: 'Last year',
    },
    {
        id: '13',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Still Want You Around Me',
        lastEdited: 'Last year',
    },
    {
        id: '14',
        href: 'https://cmds.campmon.com/',
        campaignName: 'Our Days Are Numbered',
        lastEdited: 'Last year',
    },
];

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

class SelectableTable extends Component<SelectableTableProps, SelectableTableState> {
    constructor(props) {
        super(props);

        this.state = {
            selectedRows: [],
        };
    }

    onSelectChange = (rowId: string) => {
        const {selectedRows} = this.state;
        const isSelected = selectedRows.includes(rowId);

        this.setState({
            selectedRows: isSelected
                ? selectedRows.filter(id => id !== rowId)
                : [rowId, ...selectedRows],
        });
    }

    deselectAll = () => {
        this.setState({selectedRows: []});
    }

    toggleSelected = () => {
        const {selectedRows} = this.state;
        const {tableData} = this.props;

        if (selectedRows.length >= 2) {
            this.deselectAll();
        } else {
            const allRows = tableData.map((item) => item.id);

            this.setState({selectedRows: allRows});
        }
    }

    render() {
        const {selectedRows} = this.state;

        return (
            <React.Fragment>
                <Spacing childrenSize="large">
                    <Banner>
                        <p>Behaviour for this table:</p>
                        <ul className="c-list">
                            <li>The checkbox appears when you hover the row.</li>
                        </ul>
                        <p>When you click at least one checkbox:</p>
                        <ul className="c-list">
                            <li>The checkbox will be ticked.</li>
                            <li>The checkbox will always be visible.</li>
                            <li>All other checkboxes become visible.</li>
                            <li>The checked row will be highlighted.</li>
                            <li>The Overflow menu in the checked row will be hidden.</li>
                            <li>All other Overflow menus are hidden.</li>
                        </ul>
                        <p>When you click the toggle button:</p>
                        <ul className="c-list">
                            <li>If nothing is selected, select all.</li>
                            <li>If one is selected, select all.</li>
                            <li>If 2 or more are selected, deselect all.</li>
                            <li>If everything is selected, deselect all.</li>
                        </ul>
                    </Banner>
                    <Table appearance="data-table">
                        <thead>
                            <tr>
                                <Th width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
                                <Th textAlign="left" cellSpacing="none">Campaign</Th>
                                <Th width="19%" textAlign="right">Last edited</Th>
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
                                    isSelectable={true}
                                    isSelectableVisible={selectedRows.length >= 1 ? true : undefined}
                                    isSelected={selectedRows.includes(item.id)}
                                    isActionsHidden={selectedRows.length > 0}
                                    id={item.id}
                                    actions={tableActionsData}
                                    href={item.href}
                                    label={item.campaignName}
                                >
                                    <Td verticalAlign="middle">{item.campaignName}</Td>
                                    <Td verticalAlign="middle" textAlign="right">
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
                    <button className="cmds-button cmds-button--primary" onClick={this.toggleSelected}>toggle select</button>
                </Spacing>
            </React.Fragment>
        );
    }
}

const selectableDataTable = () => (
    <SelectableTable tableData={selectableTableData} />
);

interface FavoriteTableState {
    favoritedRows: string[];
}

class FavoriteTable extends Component<{}, FavoriteTableState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedRows: [],
        };
    }

    onFavoriteChange = (rowId: string) => {
        const {favoritedRows} = this.state;
        const isRowFavorited = favoritedRows.includes(rowId);

        this.setState({
            favoritedRows: isRowFavorited
                ? favoritedRows.filter(id => id !== rowId)
                : [rowId, ...favoritedRows]
        });
    }

    render() {
        const {favoritedRows} = this.state;

        return (
            <React.Fragment>
                <Spacing outsideSize="large">
                    <Banner>
                        <p>Unfilled stars should be visible at all times</p>
                    </Banner>
                </Spacing>
                <Table appearance="data-table">
                    <thead>
                        <tr>
                            <Th textAlign="left" cellSpacing="none">Client</Th>
                            <Th textAlign="left">Operating system</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('1')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('1')}
                            id="1"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">AOL</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('2')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('2')}
                            id="2"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Gmail</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('3')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('3')}
                            id="3"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Google Apps</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('4')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('4')}
                            id="4"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Office 365</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('5')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('5')}
                            id="5"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Outlook.com</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('6')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('6')}
                            id="6"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Yahoo</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                    </tbody>
                </Table>
            </React.Fragment>
        );
    }
}

const favoriteTable = () => (
    <FavoriteTable />
);

class FavoriteSelectableTable extends Component<{}, FavoriteTableState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedRows: [],
        };
    }

    onFavoriteChange = (rowId: string) => {
        const {favoritedRows} = this.state;
        const isRowFavorited = favoritedRows.includes(rowId);

        this.setState({
            favoritedRows: isRowFavorited
                ? favoritedRows.filter(id => id !== rowId)
                : [rowId, ...favoritedRows]
        });
    }

    render() {
        const {favoritedRows} = this.state;

        return (
            <React.Fragment>
                <Spacing outsideSize="large">
                    <Banner>
                        <p>Unfilled stars should be visible at all times</p>
                    </Banner>
                </Spacing>
                <Table appearance="data-table">
                    <thead>
                        <tr>
                            <Th width="0" cellSpacing="none"><span className="cmds-g-visuallyhidden">Select</span></Th>
                            <Th textAlign="left" cellSpacing="none">Client</Th>
                            <Th textAlign="left">Operating system</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('1')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('1')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="1"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">AOL</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('2')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('2')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="2"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Gmail</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('3')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('3')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="3"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Google Apps</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('4')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('4')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="4"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Office 365</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('5')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('5')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="5"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Outlook.com</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('6')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('6')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="6"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Yahoo</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                    </tbody>
                </Table>
            </React.Fragment>
        );
    }
}

const favoriteSelectableTable = () => (
    <FavoriteSelectableTable />
);

const StickyCompact = () => {
    return (
        <Table isSticky={true} density='compact'>
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="right">Last edited</Th>
                <Th width="72">
                    <span className="cmds-g-visuallyhidden">Other actions</span>
                </Th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="right">Just now</Td>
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
            </tr>
            <tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
        </tbody>
    </Table>
    );
}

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
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
            <tr>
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
            </tr>
        </tbody>
    </Table>);
}

const StickyComfortableWithOffset = () => {
    return (
        <React.Fragment>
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
            <Table isSticky={true}>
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
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const StickyCompactWithOffset = () => {
    return (
        <React.Fragment>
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
            <Table density="compact" isSticky={true}>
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
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                    <tr>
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
                    </tr>
                </tbody>
            </Table>
        </React.Fragment>
    );
}

const StickyCompactWithOffsetSelectable = () => {
    return (
        <React.Fragment>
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
            <Table density="compact" isSticky={true} appearance="data-table">
                <thead>
                    <tr>
                        <Th stickyOffset={60} width="24px"><span className="cmds-g-visuallyhidden">Select</span></Th>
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
                            <Td verticalAlign="middle">{item.campaignName}</Td>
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

const examples = [

    {
        name: 'Default',
        component: defaultTable,
    },
    {
        name: 'Fixed headers',
        component: fixedHeaders,
    },
    {
        name: 'Left aligned headers',
        component: leftAlignedHeaders,
    },
    {
        name: 'All text centred',
        component: textCentred,
    },
    {
        name: 'Symmetrical appearance',
        component: symmetricalAppearance,
    },
    {
        name: 'Large amount of text',
        component: largeAmountText,
    },
    {
        name: 'Vertical alignment middle',
        component: verticalAlignmentMiddle,
    },
    {
        name: 'Campaigns table',
        component: campaignsTable,
    },
    {
        name: 'Table with checkbox',
        component: checkboxTable,
    },
    {
        name: 'Sticky compact',
        component: StickyCompact,
        category: 'Sticky',
    },
    {
        name: 'Sticky comfortable',
        component: StickyComfortable,
        category: 'Sticky',
    },
    {
        name: 'Comfortable',
        component: StickyComfortableWithOffset,
        category: 'Sticky with offset',
    },
    {
        name: 'Compact',
        component: StickyCompactWithOffset,
        category: 'Sticky with offset',
    },
    {
        name: 'Selectable and compact',
        component: StickyCompactWithOffsetSelectable,
        category: 'Sticky with offset',
    },
    {
        name: 'Standard version 4.1.0',
        category: 'Campaign drafts',
        component: campaignDraftsTable,
    },
    {
        name: 'Data table appearance after 4.1.0',
        category: 'Campaign drafts',
        component: newCampaignDraftsTableDataTable,
    },
    {
        name: 'Data table with Tr after 4.1.0',
        category: 'Campaign drafts',
        component: newCampaignDraftsTable,
    },
    {
        name: 'Data table with Tr after 4.1.0 and links for Overflow menu',
        category: 'Campaign drafts',
        component: newCampaignDraftsTableLinks,
    },
    {
        name: 'Data table with active Tr',
        category: 'Campaign drafts',
        component: newCampaignDraftsActiveTr,
    },
    {
        name: 'Default table',
        category: 'Table row',
        component: tableRow,
    },
    {
        name: 'Text aligned left',
        category: 'Table row',
        component: tableRowLeft,
    },
    {
        name: 'No spacing',
        category: 'Cell spacing',
        component: cellSpacingNone,
    },
    {
        name: 'Has border bottom',
        category: 'Border',
        component: hasBorderBottom,
    },
    {
        name: 'First entry fades in and out when active / inactive',
        category: 'IsActive Fading',
        component: fadingTable,
    },
    {
        name: 'Compact',
        category: 'Density',
        component: densityCompactTable,
    },
    {
        name: 'Comfortable',
        category: 'Density',
        component: densityComfortableTable,
    },
    {
        name: 'Actions Hidden',
        category: 'isActionsHidden',
        component: tableWithActionsHidden,
    },
    {
        name: 'Selected',
        category: 'isSelected',
        component: tableWithIsSelected,
    },
    {
        name: 'Default',
        category: 'Selectable table',
        component: selectableDataTable,
    },
    {
        name: 'isSelectableVisible true',
        category: 'Selectable table',
        component: selectableDataTableVisible,
    },
    {
        name: 'isSelectableVisible false',
        category: 'Selectable table',
        component: selectableDataTableHidden,
    },
    {
        name: 'Selectable with choices',
        category: 'Selectable table',
        component: selectableDataTableChoices,
    },
    {
        name: 'Default',
        category: 'Favorite',
        component: favoriteTable,
    },
    {
        name: 'Favorite and isSelectable',
        category: 'Favorite',
        component: favoriteSelectableTable,
    },
];

export {examples};
