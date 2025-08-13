import React from 'react';
import { Box, Container, Heading, VStack, Text, Image } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { shops } from '../data';
import { ChevronLeftIcon } from '@heroicons/react/24/solid';

const MarketplacePage = () => {
    const navigate = useNavigate();

    return (
        <Box bg="brand.white" minH="100vh">
            <Container maxW="container.md" py={8}>
                <Box display="flex" alignItems="center" mb={6} cursor="pointer" onClick={() => navigate(-1)}>
                    <ChevronLeftIcon width={24} />
                    <Heading as="h2" size="lg" color="brand.navy" ml={2}>
                        Showing results for <Text as="span" color="brand.coral">"Screen Damage"</Text>
                    </Heading>
                </Box>

                <VStack spacing={4} align="stretch">
                    {shops.map((shop) => (
                        <Box
                            key={shop.id}
                            p={4}
                            border="1px"
                            borderColor="gray.200"
                            borderRadius="xl"
                            display="flex"
                            alignItems="center"
                            cursor="pointer"
                            transition="all 0.2s"
                            _hover={{ shadow: 'md', borderColor: 'brand.coral' }}
                            onClick={() => navigate(`/shop/${shop.id}`)}
                        >
                            <Image src={shop.image} alt={shop.name} boxSize="100px" bg="gray.200" borderRadius="lg" mr={4} objectFit="cover" />
                            <Box flex="1">
                                <Heading size="md" color="brand.text">{shop.name}</Heading>
                                <Box display="flex" my={1} flexWrap="wrap">
                                    {shop.tags.map(tag => (
                                        <Text key={tag} fontSize="xs" bg={tag === 'Top Rated' ? 'brand.coral' : 'brand.navy'} color="white" px={2} py={0.5} borderRadius="md" mr={2} mt={1}>{tag}</Text>
                                    ))}
                                </Box>
                                <Text fontSize="sm" color="gray.500">⭐ {shop.rating} ({shop.reviews} reviews)</Text>
                                <Text fontSize="sm" color="gray.600">{shop.location} • Closes {shop.closes}</Text>
                            </Box>
                        </Box>
                    ))}
                </VStack>
            </Container>
        </Box>
    );
};

export default MarketplacePage;

