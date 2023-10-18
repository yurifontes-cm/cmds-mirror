import {render, fireEvent} from '@testing-library/react';
import {prettyDOM} from '@testing-library/dom';
import userEvent from '@testing-library/user-event'
import React, {useEffect, useState} from 'react';
import {EditInline} from './EditInline';

describe('EditInline', () => {
    it('should render', () => {
        const {container} = render(<EditInline
            ariaLabel="Name your campaign"
            buttonText="Rename"
            id="default"
            value={'bob'} />);

        expect(container).toMatchSnapshot();
    });

});
