import type { User } from "./user"

export type Todo = {
    userId: number,
    id: number,
    title: string,
    completed: boolean,
}

export type FullTodo = Todo & {
    isFavourite?: boolean,
    user?: User
}

export type AddTodoDTO = {
    userId: number,
    title: string
}