import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Router} from 'react-router-dom';
import {createMemoryHistory} from 'history';
import {BrowseExplorer} from './Overview/BrowseComponents/BrowseExplorer';
// import {SearchVariables} from './Foundation/Variables/SearchVariables';
import Content from './ComponentExamples/Content/Content';

describe('Browse explorer', () => {
    it('should be able to run Browse explorer', () => {
        const history = createMemoryHistory();

        global.CSS.supports = () => true;

        const {container, debug} = render(
            <Router history={history}>
                <BrowseExplorer />
            </Router>
        );

        expect(container).toBeTruthy();

        const heading = container.querySelector('.doc-h1');
        // check if the page is loading
        expect(heading.textContent).toBe('Browse components');

        const thumbs = container.querySelectorAll('.qa-component-thumb');

        // verify that all of the thumbnails are loading. This will break whenever we add a thumb. That's okay
        expect(thumbs.length).toEqual(38);
    });
});

it('Component documentation', () => {
    const history = createMemoryHistory();

    global.CSS.supports = () => true;

    const mockData = {
        match: {
            isExact: true,
            path: '/button/:topic?',
            url: '/button',
            params: {
                topic: undefined,
            },
        },
        folderName: '/button',
        imports: '',
        childComponents: [],
        version: '1.0.0',
        status: 'Stable',
        name: 'Button',
        shortdesc: 'The main button that is used as Call to Actions (CTAs) or form submit buttons.',
        props: 'big object',
        description: 'a button component',
        changelog: true,
        changelogData: '#',
        qaHook: 'qa-somethingsomething',
        variablesData: [],
    };

    const {container, debug} = render(
        <Router history={history}>
            <Content {...mockData} data={mockData} match={mockData.match} />
        </Router>
    );

    debug();

    const previewPane = container.querySelector('.doc-component-preview');

    expect(container).toBeTruthy();

    expect(previewPane).toBeTruthy();

    expect(container.textContent).toContain('Usage');
    expect(container.textContent).toContain('Specs');
    expect(container.textContent).toContain('Examples');
    expect(container.textContent).toContain('Component API');
});

// component status

// colour

// variable search

// component example: button, preview loads, examples loads, component api loads
// src/ComponentExamples/Content/Content.tsx

// describe('Variable search', () => {
//     it('should load the variable search correctly', () => {
//         const history = createMemoryHistory();

//         global.CSS.supports = () => true;

//         const {container, debug} = render(
//             <Router history={history}>
//                 <SearchVariables />
//             </Router>
//         );

//         expect(container).toBeTruthy();
//     });
// });
