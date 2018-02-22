import {mount, shallow} from 'enzyme';
import React from 'react';
import {jsdom} from 'jsdom';

describe('CSS Global', () => {
    it('should be true', () => {

        // to allow jest to do this with stylesheets
        // we may need to use jsdom
        // at the moment this is pretty hard to do
        expect(true).toBe(true);
    });
});
