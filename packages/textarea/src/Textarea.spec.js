import {mount, shallow} from 'enzyme';
import React from 'react';
import {Textarea} from './Textarea';

describe('Textarea', () => {
    it('should render correct qa hook', () => {
        const wrapper = mount(<Textarea id="testymctest" isInvalid={true} label="Standard textarea" />);

        expect(wrapper.find('.qa-textarea-testymctest').length).toEqual(1);
    });

    it('should render the error block position', () => {
        const wrapper = mount(
            <Textarea
                errorBlock={false}
                errorMessage="shiiit"
                id="textarea"
                isInvalid={true}
                label="Standard textarea"
            />
        );

        expect(wrapper.find('.cmds-form-hint--no-block').length).toEqual(1);
    });

    it('should render showRequiredStar if it is required', () => {
        const allConditions = mount(
            <Textarea
                errorMessage="shiiit"
                id="textarea"
                label="Standard textarea"
                required={true}
                showRequiredStar={true}
            />
        );

        const someConditions = mount(
            <Textarea
                errorMessage="shiiit"
                id="textarea"
                label="Standard textarea"
                required={false}
                showRequiredStar={true}
            />
        );

        expect(allConditions.find('.cmds-textarea-help-text--error').text()).toEqual('*');
        expect(someConditions.find('.cmds-textarea-help-text--error').length).toEqual(0);
    });

    it('should render focused', () => {
        const wrapper = shallow(
            <Textarea id="focus" isFocused={true} label="Standard with focus" placeholder="Placeholder text" />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a placeholder', () => {
        const wrapper = shallow(
            <Textarea id="placeholder" label="Standard with placeholder" placeholder="Placeholder text" />
        );

        expect(wrapper).toMatchSnapshot();
    });

    // TODO: it probably should only accept a text node to prevent errors

    it('should render with pre-filled text', () => {
        const wrapper = shallow(
            <Textarea id="pre-filled" label="Standard with pre-filled text">
                Hello!
            </Textarea>
        );

        expect(wrapper.find('.cmds-textarea').text()).toEqual('Hello!');
    });

    it('should render with a placeholder and pre-filled text', () => {
        const wrapper = shallow(
            <Textarea
                id="placeholder-pre-filled"
                label="Standard with placeholder and pre-filled text"
                placeholder="Fill me out!">
                Hello!
            </Textarea>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with a description', () => {
        const wrapper = mount(
            <Textarea description="Type something in the textarea" id="description" label="Standard with description" />
        );

        expect(wrapper.find('.cmds-form-hint').text()).toEqual('Type something in the textarea');
    });

    it('should render with a hidden label', () => {
        const wrapper = shallow(<Textarea hideLabel={true} id="hidden-label" label="Standard with hidden label" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render with an error if it is invalid', () => {
        const wrapper = mount(
            <Textarea errorMessage="Oh dear" id="error-message" isInvalid={true} label="Standard with error" />
        );

        expect(wrapper.find('.cmds-textarea.is-invalid').length).toEqual(1);

        expect(wrapper.find('.cmds-form-hint').text()).toEqual('Oh dear');
    });

    it('should render disabled', () => {
        const wrapper = shallow(<Textarea disabled={true} id="disabled" label="Standard disabled textarea" />);

        expect(wrapper.find('textarea[disabled]').length).toEqual(1);
    });

    it('should render the counter', () => {
        const wrapper = mount(
            <Textarea
                id="textarea-standard"
                label="Eat food"
                isCounterVisible={true}
                maxLength={500}>{`Bacon ipsum dolor amet leberkas landjaeger pastrami chuck pork tri-tip.

Pork chicken boudin, pancetta swine pastrami doner pork belly salami ground round flank. Filet mignon bresaola brisket, cow drumstick strip steak jerky.`}</Textarea>
        );

        expect(wrapper.find('.cmds-textarea__counter').length).toEqual(1);
    });
});
