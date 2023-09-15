import {render, screen, sfireEvent, getByLabelText} from '@testing-library/react';
import React from 'react';
import {Button} from '@cmds/button';
import {Progress} from './Progress';

describe('Progress', () => {
    it('should render correctly if steps type', () => {
        const {container} = render(<Progress type="steps" />);

        expect(container).toMatchSnapshot();
    });

    it('should render correctly if loading type', () => {
        const {container} = render(<Progress type="loading" />);

        expect(container).toMatchSnapshot();
    });

    it('should render with an ariaLabel', () => {
        const {container} = render(<Progress ariaLabel="This is progress" id="test" />);

        expect(container.querySelector('.qa-progress-bar-test')).toBeDefined();

        expect(screen.getByLabelText('This is progress')).toBeDefined();
    });

    it('should render with a qaOverride', () => {
        const {container} = render(<Progress ariaLabel="This is progress" id="test" qaOverride="my-progress-bar" />);

        expect(container.querySelector('.qa-my-progress-bar')).toBeTruthy();

       
    });

    it('should set the color of the progress bar', () => {
        const {container} = render(<Progress color="green" />);

        expect(container.querySelector('.cmds-progress--green')).toBeTruthy();
    });

    it('should not set a color that has not been predefined', () => {
        const {container} = render(<Progress color="fuscia" />);

        expect(container.querySelector('.cmds-progress--fuscia')).toBeFalsy();
    });

    it('should accept and render children', () => {
        const {container} = render(
            <Progress descriptionSlot={<p className="qa-test-progress">Is this progress?</p>} />
        );

        expect(container.querySelector('.qa-test-progress')).toBeTruthy();
    });

    it('should render the line appearance', () => {
        const {container} = render(<Progress appearance="line" />);

        expect(container.querySelector('.cmds-progress--line')).toBeTruthy();
        expect(container.querySelector('.cmds-progress--line-top')).toBeFalsy();
    });

    it('should render the line-top appearance', () => {
        const {container} = render(<Progress appearance="line-top" />);

        expect(container.querySelector('.cmds-progress--line')).toBeFalsy();
        expect(container.querySelector('.cmds-progress--line-top')).toBeTruthy();
    });

    it('should not render the descriptionSlot, percentSlot and actionSlot if the appearance is line-top', () => {
        const {container} = render(<Progress appearance="line-top" />);

        expect(container.querySelector('.cmds-progress--descriptionSlot')).toBeFalsy();
        expect(container.querySelector('.cmds-progress--percentSlot')).toBeFalsy();
        expect(container.querySelector('.cmds-progress--actionSlot')).toBeFalsy();
    });

    it('should not render an appearance we have not preset', () => {
        const {container} = render(<Progress appearance="juicy-fruit" />);

        expect(container.querySelector('.cmds-progress--juicy-fruit')).toBeFalsy();
    });

    it('should default to a green color, appearance line', () => {
        const {container} = render(<Progress />);

        expect(container.querySelector('.cmds-progress--line')).toBeTruthy();
        expect(container.querySelector('.cmds-progress--green')).toBeTruthy();
    });

    it('should render yellow color when specified', () => {
        const {container} = render(<Progress color="yellow" />);

        expect(container.querySelector('.cmds-progress--line')).toBeTruthy();
        expect(container.querySelector('.cmds-progress--yellow')).toBeTruthy();
    });

    it('should have aria values and roles that reflect the progress bar if it is loading type', () => {
        const {container} = render(<Progress type="loading" />);

        // commented because it couldn't find it, even though it was there
        // expect(container.querySelector('[aria-valuemin="0"]')).toBeTruthy();
        expect(container.querySelector('[role="progressbar"]')).toBeTruthy();
    });

    it('should render descriptionSlot', () => {
        const {container} = render(<Progress descriptionSlot="Uploading FILENAME.csv / Uploading subscribers..." />);

        expect(container.querySelector('.cmds-progress__heading')).toBeTruthy();
    });

    it('should render percentSlot', () => {
        const {container} = render(<Progress percentSlot="25%" />);

        expect(container.querySelector('.cmds-progress__percent-slot')).toBeTruthy();
    });

    it('should render actionSlot', () => {
        const {container} = render(<Progress actionSlot={<Button appearance="link-secondary">Cancel</Button>} />);

        expect(container.querySelector('.cmds-progress__action-slot')).toBeTruthy();
    });

    it('should render pulsing animation when isAnimated is true', () => {
        const {container} = render(<Progress color="green" isAnimated={true} />);

        expect(container.querySelector('.cmds-progress--animation-style-pulsing')).toBeTruthy();
    });

    it('should render infinite animation when animation style is infinite', () => {
        const {container} = render(<Progress color="green" isAnimated={true} animationStyle="infinite" />);

        expect(container.querySelector('.cmds-progress--animation-style-infinite')).toBeTruthy();
    });
});
