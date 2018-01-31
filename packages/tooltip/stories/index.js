import React from 'react';

import {storiesOf} from '@storybook/react';

import {Tooltip} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Tooltip', module)
    .add('default (CSS controlled)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>The Maine</strong></p>
                <Tooltip>Hey I’m just a little tooltip! 👋</Tooltip>
            </div>
        </div>
    ))
    .add('inline text', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>
                Hover over <div className="cmds-tooltip-wrapper">
                    <strong>this text here</strong>
                    <Tooltip>Hey I’m just a little tooltip! 👋</Tooltip>
                </div> please
            </h2>
        </div>
    ))
    .add('always visible', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <div className="cmds-tooltip-wrapper">
                <p>The Maine</p>
                <Tooltip
                    cssControlled={false}
                    isActive={true}
                >
                    Lovely Little Lonely
                </Tooltip>
            </div>
        </div>
    ))
    .add('always hidden', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <p>There is no tooltip here.</p>
            <Tooltip
                cssControlled={false}
                isActive={false}
            >
                You should not see me, otherwise something is wrong.
            </Tooltip>
        </div>
    ));

storiesOf('tooltip positions', module)
    .add('default (bottom-center)', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('bottom-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="bottom-left">Woah, can you see me? 😅</Tooltip>
            </div>
        </div>
    ))
    .add('bottom-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="bottom-right">IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</Tooltip>
            </div>
        </div>
    ))
    .add('left-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="left-middle">Do you remember? 💭</Tooltip>
            </div>
        </div>
    ))
    .add('right-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="right-middle">Happy new year 🎉</Tooltip>
            </div>
        </div>
    ))
    .add('top-center', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '6rem 2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-center">You are the dancing queen / king 👑</Tooltip>
            </div>
        </div>
    ))
    .add('top-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '6rem 2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-left">wake me up before you go-go 🌞</Tooltip>
            </div>
        </div>
    ))
    .add('top-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '6rem 2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip position="top-right">here comes the sun dudududu ⛅️</Tooltip>
            </div>
        </div>
    ));


storiesOf('text amount', module)
    .add('one string', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>Good morning hello! 😸</Tooltip>
            </div>
        </div>
    ))
    .add('two paragraphs', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '2rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <div
                className="cmds-tooltip-wrapper"
            >
                <p><strong>Hover over me</strong></p>
                <Tooltip>
                    <p>Good morning hello! 😸</p>
                    <p>Good evening goodbye! 😽</p>
                </Tooltip>
            </div>
        </div>
    ));
