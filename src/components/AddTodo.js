import React, { useState } from 'react';
import { HStack, VStack, Input, Button, useToast, Box, Text, Select, useColorModeValue, Textarea } from '@chakra-ui/react';
import { nanoid } from 'nanoid';

const AddTodo = ({addTodo, filter, setFilter}) => {
  const [content, setContent] = useState('');
  const [dueAt, setDueAt] = useState('');
  const [priority, setPriority] = useState('medium');
  const [notes, setNotes] = useState('');
  const toast = useToast();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  
  function handleSubmit(e) {
    e.preventDefault();

    if(!content.trim()) {
      toast({
        title: 'Please enter a task',
        description: 'Task content cannot be empty',
        status: 'error',
        duration: 2000,
        isClosable: true
      });
      return;
    }

    const todo = {
      id: nanoid(),
      body: content.trim(),
      isCompleted: false,
      createdAt: new Date().toISOString(),
      dueAt: dueAt || undefined,
      priority,
      notes: notes.trim() || undefined
    };

    addTodo(todo);
    setContent('');
    setDueAt('');
    setPriority('medium');
    setNotes('');
    
    toast({
      title: 'Task added successfully!',
      status: 'success',
      duration: 1500,
      isClosable: true
    });
  }
  
  return (
    <Box w='100%' maxW={{base: '90vw', sm: '80vw', lg: '50vw', xl: '40vw'}}>
      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <HStack w='100%' spacing={3}>
            <Input 
              variant='filled' 
              placeholder='Add a new task...' 
              value={content} 
              onChange={(e) => setContent(e.target.value)}
              size='lg'
              bg={bg}
              borderColor={borderColor}
              _focus={{ borderColor: 'cyan.400' }}
            />
          </HStack>

          <Textarea 
            placeholder='Notes (optional)'
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            bg={bg}
            borderColor={borderColor}
          />

          <HStack w='100%' spacing={3}>
            <Input 
              type='datetime-local'
              variant='filled'
              value={dueAt}
              onChange={(e) => setDueAt(e.target.value)}
              size='md'
              bg={bg}
              borderColor={borderColor}
            />
            <Select 
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              size='md'
              w='200px'
              bg={bg}
              borderColor={borderColor}
            >
              <option value='low'>Low </option>
              <option value='medium'>Medium</option>
              <option value='high'>High </option>
            </Select>
            <Button 
              type='submit' 
              colorScheme='cyan' 
              px={8}
              size='lg'
              _hover={{ transform: 'translateY(-2px)' }}
              transition='all 0.2s'
            >
              ➕ Add
            </Button>
          </HStack>
          
          <HStack w='100%' spacing={4} align='center'>
            <Text fontSize='sm' color='gray.600' minW='fit-content'>
              Filter by:
            </Text>
            <Select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              size='sm'
              w='200px'
              bg={bg}
              borderColor={borderColor}
            >
              <option value='all'>All</option>
              <option value='active'>Active</option>
              <option value='completed'>Completed</option>
            </Select>
          </HStack>
        </VStack>
      </form>
    </Box>
  );
}

export default AddTodo;