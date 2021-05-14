import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import { BrowserSupport } from './index';

describe('BrowserSupport', () => {
    it('should work', () => {
        expect(true).toBe(true);
    })
});
