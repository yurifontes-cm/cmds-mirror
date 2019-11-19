import {mount, render} from 'enzyme';
import React from 'react';
import {Table} from './Table';
import {Td} from './Td';
import {Th} from './Th';
import {Tr} from './Tr';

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
        const wrapper = render(
            <Table id="render">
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
        const wrapper = render(
            <Table id="fixed">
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
        const wrapper = render(
            <Table id="textalign">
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
        const wrapper = render(
            <Table id="alignment">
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
        const wrapper = render(
            <Table id="verticalalign">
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

    it('should render subtle link', () => {
        const wrapper = render(
            <Table id="subtlelink">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <Td verticalAlign="middle" hasSubtleLink={true}><a href="#">Why Don’t We Do Something</a></Td>
                        <Td verticalAlign="middle" textAlign="right">2 days ago</Td>
                        <Td verticalAlign="middle" textAlign="right">blah</Td>
                    </tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-td--subtle-link').length).toEqual(1);

    });

    it('should render table row with 2 cells', () => {
        const wrapper = render(
            <Table id="row2">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr id="2">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr').length).toEqual(1);
        expect(wrapper.find('.cmds-td').length).toEqual(2);

    });

    it('should render table overflow menu', () => {
        const wrapper = render(
            <Table id="overflow">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        id="2"
                        actions={[
                            {
                                id: "duplicate",
                                name: "Duplicate",
                                onClick: () => {
                                    console.log("you clicked duplicate");
                                }
                            },
                            {
                                id: "design-spam-test",
                                name: "Run a design and spam test",
                                onClick: () => {
                                    console.log("you clicked run a design and spam test");
                                }
                            },
                            {
                                id: "delete-campaign",
                                name: "Delete",
                                onClick: () => {
                                    console.log("you clicked delete");
                                },
                                isDestructiveAction: true,
                            }
                        ]}
                        href="#"
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.qa-button-trigger-overflow-menu-tr-2').length).toEqual(1);
    });

    it('should render first cell with link', () => {
        const wrapper = mount(
            <Table id="firstcelllink">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        id="2"
                        actions={[
                            {
                                id: "duplicate",
                                name: "Duplicate",
                                onClick: () => {
                                    console.log("you clicked duplicate");
                                }
                            },
                            {
                                id: "design-spam-test",
                                name: "Run a design and spam test",
                                onClick: () => {
                                    console.log("you clicked run a design and spam test");
                                }
                            },
                            {
                                id: "delete-campaign",
                                name: "Delete",
                                onClick: () => {
                                    console.log("you clicked delete");
                                },
                                isDestructiveAction: true,
                            }
                        ]}
                        href="https://cmds.campmon.com/"
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-td:first-child a').length).toEqual(1);
        expect(wrapper.find('.cmds-td:first-child a').text()).toEqual('Down to the Sea');
        expect(wrapper.find('.cmds-td:first-child a').props().href).toEqual('https://cmds.campmon.com/');
    });
});
