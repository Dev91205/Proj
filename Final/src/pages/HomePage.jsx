import React from 'react';
import { Box, Container, Heading, SimpleGrid, Text, Input, InputGroup, InputLeftElement, InputRightElement, Button } from '@chakra-ui/react';
import { MagnifyingGlassIcon, MapPinIcon } from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom';

const categories = [
    { name: 'Screen Damage', icon: '💻' },
    { name: 'Battery Issues', icon: '🔋' },
    { name: 'Water Damage', icon: '💧' },
    { name: 'Software Problems', icon: '🐞' },
    { name: 'Book a Repair', icon: '🔧' },
    { name: 'Device Checkup', icon: '🩺' },
];

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <Box bg="brand.white" minH="100vh">
            <Container maxW="container.md" py={8}>
                <InputGroup size="lg" mb={4}>
                    <InputLeftElement pointerEvents="none">
                        <MagnifyingGlassIcon color="gray" width={20} />
                    </InputLeftElement>
                    <Input
                        placeholder='Search for issue or service'
                        bg="brand.surface"
                        borderRadius="xl"
                        focusBorderColor="brand.coral"
                    />
                     <InputRightElement width="8rem">
                        <Button h="2rem" size="sm" leftIcon={<MapPinIcon width={16} />}>
                            Thirumazhisai
                        </Button>
                    </InputRightElement>
                </InputGroup>

                <Heading as="h2" size="lg" color="brand.navy" mb={4} mt={8}>
                    What can we help with today?
                </Heading>

                <SimpleGrid columns={{ base: 2, md: 3 }} spacing={4}>
                    {categories.map((cat) => (
                        <Box
                            key={cat.name}
                            bg="brand.surface"
                            p={6}
                            borderRadius="xl"
                            textAlign="center"
                            cursor="pointer"
                            transition="all 0.2s"
                            _hover={{ transform: 'translateY(-4px)', shadow: 'md' }}
                            onClick={() => navigate('/shops')}
                        >
                            <Text fontSize="4xl">{cat.icon}</Text>
                            <Text fontWeight="bold" color="brand.text" mt={2}>{cat.name}</Text>
                        </Box>
                    ))}
                </SimpleGrid>
                
                <Box mt={10} p={6} bgGradient="linear(to-r, brand.navy, blue.800)" borderRadius="xl" textAlign="center">
                     <Heading size="md" color="white">🤖 Unsure what's wrong?</Heading>
                     <Text color="gray.300" mt={2}>Try our free AI Diagnosis to pinpoint the issue.</Text>
                </Box>
            </Container>
        </Box>
    );
};

export default HomePage;

