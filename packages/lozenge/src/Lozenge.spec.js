import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Lozenge} from './Lozenge';

describe('Lozenge', () => {
    it('should render', () => {
        const {container} = render(
            <Lozenge>Developer</Lozenge>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render its children', () => {
        const {container} = render(
            <Lozenge>
                <p className="qa-test-lozenge">wow</p>
            </Lozenge>
        );

        expect(container.querySelector('.qa-test-lozenge')).toBeTruthy();
    });

    it('should render dark appearance', () => {
        const {container} = render(
            <Lozenge appearance="dark">
                Yo
            </Lozenge>
        );

        expect(container.querySelector('.cmds-lozenge--dark')).toBeTruthy();
    });

    it('should render uppercase by default', () => {
        const {container} = render(
            <Lozenge>
                Yo
            </Lozenge>
        );

        expect(container.querySelector('.cmds-lozenge--uppercase')).toBeTruthy();
    });

    it('should render lowercase', () => {
        const {container} = render(
            <Lozenge isUppercase={false}>
                Yo
            </Lozenge>
        );

        expect(container.querySelector('.cmds-lozenge--uppercase')).toBeFalsy();
    });
});

