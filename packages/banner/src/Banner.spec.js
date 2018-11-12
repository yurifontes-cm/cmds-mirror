import {mount} from 'enzyme';
import React from 'react';
import {Banner} from './Banner';

describe('Banner', () => {
    it('should render', () => {
        const wrapper = mount(
            <Banner>
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render its children correctly', () => {
        const wrapper = mount(
            <Banner appearance="info">
                <p className="qa-test-children">Campaign Monitor</p>
            </Banner>
        );

        expect(wrapper.find('.qa-test-children').length).toEqual(1);
    });

    it('should render the info banner', () => {
        const bannerInfo = mount(
            <Banner appearance="info">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(bannerInfo.find('.cmds-banner--info').length).toEqual(1);
    });

    it('should render the success banner', () => {
        const bannerInfo = mount(
            <Banner appearance="success">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(bannerInfo.find('.cmds-banner--success').length).toEqual(1);
    });

    it('should render the error banner', () => {
        const bannerInfo = mount(
            <Banner appearance="error">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(bannerInfo.find('.cmds-banner--error').length).toEqual(1);
    });

    it('should render the caution banner', () => {
        const bannerInfo = mount(
            <Banner appearance="caution">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(bannerInfo.find('.cmds-banner--caution').length).toEqual(1);
    });


    it('should not render a type we have not defined', () => {
        const bannerInfo = mount(
            <Banner appearance="bob">
                <p>Campaign Monitor</p>
            </Banner>
        );

        expect(bannerInfo.find('.cmds-banner--bob').length).toEqual(0);
    });

});
