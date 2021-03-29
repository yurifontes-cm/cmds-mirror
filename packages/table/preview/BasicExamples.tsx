import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';


const defaultTable = () => (
    <Table appearance="none">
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

const items = [1, 2, 3, 4];

const keyedTable = () => (
    <Table appearance="none">
        {items.map((item, index) => (
            <Tr
                id={index}
                key={index}
            >
                <Td verticalAlign="middle">Keep on Running {item}</Td>
                <Td verticalAlign="middle">Graham Coxon</Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
        ))}
    </Table>
)

const fixedHeaders = () => (
    <Table appearance="none">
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
    <Table appearance="none">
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
    <Table appearance="none">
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
    <Table appearance="none">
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
    <Table appearance="none">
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
    <Table appearance="none">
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

const tableRow = () => (
    <Table appearance="none">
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
    <Table appearance="none">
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
    <Table appearance="none">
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
            <Tr>
                <Td><Choice type="checkbox" id="check-1" /></Td>
                <Td><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td>Tuesday, 9 July 2019</Td>
                <Td>14</Td>
                <Td>100%</Td>
                <Td>50%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-2" /></Td>
                <Td><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>380</Td>
                <Td>26.31%</Td>
                <Td>0%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-3" /></Td>
                <Td><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td>Thursday, 4 July 2019</Td>
                <Td>1,206</Td>
                <Td>82.91%</Td>
                <Td>80%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-4" /></Td>
                <Td><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td>Monday, 1 July 2019</Td>
                <Td>38</Td>
                <Td>39.47%</Td>
                <Td>66.67%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-5" /></Td>
                <Td><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td>Thursday, 13 June 2019</Td>
                <Td>94</Td>
                <Td>96.81%</Td>
                <Td>100%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-6" /></Td>
                <Td><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td>Wednesday, 12 June 2019</Td>
                <Td>9,109</Td>
                <Td>94.16%</Td>
                <Td>99.92%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-7" /></Td>
                <Td><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td>Wednesday, 5 June 2019</Td>
                <Td>344</Td>
                <Td>58.14%</Td>
                <Td>87.5%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-8" /></Td>
                <Td><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td>Friday, 23 November 2018</Td>
                <Td>92</Td>
                <Td>100%</Td>
                <Td>95.65%</Td>
            </Tr>
            <Tr>
                <Td><Choice type="checkbox" id="check-9" /></Td>
                <Td><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td>Wednesday, 21 November 2018</Td>
                <Td>4</Td>
                <Td>100%</Td>
                <Td>25%</Td>
            </Tr>
        </tbody>
    </Table>
);

const cellSpacingNone = () => (
    <Table cellSpacing="none" appearance="none">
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


const CellSpacingNoneSticky = () => {
    return (<Table id="cell" cellSpacing="none" isSticky={true} appearance="data-table">
        <thead>
            <tr>
                <Th textAlign="left">Campaign</Th>
                <Th width="19%" textAlign="left">Last edited</Th>
            </tr>
        </thead>
        <tbody>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Keep on Running</a></Td>
                <Td verticalAlign="middle" textAlign="left">Just now</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Murder on the Dancefloor</a></Td>
                <Td verticalAlign="middle" textAlign="left">3 minutes ago</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Why Don’t We Do Something</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 days ago</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Test campaign – 1 July 2019</a></Td>
                <Td verticalAlign="middle" textAlign="left">1 month ago</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">This Old Heart of Mine</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Superboy and Supergirl</a></Td>
                <Td verticalAlign="middle" textAlign="left">2 months ago</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Love Really Hurts Without You</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 5 June 2019</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">Everybody Wants to Rule the World</a></Td>
                <Td verticalAlign="middle" textAlign="left">Friday, 23 November 2018</Td>
            </Tr>
            <Tr>
                <Td verticalAlign="middle" hasSubtleLink={true}><a href="https://cmds.campmon.com">I bless the rains down in Africa!</a></Td>
                <Td verticalAlign="middle" textAlign="left">Wednesday, 21 November 2018</Td>
            </Tr>
        </tbody>
    </Table>);
}

const hasBorderBottom = () => (
    <Table hasBorderBottom={true} appearance="none">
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

const DataTable = () => {
    return (<Table appearance="data-table" density="x-compact">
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

const DataTableNoSpacing = () => {
    return (<Table appearance="data-table" density="x-compact" cellSpacing="none">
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


const DataTableNoSpacingSticky = () => {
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


const horizontalOverflowTable = () => (
    <div style={{overflowX: 'auto', maxWidth: '800px'}}>
        <Table id="horizontal" isFlexible={false} appearance="none">
            <thead>
                <tr>
                    <Th minWidth="1000px">Table heading</Th>
                    <Th minWidth="500px">Table heading</Th>
                    <Th minWidth="500px">Table heading</Th>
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
    </div>
);


const basicExamples = [
{
        name: 'Default',
        component: defaultTable,
    },
    {
        name: 'Keyed',
        component: keyedTable,
    },
    {
        name: 'Horizontal overflow',
        component: horizontalOverflowTable,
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
        name: 'Table with checkbox',
        component: checkboxTable,
    },
    {
        name: 'No spacing',
        category: 'Cell spacing',
        component: cellSpacingNone,
    },
    {
        name: 'Sticky w/nospacing',
        category: 'Cell spacing',
        component: CellSpacingNoneSticky,
    },
    {
        name: 'Has border bottom',
        category: 'Border',
        component: hasBorderBottom,
    },
    {
        name: 'x-compact, non sticky',
        category: 'Data table',
        component: DataTable,
    },
    {
        name: 'No cell spacing',
        category: 'Data table',
        component: DataTableNoSpacing,
    },

];

export {basicExamples};