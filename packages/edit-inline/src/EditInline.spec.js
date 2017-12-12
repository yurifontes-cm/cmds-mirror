import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {EditInline, getButtonText, getInputText} from './EditInline';

describe('EditInline', () => {
    it('should work', () => {
        const wrapper = mount(
            <EditInline editableText="My new Segment"
                editableTextTitle="Edit"
                onSave={() => {}}
                showSaveButton={true}
                textValue="Save"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should set the textValue and editableText title', () => {
        const wrapper = mount(
            <EditInline editableText="My new Segment"
                editableTextTitle="Yep"
                onSave={() => {}}
                showSaveButton={true}
                textValue="Hokay"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should hide the save button', () => {
        const wrapper = mount(
            <EditInline editableText="My new Segment"
                editableTextTitle="Yep"
                onSave={() => {}}
                showSaveButton={false}
                textValue="Hokay"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should set the min width', () => {
        const wrapper = mount(
            <EditInline
                editableText="My new Segment"
                editableTextTitle="Yep"
                minWidth={'30px'}
                onSave={() => {}}
                showSaveButton={false}
                textValue="Hokay"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should get button text correctly', () => {
        expect(getButtonText(false)).toEqual('Save');
        expect(getButtonText(true)).toEqual('Saving…');
    });

    it('should get the input correctly', () => {
        expect(getInputText(null, 'hello')).toEqual('hello');
        expect(getInputText('bye', 'hello')).toEqual('bye');
    });
});
