import { Container, Text, VStack, Icon, SimpleGrid } from "@chakra-ui/react";
import { GoRocket } from "react-icons/go";
import { FaRegSadTear } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useProductStore } from "../store/product";
import ProductCard  from "../components/ProductCard.jsx";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  console.log("products", products);

  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={6}>
        {/* Title with Icon */}
        <Text
          fontSize="3xl"
          fontWeight="bold"
          bgGradient="linear(to-r, cyan.400, blue.500)"
          bgClip="text"
          display="flex"
          alignItems="center"
          gap={2}
          justifyContent="center"
        >
          Current Products
          <Icon as={GoRocket} boxSize={6} color="cyan.400" />
        </Text>
        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 3
          }}
          spacing={10}
          w={"full"}
        >
          {products.map((product) => (
            <ProductCard key={product._id} product={product}/>
          ))}

        </SimpleGrid>
        {products.length === 0 && (
          <Text fontSize="lg">
          No products found{" "}
          <span role="img" aria-label="sad">
            😢
          </span>{" "}
          <Link to="/create">
            <Text as="span" color="blue.400" _hover={{ textDecoration: "underline" }}>
              Create a product
            </Text>
          </Link>
        </Text>
        )}       
        
      </VStack>
    </Container>
  );
};

export default HomePage;
