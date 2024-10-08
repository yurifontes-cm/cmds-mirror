import React from 'react';
import {Box} from './Box';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';


describe('Box', () => {
    it('should render', () => {
        const {container} = render(
            <Box>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container).toBeTruthy();
    });

    it('should render its children', () => {
        const {container} = render(
            <Box>
                <p className="qa-box-test">Campaign Monitor</p>
            </Box>
        );

        expect(container.textContent).toContain('Campaign Monitor');

    });

    it('should render with the dark appearance', () => {
        const {container} = render(
            <Box appearance="tinted">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box--tinted')).toBeTruthy();
    });

    it('should render with the light appearance', () => {
        const {container} = render(
            <Box appearance="default">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box--default')).toBeTruthy();
    });

    it('should default to the light appearance', () => {
        const {container} = render(
            <Box>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box--default')).toBeTruthy();
    });

    it('should not render an appearance we have not defined', () => {
        const {container} = render(
            <Box appearance="clown">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box--clown')).toBeFalsy();
    });

    it('should render a close button when `onClose` is defined', () => {
        const {container} = render(
            <Box onClose={() => {}}>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box__close')).toBeTruthy();
    });

    it('should render correct spacing', () => {
        const {container} = render(
            <Box
                topSpacing="large"
                rightSpacing="small"
                bottomSpacing="tiny"
                leftSpacing="x-large"
            >
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(container.querySelector('.cmds-box--spacing-top-large')).toBeTruthy();
        expect(container.querySelector('.cmds-box--spacing-right-small')).toBeTruthy();
        expect(container.querySelector('.cmds-box--spacing-bottom-tiny')).toBeTruthy();
        expect(container.querySelector('.cmds-box--spacing-left-x-large')).toBeTruthy();
    });
});
