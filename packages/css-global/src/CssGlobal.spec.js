import {mount, shallow} from 'enzyme';
import React from 'react';

describe('CSS Global', () => {
    it('should correctly apply large inner spacing', () => {
        const wrapper = mount(<div className="cmds-spacing--inner-x-large">Yep</div>);

        expect(wrapper).toMatchSnapshot();
    });
});
