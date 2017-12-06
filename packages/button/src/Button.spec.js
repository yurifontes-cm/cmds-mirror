import React from 'react';
import Enzyme, {
    mount,
    shallow
} from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
Enzyme.configure({ adapter: new Adapter() });

import {Button} from './Button';
import {AddIcon} from '@cmds/icon';

const className = '.cmds-button';

describe('Button component', () => {
    it('should render `cmds-button--primary` class', () => {
        const wrapper = shallow(
            <Button>Button</Button>
        );

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render `cmds-button--secondary` class', () => {
        const wrapper = shallow(
            <Button appearance="secondary">Button</Button>
        );

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render `cmds-button--danger` class', () => {
        const wrapper = shallow(
            <Button appearance="danger">Button</Button>
        );

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render `cmds-button--none` class', () => {
        const wrapper = shallow(
            <Button appearance="none">Button</Button>
        );

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render `disabled` attribute when a `<button>` element', () => {
        const wrapper = shallow(
            <Button isDisabled={true}>Button</Button>
        );

        expect(wrapper.prop('disabled')).toMatchSnapshot();
    });

    it('should render `href` attribute when a `<button>` element', () => {
        const wrapper = shallow(
            <Button href="http://campaignmonitor.com">Button</Button>
        );

        expect(wrapper.prop('href')).toMatchSnapshot();
    });

    it('should render `target` attribute and `href` must be provided', () => {
        const wrapper = shallow(
            <Button href="http://campaignmonitor.com"
                    target="_blank">
                Hello Button
            </Button>
        );

        const {href, target} = wrapper.props();

        expect({href, target}).toMatchSnapshot();
    });

    it('should render `disabled` attribute but no `href` attribute', () => {
        const wrapper = shallow(
            <Button href="http://campaignmonitor.com"
                    isDisabled={true}>
                Hello Button
            </Button>
        );

        const {href, className} = wrapper.props();

        expect({href, className}).toMatchSnapshot();
    });

    it('should render additional classes', () => {
        const wrapper = shallow(
            <Button appearance="danger" className="qa-button-hook myclass">
                Hello Button
            </Button>
        );

        expect(wrapper.prop('className')).toMatchSnapshot();
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button>
                Hello Button
                <AddIcon />
            </Button>
        );

        expect(wrapper.contains(<AddIcon />)).toMatchSnapshot();
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button>
                <AddIcon />
                Hello Button
            </Button>
        );

        expect(wrapper.contains(<AddIcon />)).toMatchSnapshot();
    });

    it('should render children when passed in', () => {
        const wrapper = shallow(
            <Button appearance="danger" isIconOnly="true" iconTitle="Add icon">
                <AddIcon />
            </Button>
        );

        const {isIconOnly, iconTitle, className} = wrapper.props();

        expect({isIconOnly, iconTitle, className}).toMatchSnapshot();
    });

    it('should render link class', () => {
        const wrapper = shallow(
            <Button appearance="link">
                Hello Button
            </Button>
        );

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
