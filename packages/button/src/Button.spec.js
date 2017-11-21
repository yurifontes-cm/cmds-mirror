import expect from 'expect';
import {
    mount,
    shallow
} from 'enzyme';
import React from 'react';
import {Button} from './../';
import {
    ICONS,
    STATE_HOOKS
} from './../../../constants';
import {
    ASSERTIONS,
    STRINGS
} from './../../../constants/test';

const {buttonText} = STRINGS;
const className = '.c-button';

describe('Button component', () => {
    it(ASSERTIONS.render, () => {
        const wrapper = shallow(
            <Button text={buttonText} />
        );

        expect(wrapper.find(className).length).toEqual(1);
    });

    it('should render arrow icon', () => {
        const wrapper = mount(
            <Button
                hasArrowIcon={true}
                text={buttonText}
            />
        );

        expect(wrapper.find('svg').length).toEqual(1);
        expect(wrapper.find('svg').find('use').props().xlinkHref).toBe(`#${ICONS.arrowLineRight}`);
    });

    it('should render `disabled` attribute when a `<button>` element', () => {
        const wrapper = shallow(
            <Button
                disabled={true}
                text={buttonText}
            />
        );

        expect(wrapper.find(`${className}[disabled]`).length).toEqual(1);
    });

    it('should render `is-disabled` class and no `disabled` attribute when button is a link', () => {
        const wrapper = shallow(
            <Button
                disabled={true}
                text={buttonText}
                url="http://someurl.com"
            />
        );

        expect(wrapper.find(`${className}[disabled="false"]`).length).toEqual(0);
        expect(wrapper.find(`${className}.${STATE_HOOKS.isDisabled}`).length).toEqual(1);
    });

    it('should not focus a disabled button link', () => {
        const wrapper = shallow(
            <Button
                disabled={true}
                text={buttonText}
                url="http://someurl.com"
            />
        );

        expect(wrapper.find(`${className}[tabIndex="-1"]`).length).toEqual(1);
    });

    it(`${ASSERTIONS.modifierClass} \`danger\``, () => {
        const wrapper = shallow(
            <Button
                isDanger={true}
                text={buttonText}
            />
        );

        expect(wrapper.find(`${className}--danger`).length).toEqual(1);
    });

    it(`${ASSERTIONS.modifierClass} \`secondary\``, () => {
        const wrapper = shallow(
            <Button
                isSecondary={true}
                text={buttonText}
            />
        );

        expect(wrapper.find(`${className}--secondary`).length).toEqual(1);
    });

    it(ASSERTIONS.qaHook, () => {
        const wrapper = shallow(
            <Button
                qaHook="qahook"
                text={buttonText}
            />
        );

        expect(wrapper.find('.qa-button-qahook').length).toEqual(1);
    });

    it(ASSERTIONS.buttonText, () => {
        const wrapper = shallow(
            <Button text={buttonText} />
        );

        expect(wrapper.find(className).text()).toEqual(buttonText);
    });

    it('should render as a link', () => {
        const wrapper = shallow(
            <Button
                text={buttonText}
                url="http://someurl.com"
            />
        );

        expect(wrapper.find('a[href]').length).toEqual(1);
        expect(wrapper.find('button').length).toEqual(0);
    });
});
