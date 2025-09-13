import { useState } from 'react';
import { Box, VStack, Heading, Container, useColorMode, IconButton, useColorModeValue, HStack, Badge, Divider } from '@chakra-ui/react';
import { FiMoon, FiSun } from 'react-icons/fi';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import './App.css'

type Todo = {
  id: string;
  body: string;
  isCompleted: boolean;
  createdAt: string;
  dueAt?: string;
  priority?: 'low' | 'medium' | 'high';
  notes?: string;
};

type Filter = 'all' | 'active' | 'completed';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const { colorMode, toggleColorMode } = useColorMode();
  const bg = useColorModeValue('gray.50', 'gray.900');

  function deleteTodo(id: string): void {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function addTodo(todo: Todo): void {
    setTodos([...todos, todo]);
  }

  function toggleTodo(id: string): void {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  }

  function getFilteredTodos(): Todo[] {
    const filtered = (() => {
      switch(filter) {
        case 'active':
          return todos.filter(todo => !todo.isCompleted);
        case 'completed':
          return todos.filter(todo => todo.isCompleted);
        default:
          return todos;
      }
    })();

    const priorityOrder: Record<NonNullable<Todo['priority']>, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };

    return [...filtered].sort((a, b) => {
      const pa = a.priority ?? 'medium';
      const pb = b.priority ?? 'medium';
      if (priorityOrder[pa] !== priorityOrder[pb]) {
        return priorityOrder[pa] - priorityOrder[pb];
      }
      // Optional secondary sort by dueAt ascending if both have due dates
      if (a.dueAt && b.dueAt) {
        return new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime();
      }
      return 0;
    });
  }

  return (
    <Box minH="100vh" bg={bg}>
      <Container maxW="container.md" py={8}>
        <VStack spacing={8}>
          <Box textAlign="center">
            <Heading as="h1" size="2xl" mb={4} color="cyan.500">
              📝 Todo List App
            </Heading>
            <IconButton
              aria-label="Toggle color mode"
              icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
              onClick={toggleColorMode}
              position="absolute"
              top={4}
              right={4}
            />
          </Box>
          
          <AddTodo addTodo={addTodo} filter={filter} setFilter={setFilter} />
          
          {/* Todo Statistics */}
          {todos.length > 0 && (
            <Box w='100%' maxW={{base: '90vw', sm: '80vw', lg: '50vw', xl: '40vw'}}>
              <HStack justify='space-between' wrap='wrap' spacing={4} className='todo-stats'>
                <Badge colorScheme='blue' fontSize='sm' p={2} borderRadius='md'>
                  All: {todos.length}
                </Badge>
                <Badge colorScheme='green' fontSize='sm' p={2} borderRadius='md'>
                  Completed: {todos.filter(todo => todo.isCompleted).length}
                </Badge>
                <Badge colorScheme='orange' fontSize='sm' p={2} borderRadius='md'>
                  Active: {todos.filter(todo => !todo.isCompleted).length}
                </Badge>
              </HStack>
              <Divider my={4} />
            </Box>
          )}
          
          <TodoList todos={getFilteredTodos()} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
        </VStack>
      </Container>
    </Box>
  );
}

export default App;