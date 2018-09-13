import React from 'react';
import {mount, shallow} from 'enzyme';

import {Button} from './Button';
import {AddIcon} from '@cmds/icon';

/** TESTS
 * it should accept children
 * it should accept size small
 * it should accept size large
 * it should accept icon only
 * it should render a link if it has an href
 * it should have a qa hook based on its id
 * it should render disabled
 *
 *
 */

describe('Button component', () => {
    it('should render', () => {
        const wrapper = shallow(<Button>Button</Button>);

        expect(wrapper.find('.cmds-button').length).toEqual(1);
    });

    it('should render its defaults', () => {
        const wrapper = shallow(<Button>Button</Button>);

        const wrapperLink = shallow(<Button href="#">Button link</Button>);

        expect(wrapper.find('.cmds-button--primary').length).toEqual(1);
        expect(wrapperLink.find('.is-disabled').length).toEqual(0);
        expect(wrapper.find('.cmds-button--icon-only').length).toEqual(0);
    });

    it('should only render appearance types we have predefined', () => {
        const wrapper = shallow(<Button appearance="clown">Button</Button>);

        expect(wrapper.find('.cmds-button--clown').length).toEqual(0);
    });

    it('should render `cmds-button--primary` class', () => {
        const wrapper = shallow(<Button appearance="primary">Button</Button>);

        expect(wrapper.find('.cmds-button--primary').length).toEqual(1);
    });

    it('should render `cmds-button--secondary` class', () => {
        const wrapper = shallow(<Button appearance="secondary">Button</Button>);

        expect(wrapper.find('.cmds-button--secondary').length).toEqual(1);
    });

    it('should render `cmds-button--danger` class', () => {
        const wrapper = shallow(<Button appearance="danger">Button</Button>);

        expect(wrapper.find('.cmds-button--danger').length).toEqual(1);
    });

    it('should accept the link appearance', () => {
        const wrapper = shallow(<Button appearance="link">Button</Button>);

        expect(wrapper.find('.cmds-button--link').length).toEqual(1);
    });

    it('should accept the link-secondary appearance', () => {
        const wrapper = shallow(<Button appearance="link-secondary">Button</Button>);

        expect(wrapper.find('.cmds-button--link-secondary').length).toEqual(1);
    });

    it('should render `cmds-button--none` class', () => {
        const wrapper = shallow(<Button appearance="none">Button</Button>);

        expect(wrapper.find('.cmds-button--none').length).toEqual(1);
    });

    it('should render `disabled` attribute when a `<button>` element', () => {
        const wrapper = shallow(<Button isDisabled={true}>Button</Button>);

        expect(wrapper.find('button[disabled]').length).toEqual(1);
    });

    it('should render `href` attribute when a `<button>` element', () => {
        const wrapper = shallow(<Button href="http://campaignmonitor.com">Button</Button>);

        expect(wrapper.prop('href')).toEqual('http://campaignmonitor.com');
    });

    it('should render `target` attribute and `href` must be provided', () => {
        const wrapper = shallow(
            <Button href="http://campaignmonitor.com"
                target="_blank">
                Hello Button
            </Button>
        );

        expect(wrapper.prop('href')).toEqual('http://campaignmonitor.com');
        expect(wrapper.prop('target')).toEqual('_blank');
    });

    it('should render `disabled` attribute but no `href` attribute', () => {
        const wrapper = shallow(
            <Button href="http://campaignmonitor.com"
                isDisabled={true}>
                Hello Button
            </Button>
        );

        expect(wrapper.find('.is-disabled').length).toEqual(1);
    });

    it('should apply the qa hook', () => {
        const wrapper = shallow(
            <Button appearance="danger"
                id="testymctest"
                className="qa-button-hook myclass">
                Hello Button
            </Button>
        );

        expect(wrapper.find('.qa-button-testymctest').length).toEqual(1);
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button>
                Hello Button
                <AddIcon />
            </Button>
        );

        expect(wrapper.contains(<AddIcon />)).toEqual(true);
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button>
                <AddIcon />
                Hello Button
            </Button>
        );

        expect(wrapper.contains(<AddIcon />)).toEqual(true);
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button appearance="danger"
                iconTitle="Add icon"
                isIconOnly={true}>
                <AddIcon />
            </Button>
        );

        const {isIconOnly, iconTitle, className} = wrapper.props();

        expect({isIconOnly, iconTitle, className}).toMatchSnapshot();
    });

    it('should render link class', () => {
        const wrapper = shallow(<Button appearance="link">Hello Button</Button>);

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render link class and `disabled` attribut', () => {
        const wrapper = shallow(
            <Button appearance="link"
                isDisabled={true}>
                Hello Button
            </Button>
        );

        const {disabled, className} = wrapper.props();

        expect({disabled, className}).toMatchSnapshot();
    });
});
