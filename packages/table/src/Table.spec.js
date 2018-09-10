import {mount, shallow} from 'enzyme';
import React from 'react';
import {Table} from './Table';
import {Td} from './Td';
import {Th} from './Th';

/**
 * TESTS:
 * it should render correctly
 * it should accept children
 * TD's should accept vertical alignment
 * TD's should accept children
 * TD's should accept text alignment
 * TH should accept children
 * TH should accept text alignment
 * TH should accept width
 * TH should accept vertical alignment
 */
describe('Table', () => {
    it('should render', () => {
        const wrapper = mount(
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

        expect(wrapper).toMatchSnapshot();
    });

    it('should render table headers with fixed widths', () => {
        const wrapper = mount(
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

        expect(wrapper).toMatchSnapshot();
    });

    it('should render table headers left aligned if `textAlign` value on `Th` is `left`', () => {
        const wrapper = mount(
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

        expect(wrapper).toMatchSnapshot();

    });

    it('should render all table cells with correct alignment if `textAlign` value is provided', () => {
        const wrapper = mount(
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

        expect(wrapper).toMatchSnapshot();

    });

    it('should render content of table cells vertically centred if `verticalAlign` value of `Td` is `middle`', () => {
        const wrapper = mount(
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

        expect(wrapper).toMatchSnapshot();

    });
});
