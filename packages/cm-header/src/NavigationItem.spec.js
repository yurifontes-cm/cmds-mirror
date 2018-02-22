import React from 'react';
import {shallow} from 'enzyme';
import {NavigationItem} from './NavigationItem';

describe('NavigationItem', () => {
    it('should render correctly', () => {
        const testComponent = shallow(<NavigationItem active={false} link="#" name="Bob" />);
    });

    it('should correctly display its active state', () => {
        const testComponent = shallow(<NavigationItem active={true} link="#" name="Bob" />);
    });

    it('should render its qahook', () => {
        const testComponent = shallow(<NavigationItem qaHook="bob" active={true} link="#" name="Bob" />);
    });
});

