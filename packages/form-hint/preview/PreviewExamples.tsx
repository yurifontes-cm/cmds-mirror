import React, {Component} from 'react';
import {FormHint} from '../src';
import {Button} from '@cmds/button';

const examples = [
    {
        name: 'Default',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="wat" description="this would be under an input" />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'Default with button link',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="wat" description={
                    <React.Fragment>
                        An effective subject line will boost your open rates.{' '}
                        <Button appearance="link-secondary" onClick={() => {console.log('hello')}}>View latest</Button>
                    </React.Fragment>
                } />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'Default with regular link',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="wat" description={
                    <React.Fragment>
                        Control the preview text that appears in most inboxes. <a href="#">Learn more</a>
                    </React.Fragment>
                } />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'Invalid with error',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="huh" errorMessage="noooo" isInvalid={true} />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'No block spacing',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="block" block={false} errorMessage="noooo" isInvalid={true} />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'Dark mode default',
        category: 'Dark mode',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint id="wat" description="this would be under an input" theme="dark" />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'With regular link',
        category: 'Dark mode',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint theme="dark" id="wat" description={
                    <React.Fragment>
                        Control the preview text that appears in most inboxes. <a href="#">Learn more</a>
                    </React.Fragment>
                } />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
    {
        name: 'Invalid with error',
        category: 'Dark mode',
        component: () => (
            <div>
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
                <FormHint theme="dark" id="huh" errorMessage="noooo" isInvalid={true} />
                <div style={{padding: '1rem', backgroundColor: '#666'}} />
            </div>
        )
    },
];

export {examples};
