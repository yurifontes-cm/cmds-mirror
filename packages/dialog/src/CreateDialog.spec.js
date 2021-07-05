import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {CreateDialog} from './index';

describe('CreateDialog', () => {
    const createDialogItems = [
            {
                id: 'create-campaign',
                title: 'Campaign',
                description: 'Design your email and choose to send immediately or schedule to send later.',
                icon: <div className="c-some-icon"></div>,
                onClick: () => {
                },
                tooltipText: 'well, this is exciting',
                isDisabled: true,
            },
            {
                id: 'create-list',
                title: 'List of subscribers',
                description: 'Grow your audience by uploading a file or adding new subscribers manually.',
                icon: <div className="c-some-icon"></div>,
                onClick: () => {

                },
            },
            {
                id: 'create-automation',
                title: 'Automated journey',
                description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                icon: <div className="c-some-icon"></div>,
                onClick: () => {

                },
            },
            {
                id: 'extra-automation',
                title: 'Extra journey',
                description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                icon: <div className="c-some-icon"></div>,
                onClick: () => {
                },
            },
            {
                id: 'extra-automation2',
                title: 'Extra journey2',
                description: 'Set up automated emails based on a trigger such as an event, date or subscriber activity.',
                icon: <div className="c-some-icon"></div>,
                onClick: () => {
                },
            },
        ];

     it('should work with defaults', () => {


         const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container).toHaveTextContent('What do you want to create?');

        expect(container.querySelector('.qa-dialog-create')).toBeTruthy();
     });

     it('should allow you to set the title' , () => {

        const customTitle = "Create an awesome thing"

        const {container} = render(
            <div>
                <CreateDialog
                    title={customTitle}
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container).toHaveTextContent(customTitle);
     });

     it('should render a class for two items', () => {

        const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems.filter((e, i) => {
                        return i < 2;
                    })}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.cmds-create-dialog--panels-2')).toBeTruthy();
     });

     it('should render a class for three items', () => {

        const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems.filter((e, i) => {
                        return i < 3;
                    })}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.cmds-create-dialog--panels-3')).toBeTruthy();

     });

     it('should render a class for four items', () => {

         const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems.filter((e, i) => {
                        return i < 4;
                    })}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.cmds-create-dialog--panels-4')).toBeTruthy();

     });

     it('should render a class for five items', () => {

         const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.cmds-create-dialog--panels-5')).toBeTruthy();

     })

     it('should disable a panel if an item is disabled', () => {
        const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        const disabledPanel = container.querySelector('.qa-cmds-create-dialog-panel-create-campaign');

        expect(disabledPanel.querySelector('button')).toBeDisabled();
     });

     it('should add a tooltip if tooltip text is passed in', () => {
         const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        const tooltip = container.querySelector('.qa-tooltip-example-tooltip-create-campaign');

        expect(tooltip).toBeDefined();


     });


});