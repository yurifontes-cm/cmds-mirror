import React from 'react';
import {mount} from 'enzyme';
import {AgencyAdditionalNavigation} from './AgencyAdditionalNavigation';

describe('AgencyAdditionalNavigation', () => {
    it('should render correctly', () => {
        const testComponent = mount(<AgencyAdditionalNavigation clientId="123" />);

        expect(testComponent).toMatchSnapshot();
    });
});
