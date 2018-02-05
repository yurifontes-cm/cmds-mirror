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
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip id="default-tip">
                <strong>The Maine</strong>
                <div>Hey I’m just a little tooltip! 👋</div>
            </Tooltip>
        </div>
    ))
    .add('inline text', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>
                Hover over <Tooltip id="inline-tip" inline={true}>
                    <strong>this text here</strong>
                    <div>Hey I’m just a little tooltip! 👋</div>
                </Tooltip> please
            </h2>
        </div>
    ))
    .add('always visible', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <Tooltip
                cssControlled={false}
                id="visible-tip"
                isActive={true}
            >
                <p>The Maine</p>
                <div>Lovely Little Lonely</div>
            </Tooltip>
        </div>
    ))
    .add('always hidden', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <Tooltip
                cssControlled={false}
                id="hidden-tip"
                isActive={false}
            >
                <p>There is no tooltip here.</p>
                <div>You should not see me, otherwise something is wrong.</div>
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
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip id="bottom-center-tip">
                <p><strong>Hover over me</strong></p>
                <div>Good morning hello! 😸</div>
            </Tooltip>
        </div>
    ))
    .add('bottom-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="bottom-left-tip"
                position="bottom-left"
            >
                <p><strong>Hover over me</strong></p>
                Woah, can you see me? 😅
            </Tooltip>
        </div>
    ))
    .add('bottom-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="bottom-right-tip"
                position="bottom-right"
            >
                <p><strong>Hover over me</strong></p>
                IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘
            </Tooltip>
        </div>
    ))
    .add('left-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="left-middle-tip"
                position="left-middle"
            >
                <p><strong>Hover over me</strong></p>
                Do you remember? 💭
            </Tooltip>
        </div>
    ))
    .add('right-middle', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="right-middle-tip"
                position="right-middle"
            >
                <p><strong>Hover over me</strong></p>
                Happy new year 🎉
            </Tooltip>
        </div>
    ))
    .add('top-center', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-center-tip"
                position="top-center"
            >
                <p><strong>Hover over me</strong></p>
                You are the dancing queen / king 👑
            </Tooltip>
        </div>
    ))
    .add('top-left', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-left-tip"
                position="top-left"
            >
                <p><strong>Hover over me</strong></p>
                wake me up before you go-go 🌞
            </Tooltip>
        </div>
    ))
    .add('top-right', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="top-right-tip"
                position="top-right"
            >
                <p><strong>Hover over me</strong></p>
                here comes the sun dudududu ⛅️
            </Tooltip>
        </div>
    ));


storiesOf('text amount', module)
    .add('one string', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip id="one-line-tip">
                <p><strong>Hover over me</strong></p>
                Good morning hello! 😸
            </Tooltip>
        </div>
    ))
    .add('two paragraphs', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip id="multi-line-tip">
                <p><strong>Hover over me</strong></p>
                <div>
                    <p>Good morning hello! 😸</p>
                    <p>Good evening goodbye! 😽</p>
                </div>
            </Tooltip>
        </div>
    ));


storiesOf('width specified', module)
    .add('50 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="small-tip"
                width="50"
            >
                <p><strong>Hover over me</strong></p>
                Hi. 😸
            </Tooltip>
        </div>
    ))
    .add('400 pixels', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="large-tip"
                width="400"
            >
                <p><strong>Hover over me</strong></p>
                <div>
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with huge old trees in it.</p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </div>
            </Tooltip>
        </div>
    ))
    .add('just being an idiot', () => (
        <div
            style={
                {
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '5rem 10rem',
                    padding: '1rem',
                    width: '350px',
                }
            }
        >
            <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
            <Tooltip
                id="massive-tip"
                position="bottom-left"
                width="1000"
            >
                <p><strong>Hover over me</strong></p>
                <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
            </Tooltip>
        </div>
    ));
