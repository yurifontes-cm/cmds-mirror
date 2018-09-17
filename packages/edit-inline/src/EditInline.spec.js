import {mount, shallow} from 'enzyme';
import React, {Component} from 'react';
import {EditInline} from './EditInline';

describe('EditInline', () => {
    it('should render', () => {
        const wrapper = mount(<EditInline editButtonText="Rename"
            id="default"
            isEditable={false}
            textValue={'bob'} />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should fire the onChange', () => {
        const testFn = jest.fn();

        const wrapper = mount(<EditInline editButtonText="Rename"
            id="change"
            isEditable={true}
            onChange={testFn}
            textValue={'bob'} />);

        wrapper.find('.qa-input-editable-change').simulate('change', {value: 'hokay'});
        expect(testFn).toHaveBeenCalled();
    });

    it('should fire the onEnterEditable event', () => {
        const testFn = jest.fn();
        const wrapper = mount(
            <EditInline editButtonText="Rename"
                id="clicker"
                isEditable={false}
                onEnterEditable={testFn}
                textValue={'bob'} />
        );

        expect(wrapper.find('.qa-edit-inline-button-clicker').simulate('click'));
        expect(testFn).toHaveBeenCalled();
    });

    it('should fire the onCancelEditable event', () => {

        const testFn = jest.fn();
        const wrapper = mount(
            <div>
                <button className="qa-outside">Outside</button>
                <EditInline editButtonText="Rename"
                    id="clicker"
                    isEditable={true}
                    onCancelEditable={testFn}
                    textValue={'bob'} />
            </div>
        );

        wrapper.find('.cmds-edit-inline__pseudo-fieldset').simulate('keydown', {key: 'Escape'});
        expect(testFn).toHaveBeenCalled();
    });

    it('should extend props on the input', () => {
        const wrapper = mount(<EditInline editButtonText="Rename"
            id="extended"
            isEditable={true}
            maxLength={50}
            textValue={'bob'} />);

        expect(wrapper.find('.qa-input-editable-extended').props().maxLength).toEqual(50);
    });

    it('should accept children', () => {
        const wrapper = mount(
            <EditInline editButtonText="Rename"
                id="extended"
                isEditable={true}
                maxLength={50}
                textValue={'bob'}>
                <div className="qa-child-test">Wat</div>
            </EditInline>
        );

        expect(wrapper.find('.qa-child-test').length).toEqual(1);
    });

    it('should reflect its invalid state', () => {
        const wrapper = mount(
            <EditInline editButtonText="Rename"
                id="invalid"
                isEditable={true}
                isInvalid={true}
                maxLength={50}
                textValue={'bob'} />
        );

        expect(wrapper.find('input.is-invalid').length).toEqual(1);
    });

    it('should have an extensible className', () => {
        const wrapper = shallow(
            <EditInline className="so-editable"
                editButtonText="Rename"
                id="classy"
                isEditable={false}
                textValue={'bob'} />
        );

        expect(wrapper.find('.so-editable').length).toEqual(1);
    });

    it('should have a qa hook on the input, based on the id', () => {
        const wrapper = shallow(<EditInline editButtonText="Rename"
            id="quality"
            isEditable={true}
            textValue={'bob'} />);

        expect(wrapper.find('.qa-input-editable-quality').length).toEqual(1);
    });

    it('should only accept types we have predefined', () => {
        const wrapper = shallow(<EditInline editButtonText="Rename"
            id="typetest"
            isEditable={true}
            textValue={'bob'}
            type="number" />);

        expect(wrapper.find('input[type="number"]').length).toEqual(0);
        expect(wrapper.find('input[type="text"]').length).toEqual(1);
    });
});
