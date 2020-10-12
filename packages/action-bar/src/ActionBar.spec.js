import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Button} from '@cmds/button';
import {InlineDialog} from '@cmds/inline-dialog';
import {CopyIcon, DeleteIcon, PreviewIcon} from '@cmds/icon';
import {Spacing} from '@cmds/spacing';
import {Choice} from '@cmds/choice';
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
                            <Button
                                appearance="link"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}>
                                Select All
                            </Button>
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

    it('should render the description', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <Button
                                appearance="link"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}>
                                Select All
                            </Button>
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

    it('should render the buttonGrouop', () => {
        const {container} = render(
            <ActionBar
                descriptionSlot={
                    <React.Fragment>
                        <div>this is description</div>
                        <div>
                            <Button
                                appearance="link"
                                onClick={() => {
                                    console.log('Clicked the action');
                                }}>
                                Select All
                            </Button>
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

        expect(container.querySelector('.cmds-action-bar__description button')).toBeTruthy();
    });
});
