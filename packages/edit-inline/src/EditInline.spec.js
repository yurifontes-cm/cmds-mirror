import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import {EditInline} from './EditInline';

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
});
