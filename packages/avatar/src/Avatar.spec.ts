import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Avatar} from './';

describe('Avatar', () => {
    it('should render correctly with Gravatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                hasValidAvatarUrl={true}
            />
        );

        const gravatar = container.querySelector('.cmds-avatar__gravatar');

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeFalsy();
        expect(container.querySelector('.cmds-avatar--is-gravatar-active')).toBeTruthy();
        expect(gravatar).toBeTruthy();
        expect(gravatar.getAttribute('src')).toContain('https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70');
    });

    it('should render with the correct qa hook', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
            />
        );

        expect(container.querySelector('.qa-avatar-example')).toBeTruthy();
    });

    it('should render active state by default', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                hasValidAvatarUrl={true}
            />
        );

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeFalsy();
    });

    it('should render inactive state', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar--is-inactive')).toBeTruthy();
    });

    it('should render correct size', () => {
        const {container} = render(
            <Avatar
                size="small"
                id="example"
                name="Peking Duk"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar--size-small')).toBeTruthy();
    });

    it('should render initials if there is no avatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                name="Peking Duk"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeFalsy();
        expect(container.querySelector('.cmds-avatar').textContent).toContain('PD');
        expect(container.querySelector('.cmds-avatar__gravatar')).toBeFalsy();
    });

    it('should render user icon if there is no name or avatar', () => {
        const {container} = render(
            <Avatar
                id="example"
                isActive={false}
            />
        );

        expect(container.querySelector('.cmds-avatar .cmds-icon')).toBeTruthy();
        expect(container.querySelector('.cmds-avatar').textContent).toBeFalsy();
        expect(container.querySelector('.cmds-avatar__gravatar')).toBeFalsy();
    });
});

describe('Avatar initial utils', () => {

});