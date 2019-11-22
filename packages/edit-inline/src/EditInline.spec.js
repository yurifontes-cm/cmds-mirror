import {mount, shallow, render} from 'enzyme';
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

    it('should have the correct qa hook', () => {
        const wrapper = render(<EditInline editButtonText="Rename"
            id="default"
            isEditable={false}
            textValue={'bob'} />);

            expect(wrapper.find('.qa-edit-inline-button-default').length).toEqual(1);
    })


});
