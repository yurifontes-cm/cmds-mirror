import React from 'react';
import {Banner} from './Banner';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('Banner', () => {
    it('should render', () => {
        const {container} = render(
            <Banner>
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container).toBeTruthy();
    });

    it('should render with correct heading text', () => {
        const {container} = render(
            <Banner heading="Your card has been saved">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.textContent).toContain('Your card has been saved');
    });

    it('should render its children correctly', () => {
        const {container} = render(
            <Banner appearance="info">
                <p className="qa-test-children">Campaign Monitor</p>
            </Banner>
        );

        expect(container.textContent).toContain('Campaign Monitor');
    });

    it('should render the info banner', () => {
        const {container} = render(
            <Banner appearance="info">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner--info')).toBeTruthy();
    });

    it('should render the success banner', () => {
        const {container} = render(
            <Banner appearance="success">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner--success')).toBeTruthy();
    });

    it('should render the error banner', () => {
        const {container} = render(
            <Banner appearance="error">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner--error')).toBeTruthy();
    });

    it('should render the caution banner', () => {
        const {container} = render(
            <Banner appearance="caution">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner--caution')).toBeTruthy();
    });

    it('should render the qa hook if an id is specified', () => {
        const {container} = render(
            <Banner appearance="caution" id="warning-campaign">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.qa-banner--warning-campaign')).toBeTruthy();
    });

    it('should not render the icon', () => {
        const {container} = render(
            <Banner appearance="caution" hasIcon={false}>
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner__icon')).toBeFalsy();
    });

    it('should render the simple banner', () => {
        const {container} = render(
            <Banner appearance="info" type="simple">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(container.querySelector('.cmds-banner--simple')).toBeTruthy();
    });
});
