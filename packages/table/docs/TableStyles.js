import React from 'react';
import {Table, Th, Td} from '../../table/src';

import '../src/Table.scss';

const TableStyles = () => (
    <div>
        <Table>
            <thead>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
                <Th>Table heading</Th>
            </thead>
            <tbody>
                <tr>
                    <Td verticalAlign="middle">Bacon ipsum dolor amet tail drumstick shank sausage, frankfurter andouille ball tip prosciutto pig meatball rump shankle pork chop. Meatloaf bacon filet mignon shankle kielbasa capicola picanha turkey tenderloin landjaeger tongue.</Td>
                    <Td verticalAlign="middle">Carrots and beans</Td>
                    <Td verticalAlign="middle">Broccoli</Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Veggies</Td>
                    <Td verticalAlign="middle">Doner turkey venison alcatra short loin. Bacon kielbasa frankfurter ham hock, shoulder fatback capicola pork short ribs. Fatback pork belly short loin pancetta swine pork loin. Porchetta doner chicken drumstick, fatback short ribs prosciutto beef meatloaf rump bacon pig pork pancetta beef ribs.</Td>
                    <Td verticalAlign="middle">Wagyu beef</Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Rice and potatoes</Td>
                    <Td verticalAlign="middle">Oranges</Td>
                    <Td verticalAlign="middle">Pig filet mignon corned beef picanha shoulder pork belly t-bone prosciutto tri-tip swine bacon shankle.</Td>
                </tr>
                <tr>
                    <Td verticalAlign="middle">Green onion</Td>
                    <Td verticalAlign="middle">Ham landjaeger drumstick leberkas jerky. Salami ham beef filet mignon, sirloin turducken turkey prosciutto. Venison andouille brisket tongue, flank pastrami jowl. Kevin chuck t-bone, picanha porchetta ribeye fatback. Chuck picanha ground round short ribs pork chop swine jowl meatball ham boudin hamburger. Chicken ground round jerky capicola biltong short ribs.</Td>
                    <Td verticalAlign="middle">Rib-eye steak</Td>
                </tr>
            </tbody>
        </Table>
    </div>
);

export {TableStyles};
