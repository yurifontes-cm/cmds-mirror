import React from 'react';
import { CardLayout } from './index';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

describe('CardLayout', () => {

    it('should apply cmds-l-card-layout--selectable class', () => {
        const {container} = render(
            <CardLayout isSelectable={true} />
        );

        expect(container.querySelector('.cmds-l-card-layout--selectable')).toBeTruthy();
    });

});
