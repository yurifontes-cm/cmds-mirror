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

    it('should apply the qa hook to the table', () => {
        const wrapper = render(
        <div>
            <Table id="testymctest">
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
        </div>
        );

        expect(wrapper.find('.qa-table-testymctest').length).toEqual(1);
    })

    it('should render table with no padding', () => {
        const wrapper = mount(
            <Table id="no-padding" cellSpacing="none">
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

        expect(wrapper.find('.cmds-table--cellspacing-none').length).toEqual(1);

    });

    it('should render table with border bottom', () => {
        const wrapper = mount(
            <Table id="border-bottom" hasBorderBottom={true}>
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

        expect(wrapper.find('.cmds-table--has-border-bottom').length).toEqual(1);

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

    it('should apply the density class to the table', () => {
        const wrapper = render(<div>
            <Table id="dense" density="compact">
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
            </div>
        );

        expect(wrapper.find('.cmds-table.cmds-table--density-compact').length).toEqual(1);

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

    it('should render active table row', () => {
        const wrapper = render(
            <Table id="row2">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr id="2" isActive={true}>
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr').length).toEqual(1);
        expect(wrapper.find('.is-active').length).toEqual(1);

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

    it('should render checkbox only when isSelectable is true and onSelect is supplied', () => {
        const wrapper = mount(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        isSelectable={true}
                        onSelect={() => {}}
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
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                    <Tr
                        isSelectable={true}
                        onSelect={() => {}}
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
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr.is-selectable').length).toEqual(2);
        expect(wrapper.find('.cmds-tr.is-selectable .cmds-td:first-child .cmds-choice').length).toEqual(2);
    });

    it('should hide overflow menu if actions hidden', () => {
        const wrapper = mount(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        isSelectable={true}
                        isActionsHidden={true}
                        onSelect={() => {}}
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
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr.is-selectable .cmds-td__overflow-actions-menu .cmds-overflow-menu').length).toEqual(0);
    });

    it('should show/hide overflow menu if checkbox clicked', () => {
        const wrapper = mount(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        isSelectable={true}
                        onSelect={() => {}}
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
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-choice-input').length).toEqual(1);

        // Click checkbox
        wrapper.find('.cmds-choice-input').simulate('change');
        expect(wrapper.find('.cmds-tr.is-selectable.is-selected').length).toEqual(1);
        expect(wrapper.find('.cmds-tr.is-selectable .cmds-td__overflow-actions-menu .cmds-overflow-menu').length).toEqual(0);

        // Deselect checkbox
        wrapper.find('.cmds-choice-input').simulate('change');
        expect(wrapper.find('.cmds-tr.is-selectable').length).toEqual(1);
        expect(wrapper.find('.cmds-tr.is-selectable.is-selected').length).toEqual(0);
        expect(wrapper.find('.cmds-tr.is-selectable .cmds-td__overflow-actions-menu .cmds-overflow-menu').length).toEqual(1);
    });

    it('should show checkbox if isSelectableVisible is true', () => {
        const wrapper = mount(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        isSelectable={true}
                        isSelectableVisible={true}
                        onSelect={() => {}}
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
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr.is-selectable.is-selectable--visible').length).toEqual(1);
        expect(wrapper.find('.cmds-tr.is-selectable.is-selectable--hidden').length).toEqual(0);
    });

    it('should hide checkbox if isSelectableVisible is false', () => {
        const wrapper = mount(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        isSelectable={true}
                        isSelectableVisible={false}
                        onSelect={() => {}}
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
                    >
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">3 minutes ago</Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(wrapper.find('.cmds-tr.is-selectable.is-selectable--visible').length).toEqual(0);
        expect(wrapper.find('.cmds-tr.is-selectable.is-selectable--hidden').length).toEqual(1);
    });

});
