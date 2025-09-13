declare module '*.js' {
  const anyModule: any;
  export default anyModule;
}

declare module '*.css' {
  const css: string;
  export default css;
}

declare module './components/AddTodo' {
  const component: any;
  export default component;
}

declare module './components/TodoList' {
  const component: any;
  export default component;
}

declare module './components/AddTodo.js' {
  const component: any;
  export default component;
}

declare module './components/TodoList.js' {
  const component: any;
  export default component;
}


