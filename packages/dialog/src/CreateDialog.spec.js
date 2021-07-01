import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {CreateDialog} from './index';

/**
 * - qa hooks
 * - items (disabled / tooltip / number)
 * - title
 */

describe('CreateDialog', () => {
     it('should work', () => {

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
         const {container} = render(
            <div>
                <CreateDialog
                    panels={createDialogItems}
                    onClose={() => {}}
                />
            </div>
        );

        expect(container.querySelector('.qa-dialog-create')).toBeTruthy();
     });
});