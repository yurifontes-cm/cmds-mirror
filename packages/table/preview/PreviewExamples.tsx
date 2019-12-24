import React, {Component} from 'react';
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

const selectableDataTable = () => (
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
                <Td verticalAlign="middle">Keep on Running</Td>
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
                <Td verticalAlign="middle">Down to the Sea</Td>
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
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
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
                <Td verticalAlign="middle">Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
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
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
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
                <Td verticalAlign="middle">Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const selectableDataTableHidden = () => (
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
            <Tr
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={false}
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
                <Td verticalAlign="middle">Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const selectableDataTableSelected = () => (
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
                isActionsHidden={true}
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
                isActionsHidden={true}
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
                isActionsHidden={true}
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
                isActionsHidden={true}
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
                isActionsHidden={true}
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
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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

                onSelect={() => console.log('you clicked')} isSelected={true}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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

                onSelect={() => console.log('you clicked')} isSelected={true}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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

                onSelect={() => console.log('you clicked')} isSelected={true}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                onSelect={() => console.log('you clicked')}
                isSelectable={true}
                isSelectableVisible={true}
                isActionsHidden={true}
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
                <Td verticalAlign="middle">Vale</Td>
                <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
            </Tr>
        </tbody>
    </Table>
);

const selectableDataTableSelectFunc = () => (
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
        </tbody>
    </Table>
);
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
        name: 'Selected rows',
        category: 'Selectable table',
        component: selectableDataTableSelected,
    },
    {
        name: 'onSelect',
        category: 'Selectable table',
        component: selectableDataTableSelectFunc,
    },
];

export {examples};
