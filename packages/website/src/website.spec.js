import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Router} from 'react-router-dom';
import {createMemoryHistory} from 'history';
import {BrowseExplorer} from './Overview/BrowseComponents/BrowseExplorer';
import {SearchVariables} from './Foundation/Variables/SearchVariables';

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

// component status

// colour

// variable search

// component example: button, preview loads, examples loads, component api loads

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
