import React, { useState, useEffect, useRef } from 'react';
import { Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, ModalBody, ModalCloseButton, Input, Button, VStack, Text, Box, Spinner } from '@chakra-ui/react';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase';

const ChatModal = ({ isOpen, onClose, shopName }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setMessages([
                { from: 'ai', text: `Hi! I see you're looking at ${shopName}. I can help diagnose your problem. What seems to be the issue?` }
            ]);
        }
    }, [isOpen, shopName]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { from: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const diagnose = httpsCallable(functions, 'diagnose');
            const result = await diagnose({ prompt: input });
            const aiResponse = { from: 'ai', text: result.data.text };
            setMessages(prev => [...prev, aiResponse]);
        } catch (error) {
            console.error("Error calling cloud function:", error);
            const errorResponse = { from: 'ai', text: "Sorry, I'm having trouble connecting. Please try again later." };
            setMessages(prev => [...prev, errorResponse]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered motionPreset="slideInBottom">
            <ModalOverlay />
            <ModalContent>
                <ModalHeader color="brand.navy">AI Diagnosis</ModalHeader>
                <ModalCloseButton />
                <ModalBody bg="brand.surface" maxH="50vh" overflowY="auto">
                    <VStack spacing={4} align="stretch" p={2}>
                        {messages.map((msg, index) => (
                            <Box
                                key={index}
                                bg={msg.from === 'ai' ? 'white' : 'brand.navy'}
                                color={msg.from === 'ai' ? 'brand.text' : 'white'}
                                p={3}
                                borderRadius="lg"
                                alignSelf={msg.from === 'ai' ? 'flex-start' : 'flex-end'}
                                maxW="80%"
                                borderWidth={msg.from === 'ai' ? '1px' : '0px'}
                                borderColor="gray.200"
                            >
                                <Text>{msg.text}</Text>
                            </Box>
                        ))}
                        {isLoading && <Spinner alignSelf="flex-start" />}
                        <div ref={messagesEndRef} />
                    </VStack>
                </ModalBody>
                <ModalFooter>
                    <Input
                        placeholder="Type your issue here..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        mr={2}
                    />
                    <Button bg="brand.navy" color="white" onClick={handleSend} isLoading={isLoading} _hover={{bg: 'blue.800'}}>Send</Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default ChatModal;

