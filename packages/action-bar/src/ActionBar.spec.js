import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {ActionBar} from './index';
import {ActionBarButton} from './index';

describe('ActionBar', () => {
    it('should render', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <ActionBarButton
                                text="Select all"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}
                            />
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <ActionBarButton
                        text="Preview"
                        onClick={() => {
                            console.log('preview clicked');
                        }}
                    />,
                ]}
            />
        );

        expect(container).toBeTruthy();
    });

    it('should render the description slot', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <ActionBarButton
                                text="Select all"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}
                            />
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <ActionBarButton
                        text="Preview"
                        onClick={() => {
                            console.log('preview clicked');
                        }}
                    />,
                ]}
            />
        );

        expect(container.querySelector('.cmds-action-bar__description')).toBeTruthy();
    });

    it('should render a single button in actionSlot', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <ActionBarButton
                                text="Select all"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}
                            />
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <ActionBarButton
                        text="Preview"
                        onClick={() => {
                            console.log('preview clicked');
                        }}
                    />,
                ]}
            />
        );

        expect(container.querySelectorAll('.cmds-action-bar__actions .cmds-action-bar__button').length).toEqual(1);
    });

    it('should render buttons in the actionSlot', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <ActionBarButton
                                text="Select all"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}
                            />
                        </div>
                    </React.Fragment>
                }
                actionSlot={[
                    <ActionBarButton
                        text="Copy"
                        onClick={() => {
                            console.log('Copy button clicked');
                        }}
                    />,
                    <ActionBarButton
                        text="Delete"
                        onClick={() => {
                            console.log('Delete button clicked');
                        }}
                    />
                ]}
            />
        );

        expect(container.querySelectorAll('.cmds-action-bar__actions .cmds-action-bar__button').length).toEqual(2);
    });
});
