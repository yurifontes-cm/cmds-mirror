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

    // it('should render with correct heading text', () => {
    //     const wrapper = mount(
    //         <Banner heading="Your card has been saved">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(wrapper.find('.cmds-banner__heading').text()).toEqual('Your card has been saved');
    // });

    // it('should render its children correctly', () => {
    //     const wrapper = mount(
    //         <Banner appearance="info">
    //             <p className="qa-test-children">Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(wrapper.find('.qa-test-children').length).toEqual(1);
    // });

    // it('should render the info banner', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="info">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.cmds-banner--info').length).toEqual(1);
    // });

    // it('should render the success banner', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="success">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.cmds-banner--success').length).toEqual(1);
    // });

    // it('should render the error banner', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="error">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.cmds-banner--error').length).toEqual(1);
    // });

    // it('should render the caution banner', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="caution">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.cmds-banner--caution').length).toEqual(1);
    // });

    // it('should render the qa hook if an id is specified', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="caution" id="warning-campaign">
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.qa-banner--warning-campaign').length).toEqual(1);
    // });

    // it('should not render the icon', () => {
    //     const bannerInfo = mount(
    //         <Banner appearance="caution" hasIcon={false}>
    //             <p>Campaign Monitor</p>
    //         </Banner>
    //     );

    //     expect(bannerInfo.find('.cmds-banner__icon').length).toEqual(0);
    // });
});
