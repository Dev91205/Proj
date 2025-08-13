import React, { useState } from 'react';
import { Box, Container, Heading, Text, Button, Image, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, HStack, Divider } from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';
import { shops } from '../data';
import { ChevronLeftIcon, MapIcon, PhoneIcon, ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid';
import ChatModal from '../components/ChatModal';

const ShopProfilePage = () => {
    const { shopId } = useParams();
    const navigate = useNavigate();
    const shop = shops.find(s => s.id === shopId);
    const [isChatOpen, setChatOpen] = useState(false);

    if (!shop) {
        return <Text>Shop not found!</Text>;
    }

    return (
        <Box bg="white">
            <Box h="250px" bg="gray.200" position="relative">
                <Image src={shop.image} alt={shop.name} w="100%" h="100%" objectFit="cover" />
                <Box position="absolute" top={4} left={4} cursor="pointer" onClick={() => navigate(-1)} bg="rgba(0,0,0,0.4)" p={2} borderRadius="full">
                     <ChevronLeftIcon width={24} color="white" />
                </Box>
            </Box>

            <Container maxW="container.md" mt={-16}>
                <Box bg="white" p={6} borderRadius="xl" shadow="lg">
                    <Heading color="brand.navy">{shop.name}</Heading>
                    <Text color="gray.600" mt={1}>{shop.location}</Text>
                    <HStack mt={4} spacing={4}>
                        <Button colorScheme="blue" leftIcon={<MapIcon width={20} />}>Get Directions</Button>
                        <Button variant="outline" leftIcon={<PhoneIcon width={20} />}>Call</Button>
                    </HStack>
                </Box>
            </Container>

            <Container maxW="container.md" py={8}>
                <Tabs variant="soft-rounded" colorScheme="blue">
                    <TabList>
                        <Tab>Services</Tab>
                        <Tab>Reviews</Tab>
                        <Tab>About</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel>
                            <VStack divider={<Divider />} spacing={4} align="stretch">
                                {shop.services.map(service => (
                                    <HStack key={service.name} justify="space-between">
                                        <Text fontWeight="medium">{service.name}</Text>
                                        <Text color="brand.text">{service.price}</Text>
                                        <Button size="sm" bg="brand.coral" color="white" _hover={{bg: '#E55B5B'}}>Get Quote</Button>
                                    </HStack>
                                ))}
                            </VStack>
                        </TabPanel>
                        <TabPanel>
                            <Text>Reviews for {shop.name} will be shown here.</Text>
                        </TabPanel>
                        <TabPanel>
                            <Text>{shop.about}</Text>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </Container>

            <Button
                position="fixed"
                bottom={8}
                right={8}
                size="lg"
                borderRadius="full"
                bg="brand.navy"
                color="white"
                boxShadow="xl"
                leftIcon={<ChatBubbleOvalLeftEllipsisIcon width={24} />}
                onClick={() => setChatOpen(true)}
                _hover={{ bg: 'blue.800' }}
            >
                AI Diagnosis
            </Button>

            <ChatModal isOpen={isChatOpen} onClose={() => setChatOpen(false)} shopName={shop.name} />
        </Box>
    );
};

export default ShopProfilePage;

