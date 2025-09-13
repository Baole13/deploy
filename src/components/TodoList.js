import React from 'react';
import { VStack, StackDivider, HStack, Text, Spacer, IconButton, Badge, Checkbox, useColorModeValue, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter, Button, Box, Input, Textarea, Select } from '@chakra-ui/react';
import { FaCheck, FaTrash } from "react-icons/fa";

const TodoList = ({todos, deleteTodo, toggleTodo, updateTodo}) => {
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedTodo, setSelectedTodo] = React.useState(null);
  const [edit, setEdit] = React.useState({ body: '', notes: '', dueAt: '', priority: 'medium' });
  
  if(!todos.length) {
    return(
      <Badge colorScheme='cyan' p='4' borderRadius='lg' fontSize='lg'>
        🎉 No tasks. Great job!
      </Badge>
    );
  }
  
  return (
    <VStack 
      divider={<StackDivider />} 
      borderWidth='2px' 
      borderColor={borderColor} 
      borderRadius='lg' 
      padding='4' 
      w='100%' 
      maxW={{base: '90vw', sm: '80vw', lg: '50vw', xl: '40vw'}} 
      alignItems='stretch'
      bg={bg}
      boxShadow='lg'
    >
      {todos.map(todo => (
        <HStack 
          key={todo.id} 
          p={3} 
          borderRadius='md' 
          bg={todo.isCompleted ? 'green.50' : 'transparent'}
          opacity={todo.isCompleted ? 0.7 : 1}
          transition='all 0.2s'
          className='todo-item'
          _hover={{ 
            transform: 'translateY(-2px)', 
            boxShadow: 'md',
            bg: todo.isCompleted ? 'green.100' : 'gray.50',
            cursor: 'pointer'
          }}
          onClick={() => { 
            setSelectedTodo(todo); 
            setEdit({
              body: todo.body || '',
              notes: todo.notes || '',
              dueAt: todo.dueAt ? new Date(todo.dueAt).toISOString().slice(0,16) : '',
              priority: todo.priority || 'medium'
            });
            onOpen(); 
          }}
        >
          <Checkbox 
            isChecked={todo.isCompleted}
            onChange={(e) => { e.stopPropagation(); toggleTodo(todo.id); }}
            colorScheme='green'
            size='lg'
          />
          <Box flex='1'>
            <Text 
              textDecoration={todo.isCompleted ? 'line-through' : 'none'}
              color={todo.isCompleted ? 'gray.500' : 'inherit'}
              fontSize='lg'
            >
              {todo.body}
            </Text>
            <HStack spacing={2} mt={1}>
              {todo.priority && (
                <Badge colorScheme={todo.priority === 'high' ? 'red' : todo.priority === 'medium' ? 'yellow' : 'gray'}>
                  {todo.priority === 'high' ? 'High' : todo.priority === 'medium' ? 'Medium' : 'Low'}
                </Badge>
              )}
              {todo.dueAt && (
                <Badge colorScheme='purple'>
                  {new Date(todo.dueAt).toLocaleString()}
                </Badge>
              )}
            </HStack>
          </Box>
          <Spacer />
          <IconButton 
            icon={<FaTrash />} 
            isRound='true' 
            colorScheme='red'
            variant='ghost'
            size='sm'
            onClick={(e) => { e.stopPropagation(); deleteTodo(todo.id); }}
            _hover={{ bg: 'red.100' }}
          />
        </HStack>
      ))}

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Task details</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedTodo && (
              <VStack align='stretch' spacing={3}>
                <Text fontWeight='bold'>Title</Text>
                <Input value={edit.body} onChange={(e) => setEdit(prev => ({...prev, body: e.target.value}))} />

                <Text fontWeight='bold'>Status</Text>
                <Badge colorScheme={selectedTodo.isCompleted ? 'green' : 'orange'}>
                  {selectedTodo.isCompleted ? 'Completed' : 'Active'}
                </Badge>

                <Text fontWeight='bold'>Priority</Text>
                <Select value={edit.priority} onChange={(e) => setEdit(prev => ({...prev, priority: e.target.value}))}>
                  <option value='low'>Low</option>
                  <option value='medium'>Medium</option>
                  <option value='high'>High</option>
                </Select>

                <Text fontWeight='bold'>Due</Text>
                <Input type='datetime-local' value={edit.dueAt} onChange={(e) => setEdit(prev => ({...prev, dueAt: e.target.value}))} />

                <Text fontWeight='bold'>Notes</Text>
                <Textarea value={edit.notes} onChange={(e) => setEdit(prev => ({...prev, notes: e.target.value}))} />

                <Text fontSize='sm' color='gray.500'>Created: {new Date(selectedTodo.createdAt).toLocaleString()}</Text>
              </VStack>
            )}
          </ModalBody>
          <ModalFooter>
            <Button mr={3} onClick={onClose}>Close</Button>
            <Button colorScheme='cyan' onClick={() => {
              if (!selectedTodo) return;
              const updated = {
                ...selectedTodo,
                body: edit.body.trim(),
                notes: edit.notes.trim() || undefined,
                dueAt: edit.dueAt ? new Date(edit.dueAt).toISOString() : undefined,
                priority: edit.priority
              };
              updateTodo(updated);
              onClose();
            }}>Save</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
}

export default TodoList;