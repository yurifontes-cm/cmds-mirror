import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Table} from './Table';
import {Td} from './Td';
import {Th} from './Th';
import {Tr} from './Tr';

describe('Table', () => {
    it('should apply the qa hook to the table', () => {
        const {container} = render(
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
                            <Td verticalAlign="middle" hasSubtleLink={true}>
                                <a href="#">Why Don’t We Do Something</a>
                            </Td>
                            <Td verticalAlign="middle" textAlign="right">
                                2 days ago
                            </Td>
                            <Td verticalAlign="middle" textAlign="right">
                                blah
                            </Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        );

        expect(container.querySelector('.qa-table-testymctest')).toBeTruthy();
    });

    it('should render table with no padding', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-table--cellspacing-none')).toBeTruthy();
    });

    it('should render data table by default', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-table--data-table')).toBeTruthy();
    });

    it('should render table with border bottom', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-table--has-border-bottom')).toBeTruthy();
    });

    it('should render subtle link', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" hasSubtleLink={true}>
                            <a href="#">Why Don’t We Do Something</a>
                        </Td>
                        <Td verticalAlign="middle" textAlign="right">
                            2 days ago
                        </Td>
                        <Td verticalAlign="middle" textAlign="right">
                            blah
                        </Td>
                    </tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-td--subtle-link')).toBeTruthy();
    });

    it('should apply the density class to the table', () => {
        const {container} = render(
            <div>
                <Table id="dense" density="x-compact">
                    <thead>
                        <tr>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                            <Th>Table heading</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <Td verticalAlign="middle" hasSubtleLink={true}>
                                <a href="#">Why Don’t We Do Something</a>
                            </Td>
                            <Td verticalAlign="middle" textAlign="right">
                                2 days ago
                            </Td>
                            <Td verticalAlign="middle" textAlign="right">
                                blah
                            </Td>
                        </tr>
                    </tbody>
                </Table>
            </div>
        );

        expect(container.querySelector('.cmds-table.cmds-table--density-x-compact')).toBeTruthy();
    });

    it('should render table row with 2 cells', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-tr')).toBeTruthy();
        expect(container.querySelectorAll('.cmds-td').length).toEqual(2);
    });

    it('should render active table row', () => {
        const {container} = render(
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
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-tr')).toBeTruthy();
        expect(container.querySelector('.is-active')).toBeTruthy();
    });

    it('should render table overflow menu', () => {
        const {container} = render(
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
                        href="#">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.qa-button-trigger-overflow-menu-tr-2')).toBeTruthy();
    });

    it('should render table with customRowActionSlot', () => {
        const {container} = render(
            <Table id="customactions">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        customRowActionSlot={<div className="qa-my-custom">
                            <button>
                                Duplicate
                            </button>
                        </div>}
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
                        href="#">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-td--has-custom-action-slot')).toBeTruthy();
        expect(container.querySelector('.qa-my-custom')).toBeTruthy();

    });

    it('should not render table with customRowActionSlot if no overflow actions are provided', () => {
        const {container} = render(
            <Table id="nocustomactions">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr
                        customRowActionSlot={<div className="qa-my-custom">
                            <button>
                                Duplicate
                            </button>
                        </div>}
                        id="2"

                        href="#">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-td--has-custom-action-slot')).toBeFalsy();
        expect(container.querySelector('.qa-my-custom')).toBeFalsy();

    });


    it('should render first cell with link', () => {
        const {container} = render(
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-td:first-child a')).toBeTruthy();
        expect(container.querySelector('.cmds-td:first-child a').textContent).toEqual('Down to the Sea');
        expect(container.querySelector('.cmds-td:first-child a').getAttribute('href')).toEqual(
            'https://cmds.campmon.com/'
        );
    });

    it('should render checkbox only when isSelectable is true and onSelect is supplied', () => {
        const {container} = render(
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelectorAll('.cmds-tr.is-selectable').length).toEqual(2);
        expect(container.querySelectorAll('.cmds-tr.is-selectable .cmds-td:first-child .cmds-td__checkbox').length).toEqual(
            2
        );
    });

    it('should hide overflow menu if actions hidden', () => {
        const {container} = render(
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(
            container.querySelector('.cmds-tr.is-selectable .cmds-td__overflow-actions-menu .cmds-overflow-menu')
        ).toBeFalsy();
        expect(container.querySelector('.cmds-td--min-height')).toBeTruthy();
    });

    it('should show checkbox if isSelectableVisible is true', () => {
        const {container} = render(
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-tr.is-selectable.is-selectable--visible')).toBeTruthy();
        expect(container.querySelector('.cmds-tr.is-selectable.is-selectable--hidden')).toBeFalsy();
    });

    it('should hide checkbox if isSelectableVisible is false', () => {
        const {container} = render(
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-tr.is-selectable.is-selectable--visible')).toBeFalsy();
        expect(container.querySelector('.cmds-tr.is-selectable.is-selectable--hidden')).toBeTruthy();
    });

    it('should show favorite star and it should trigger onFavorite func', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Table id="selectable" appearance="data-table">
                <thead>
                    <tr>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                        <Th>Table heading</Th>
                    </tr>
                </thead>
                <tbody>
                    <Tr isFavoriteEnabled={true} onFavorite={testFn} id="1">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-tr__favorite-input')).toBeTruthy();
        expect(container.querySelector('.cmds-tr__favorite-styled')).toBeTruthy();

        fireEvent.click(container.querySelector('.cmds-tr__favorite-input'));

        expect(testFn).toHaveBeenCalled();
    });
});


describe('Sticky header table', () => {
    it('should render sticky table classes', () => {
        const {container} = render(
            <Table id="sticky" appearance="data-table" isSticky={true}>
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelectorAll('.cmds-table.cmds-table--is-sticky').length).toEqual(1);
        expect(container.querySelectorAll('.cmds-table--has-sticky-header-cover').length).toEqual(1);
    });

    it('should not render sticky header cover', () => {
        const {container} = render(
            <Table id="sticky" appearance="data-table" isSticky={true} hasStickyHeaderCover={false}>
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelectorAll('.cmds-table.cmds-table--is-sticky').length).toEqual(1);
        expect(container.querySelectorAll('.cmds-table--has-sticky-header-cover').length).toEqual(0);
    });

    it('should render sticky offset', () => {
        const {container} = render(
            <Table id="sticky" appearance="data-table" isSticky={true} stickyOffset="60px">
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
                        href="https://cmds.campmon.com/">
                        <Td verticalAlign="middle">Down to the Sea</Td>
                        <Td verticalAlign="middle" textAlign="right">
                            3 minutes ago
                        </Td>
                    </Tr>
                </tbody>
            </Table>
        );

        expect(container.querySelector('.cmds-table.cmds-table--is-sticky')).toHaveStyle('--cmds-interface-table-sticky-offset: 60px');
    });
});