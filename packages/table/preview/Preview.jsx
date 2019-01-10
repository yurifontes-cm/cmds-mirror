import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';

import {Table, Th, Td} from '../src/index.js';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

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
                    Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump
                    shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger
                    tongue.
                </Td>
                <Td>Carrots and beans</Td>
                <Td>Broccoli</Td>
            </tr>
            <tr>
                <Td>Veggies</Td>
                <Td>
                    Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short
                    ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs
                    prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.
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
                    ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola
                    biltong short ribs.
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
                    Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump
                    shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger
                    tongue.
                </Td>
                <Td verticalAlign="middle">Carrots and beans</Td>
                <Td verticalAlign="middle">Broccoli</Td>
            </tr>
            <tr>
                <Td verticalAlign="middle">Veggies</Td>
                <Td verticalAlign="middle">
                    Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short
                    ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs
                    prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.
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
                    ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola
                    biltong short ribs.
                </Td>
                <Td verticalAlign="middle">Rib-eye steak</Td>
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
    }
];

export { Preview };
