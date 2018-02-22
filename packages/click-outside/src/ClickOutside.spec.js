import {mount, shallow} from 'enzyme';
import React from 'react';
import {ClickOutside} from './ClickOutside';

describe('ClickOutside', () => {
    it('should render correctly', () => {
        const testComponent = mount(<ClickOutside>
            <div id="bob">I have content</div>
        </ClickOutside>)
    });
});
