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


});
