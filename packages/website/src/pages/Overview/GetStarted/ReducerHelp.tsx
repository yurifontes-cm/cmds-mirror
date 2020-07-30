import React, {useEffect, useState} from 'react';
import {CodeSample} from '../../../components/CodeSample';
import {Highlight} from '../../../components/Highlight';
import {Spacing} from '@cmds/spacing';
import tsDispatcher from './hooks-ts-dispatcher.png';

const ReducerHelp = () => {
    return (
        <React.Fragment>
            <Spacing bottom="small">
                <h3>Overview</h3>
            </Spacing>
            <p>
                useReducer helps control the state of an application. The reducer lets us manage complicated state
                objects and allows us to use the current state when updating state.
            </p>
            <p>
                The reducer can take different types of "actions", so you can create custom handling of the information
                before you apply state. This is particularly useful when you need update an array in state, such as
                removing, adding, or updating objects in that array. As you always know what the current state is, you
                aren't at risk of overwriting the previous change to the array.
            </p>
            <p></p>

            <Spacing bottom="small">
                <h3>When to use useState vs useReducer</h3>
            </Spacing>
            <p>There are two main reasons you may want to use useReducer over useState:</p>
            <ol>
                <li>
                    You have number of values that are logically grouped and often depend upon each other in some way.
                </li>
                <li>
                    You need to have current state to update the state, and that update is more than just spreading the
                    current state object.
                </li>
            </ol>

            <Spacing bottom="small">
                <h3>Details</h3>
            </Spacing>
            <p>
                When using useReduce we first we have to create our reducer. This is usually in a separate file to where
                you are going to call your reducer. This is to keep each component easier to read.
            </p>

            <p>
                Below is a typed reducer for a todos app where you can add, update, delete, and complete todos. There
                are two main parts of the file.
            </p>
            <p>First we have the types:</p>
            <Spacing bottom="medium">
                <CodeSample>{`type Todo = {
    id: string;
    description: string;
    done: boolean;
}

interface TodoState {
    todos: {[key: string]: Todo};
}

export enum TodoAction {
    Init = 'INIT',
    AddTodo = 'ADD_TODO',
    UpdateDescription = 'UPDATE_DESCRIPTION',
    DeleteTodo = 'DELETE_TODO',
    MarkAsDone = 'DONE_TODO',
}

type InitTodosAction = {
    type: TodoAction.Init;
    todos: Todo[];
};

type AddTodoAction = {
    type: TodoAction.AddTodo;
    todo: Todo;
};

type UpdateDescriptionAction = {
    type: TodoAction.UpdateDescription;
    todoId: string;
    description: string;
};

type DeleteAction = {
    type: TodoAction.DeleteTodo;
    todoId: string;
};

type MarkAsDoneAction = {
    type: TodoAction.MarkAsDone;
    todoId: string;
};

type TodoActions = InitTodosAction | AddTodoAction | UpdateDescriptionAction | DeleteAction | MarkAsDoneAction;
`}</CodeSample>
            </Spacing>

            <p>Then we have the actual reducer, which we can export to use in our functional component.</p>

            <Spacing bottom="medium">
                <CodeSample>{`export const todoReducer: Reducer<TodoState, TodoActions> = (
    state: TodoState,
    action: TodoActions
) => {
    switch (action.type) {
        case TodoActions.Init: {
            const {todos} = action;

            const todoObject = todos.reduce((acc,todo) => {}, {
                return {...acc, [todo.id]: todo};
            });

            return {
                ...state,
                todos: todoObject,
            };
        }
        case TodoActions.AddTodo: {
            const {todos} = state;
            const {todo} = action;

            return {
                ...state,
                todos: {...todos, [todo.id]: todo},
            };
        }
        case TodoActions.UpdateDescription: {
            const {todos} = state;
            const {todoId, description} = action;

            return {
                ...state,
                todos: {...todos, [todoId]: {...todos[todoId], description}},
            };
        }
        case TodoActions.DeleteTodo: {
            const {todos} = state;
            const {todoId} = action;

            const filteredTodos = todos.filter(todo => todo.id !== todoId);

            return {
                ...state,
                todos: filteredTodos,
            };
        }
        case TodoActions.MarkAsDone: {
            const {todos} = state;
            const {todoId} = action;

            return {
                ...state,
                todos: {...todos, [todoId]: {...todos[todoId], done: true}},
            };
        }
        default: {
            return state;
        }
    }
};`}</CodeSample>
            </Spacing>
            <p>
                Now this may seem like a lot of types for not very much code, but this allows the reducer to
                automatically let us know what is in the action at each stage of the switch.
            </p>
            <p>
                The union of different types with <Highlight>|</Highlight> in <Highlight>TodoActions</Highlight> will
                allow us to use the feature of typescript{' '}
                <a href="https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions">
                    Discriminating Unions
                </a>
            </p>
            <p>
                By using a common key <Highlight>type</Highlight> and having each <Highlight>type</Highlight> be
                something different for each Type then typescript will infer the right object at each stage of the
                switch. This will also help enforce typing for actions when we use the dispatcher (to be explained in a
                bit). Example of Union:{' '}
                <Highlight>{`type TodoActions = InitTodosAction | AddTodoAction | UpdateDescriptionAction | DeleteAction | MarkAsDoneAction;`}</Highlight>
            </p>

            <Spacing bottom="small">
                <h3>How to call the reducer in your code</h3>
            </Spacing>
            <p>
                You call the reducer in your code by first importing the reducer into the file. Then add the following
                line to your functional component.
            </p>
            <Spacing bottom="medium">
                <CodeSample>{`const [todos, todoDispatcher] = useReducer(todoReducer, {todos: []});`}</CodeSample>
            </Spacing>
            <p>
                When we call useReducer we need to pass in the reducer we want to access, and a initial state. What is
                returned is the state, in this case <Highlight>todos</Highlight>, and the dispatcher,{' '}
                <Highlight>todoDispatcher</Highlight>.
            </p>

            <Spacing bottom="small">
                <h3>What is dispatcher</h3>
            </Spacing>
            <p>
                The dispatcher how we call the reducer to make updates to the state. It is a function that takes an
                action. An action is an object that we defined the types of in the reducer, see{' '}
                <Highlight>TodoActions</Highlight>.
            </p>
            <Spacing bottom="medium">
                <CodeSample>{`todoDispatcher({type: TodoAction.MarkAsDone, todoId:IAmAnId});`}</CodeSample>
            </Spacing>
            <p>
                If you put the wrong data in for the <Highlight>type</Highlight> given, typescript will yell at you.
            </p>

            <Spacing bottom="medium">
                <img
                    className="c-walkthrough-image"
                    src={tsDispatcher}
                    alt="Feedback on what was created and how to include"
                />
            </Spacing>
            <Spacing bottom="small">
                <h3>Init and useEffect</h3>
            </Spacing>
            <p>
                Say most of your intial reducer state comes from one or many fetch requests when you load that
                component. To get this information into the reducer state we create an Init action and call it on a
                useEffect that happens on mount of the component.
            </p>
            <Spacing bottom="medium">
                <CodeSample>
                    {`useEffect(() => {
    fetch(GET_TODOS)
    .then((response) => {
        if (!response.ok){
            throw new Error(response.status)
        }
        return response.json();
    })
    .then((json)=>{
        const {todos = []} = json;

        dispatcher({type: TodoAction.Init, todos})
    })
    .catch((ex) => {
        // do something here
    })
    }, []);`}
                </CodeSample>
            </Spacing>

            <Spacing bottom="small">
                <h3>Further reading</h3>
            </Spacing>
            <a href="https://reactjs.org/docs/hooks-reference.html#usereducer">React useReducer docs</a>
        </React.Fragment>
    );
};

export {ReducerHelp};
