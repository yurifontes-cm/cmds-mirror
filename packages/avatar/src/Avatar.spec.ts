import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Avatar} from './';

describe('Avatar', () => {
    it('should render with the correct qa hook', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70`"
            />
        );

        expect(container.querySelector('.qa-avatar-example')).toBeTruthy();
    });
});