import {
  Button,
  Container,
  Flex,
  HStack,
  Text,
  Icon,
  useColorMode,
} from "@chakra-ui/react";
import { MdLocalGroceryStore } from "react-icons/md";
import { Link } from "react-router-dom";
import { PlusSquareIcon } from "@chakra-ui/icons";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
    const { colorMode, toggleColorMode } = useColorMode();    

  return (
    <Container maxW="1140px" px={4} >
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDir={{
          base: "column",
          sm: "row",
        }}
      >
        {/* Logo + ícone */}
        <HStack
          as={Link}
          to="/"
          spacing={2}
          alignItems="center"
          _hover={{ textDecoration: "none" }}
        >
          <Text
            fontSize={{ base: "22", sm: "28" }}
            fontWeight="bold"
            textTransform="uppercase"
            bgGradient="linear(to-r, cyan.400, blue.500)"
            bgClip="text"
          >
            Product Store
          </Text>
          <Icon
            as={MdLocalGroceryStore}
            boxSize={6}
            color="blue.400"
          />
        </HStack>

        {/* Botão de criar */}
        <HStack spacing={2} alignItems="center" mt={{ base: 3, sm: 0 }}>
          <Link to="/create">
            <Button > 
                <PlusSquareIcon fontSize={20} />
            </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? <IoMoon /> : <LuSun size="20"/> }
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
